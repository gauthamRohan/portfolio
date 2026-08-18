import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const STOCK_KEYWORDS = ['stock', 'price', 'share', 'market', 'invest', 'buy', 'sell', 'ticker', 'trading', 'infy', 'aapl', 'tsla'];

// Azure OpenAI (replaces the retired GitHub Models inference API)
const AOAI_ENDPOINT = process.env.AZURE_OPENAI_ENDPOINT;
const AOAI_KEY = process.env.AZURE_OPENAI_KEY;
const AOAI_DEPLOYMENT = process.env.AZURE_OPENAI_DEPLOYMENT || 'gpt-5-nano';
const AOAI_API_VERSION = process.env.AZURE_OPENAI_API_VERSION || '2025-04-01-preview';

// gpt-5 models are reasoning models: they take max_completion_tokens (not max_tokens),
// only support the default temperature, and bill hidden reasoning tokens as output.
// reasoning_effort 'minimal' keeps that overhead — and the latency — down.
async function callAzureOpenAI(messages, maxCompletionTokens) {
  if (!AOAI_ENDPOINT || !AOAI_KEY) {
    throw new Error('AZURE_OPENAI_ENDPOINT / AZURE_OPENAI_KEY not configured');
  }

  const url = `${AOAI_ENDPOINT.replace(/\/$/, '')}/openai/deployments/${AOAI_DEPLOYMENT}/chat/completions?api-version=${AOAI_API_VERSION}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'api-key': AOAI_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messages,
      max_completion_tokens: maxCompletionTokens,
      reasoning_effort: 'minimal'
    })
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Azure OpenAI returned ${response.status}: ${body}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? '';
}

// The agent service (LangGraph + MCP tools) answers chat when it is reachable.
// It replaces the keyword-triggered stock branch below with real tool
// selection, and handles weather as well. If it is unavailable — cold start,
// rate limit, bad deploy — we fall back to the original direct-completion path
// so the chatbot degrades instead of erroring.
const AGENT_URL = process.env.AGENT_URL;
const AGENT_TIMEOUT_MS = Number(process.env.AGENT_TIMEOUT_MS || 60000);

async function askAgent(query, context) {
  if (!AGENT_URL) return null;

  const response = await fetch(`${AGENT_URL.replace(/\/$/, '')}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, context: context || '' }),
    signal: AbortSignal.timeout(AGENT_TIMEOUT_MS)
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Agent returned ${response.status}: ${body}`);
  }

  const data = await response.json();
  if (!data.message) throw new Error('Agent returned an empty message');

  console.log(`[agent] tools=${JSON.stringify(data.tools_used || [])} steps=${data.steps}`);
  return data.message;
}

async function detectAndFetchStock(query) {
  // Budget is deliberately well above the ~5 tokens a ticker needs: reasoning tokens
  // are drawn from the same allowance, and too small a cap returns empty content.
  const raw = await callAzureOpenAI(
    [
      {
        role: 'system',
        content: `You are a stock ticker extractor. Extract the stock ticker symbol from the user query.
Rules:
- For Indian companies use their US ADR ticker (Infosys->INFY, Wipro->WIT, TCS->INFY, Reliance->RELI)
- For US companies use standard ticker (Apple->AAPL, Tesla->TSLA, Google->GOOGL, Microsoft->MSFT)
- Return ONLY the ticker symbol in uppercase, nothing else
- If no stock mentioned return exactly: NONE`
      },
      {
        role: 'user',
        content: query
      }
    ],
    256
  );

  const symbol = raw.trim().toUpperCase() || 'NONE';

  if (symbol === 'NONE' || !/^[A-Z.]{1,10}$/.test(symbol)) {
    return null;
  }

  const stockResponse = await fetch(`https://rohan-stock-api-hnavgdhqdhcfg0hf.southeastasia-01.azurewebsites.net/api/StockAnalysis?symbol=${symbol}`);
  if (!stockResponse.ok) {
    const body = await stockResponse.text().catch(() => '');
    throw new Error(`StockAnalysis API returned ${stockResponse.status}: ${body}`);
  }

  const stockData = await stockResponse.json();
  return { symbol, stockData };
}

app.use(cors());
app.use(express.json());

// Serve static files from the dist folder (React build output) only in production
const distPath = path.join(__dirname, 'dist');
const isProduction = process.env.NODE_ENV === 'production';
if (isProduction) {
  app.use(express.static(distPath));
}

