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
const GITHUB_MODELS_ENDPOINT = 'https://models.inference.ai.azure.com/chat/completions';
const STOCK_KEYWORDS = ['stock', 'price', 'share', 'market', 'invest', 'buy', 'sell', 'ticker', 'trading', 'infy', 'aapl', 'tsla'];

async function detectAndFetchStock(query, githubToken) {
  const tickerResponse = await fetch(GITHUB_MODELS_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${githubToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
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
      max_tokens: 10,
      temperature: 0
    })
  });

  if (!tickerResponse.ok) {
    const body = await tickerResponse.text().catch(() => '');
    throw new Error(`GitHub Models API returned ${tickerResponse.status}: ${body}`);
  }

  const tickerData = await tickerResponse.json();
  const symbol = tickerData.choices?.[0]?.message?.content?.trim().toUpperCase() || 'NONE';

  if (symbol === 'NONE') {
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
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': searchKey
      },
      body: JSON.stringify({
        search: query,
        top: 5
      })
    });

    // If Azure Search returns an error, include the body for easier debugging
    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(`Azure Search returned ${response.status}: ${body}`);
    }

    const data = await response.json();
    const results = data.value || [];
    let context = results
      .map(item => item.content || item.text || '')
      .filter(Boolean)
      .join('\n\n');

    // If context is too short, fetch ALL bio sections
    if (!context || context.length < 100) {
      const allResponse = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': searchKey
        },
        body: JSON.stringify({ search: '*', top: 7 })
      });
      const allData = await allResponse.json();
      context = (allData.value || [])
        .map(item => item.content || '')
        .filter(Boolean)
        .join('\n\n');
    }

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

    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      return res.status(500).json({ error: 'GITHUB_TOKEN not configured' });
    }

    const hasStockKeyword = STOCK_KEYWORDS.some((keyword) => query.toLowerCase().includes(keyword));
    if (hasStockKeyword) {
      const stockResult = await detectAndFetchStock(query, githubToken);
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

    const response = await fetch(GITHUB_MODELS_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${githubToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: "You are Rohan Sakthivel P's personal AI assistant. Answer ONLY based on the context provided. Never use outside knowledge or make up information. If the answer is not in the context, say I don't have that information about Rohan. Be conversational and friendly."
          },
          {
            role: 'user',
            content: `Context: ${context}\n\nQuestion: ${query}`
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(`GitHub Models API returned ${response.status}: ${body}`);
    }

    const data = await response.json();
    const responseText = data.choices?.[0]?.message?.content || 'No response';

    res.json({ message: responseText });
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