// API endpoint for Azure AI Search
app.post('/api/search', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const searchKey = process.env.SEARCH_KEY;
    if (!searchKey) {
      return res.status(500).json({ error: 'SEARCH_KEY not configured' });
    }

    const endpoint = 'https://rohan-ai-search.search.windows.net/indexes/rohan-bio-index/docs/search?api-version=2021-04-30-Preview';

    // The bio knowledge base is a couple dozen short sections, cheap to send
    // in full. Selective top-5 BM25 retrieval on such a small, keyword-sparse
    // corpus was dropping the right section for plainly worded questions
    // (e.g. "what is rohan studying" never matched the EDUCATION doc), so
    // every query now gets the whole corpus and lets the model pick.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': searchKey
      },
      body: JSON.stringify({
        search: '*',
        top: 50
      })
    });

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(`Azure Search returned ${response.status}: ${body}`);
    }

    const data = await response.json();
    const results = data.value || [];
    const context = results
      .map(item => item.content || item.text || '')
      .filter(Boolean)
      .join('\n\n');

    res.json({ context, results });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { query, context } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!AOAI_ENDPOINT || !AOAI_KEY) {
      return res.status(500).json({ error: 'Azure OpenAI not configured' });
    }

    // Try the agent service first; fall back to the legacy path on any failure.
    if (AGENT_URL) {
      try {
        const agentReply = await askAgent(query, context);
        if (agentReply) {
          return res.json({ message: agentReply });
        }
      } catch (agentError) {
        console.error('[agent] falling back to direct completion:', agentError.message);
      }
    }

    const hasStockKeyword = STOCK_KEYWORDS.some((keyword) => query.toLowerCase().includes(keyword));
    if (hasStockKeyword) {
      const stockResult = await detectAndFetchStock(query);
      if (stockResult) {
        const { symbol, stockData } = stockResult;
        const price = stockData.price || {};
        const ai = stockData.ai || {};
        const current = price.current ?? 'N/A';
        const high = price.high ?? 'N/A';
        const low = price.low ?? 'N/A';
        const changePercent = price.changePercent ?? 0;
        const recommendation = ai.recommendation || 'No recommendation';
        const sentiment = ai.sentiment || 'Neutral';
        const confidence = ai.confidence || 'N/A';
        const analysis = ai.analysis || 'No analysis available.';
        const keyFactor = ai.keyFactor || 'No key factor available.';
        const headlines = Array.isArray(stockData.news) && stockData.news.length > 0
          ? stockData.news.map((item) => `- ${item.headline || item.title || item}`).join('\n')
          : 'No recent news';

        return res.json({
          message: `Stock Bot: ${symbol}\n\nCurrent Price: $${current} (${changePercent > 0 ? '+' : ''}${changePercent}%)\nDay High: $${high}\nDay Low: $${low}\n\nAI Recommendation: ${recommendation}\nSentiment: ${sentiment}\nConfidence: ${confidence}\n\nAnalysis:\n${analysis}\n\nKey Factor:\n${keyFactor}\n\nRecent News:\n${headlines}`
        });
      }
    }

    const responseText = await callAzureOpenAI(
      [
        {
          role: 'system',
          content: "You are Rohan Sakthivel P's personal AI assistant. Answer ONLY based on the context provided. Never use outside knowledge or make up information. If the answer is not in the context, say I don't have that information about Rohan. Be conversational and friendly."
        },
        {
          role: 'user',
          content: `Context: ${context}\n\nQuestion: ${query}`
        }
      ],
      1000
    );

    res.json({ message: responseText || 'No response' });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Chat failed', message: 'Assistant temporarily unavailable.' });
  }
});

// Fallback to React app for client-side routing (only if dist exists)
app.get('*', (req, res) => {
  if (isProduction && fs.existsSync(distPath)) {
    return res.sendFile(path.join(distPath, 'index.html'));
  }
  // In development or when dist is missing, return a helpful message
  res.status(200).send('API server running. Frontend dev server handles the UI in development.');
});

// Start server with fallback if port is in use
const MAX_TRIES = 10;
let attempts = 0;
function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
    console.log(`📱 React app: http://localhost:${port}`);
    console.log(`🔧 API proxy available at http://localhost:${port}/api`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attempts < MAX_TRIES) {
      attempts += 1;
      const nextPort = port + 1;
      console.warn(`Port ${port} in use, trying ${nextPort}...`);
      setTimeout(() => startServer(nextPort), 200);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

startServer(PORT);
