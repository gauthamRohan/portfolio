import React, { useEffect, useRef, useState } from 'react';
import { FaCircleNotch, FaComments, FaPaperPlane, FaTimes } from 'react-icons/fa';

const STOCK_KEYWORDS = ['stock', 'price', 'share', 'market', 'invest', 'buy', 'sell', 'ticker', 'trading', 'infy', 'aapl', 'tsla'];

export default function RohanChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "Hey! I am Rohan's AI assistant. Ask me anything about his experience, projects, or background.", stockShortcut: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const isStockQuery = STOCK_KEYWORDS.some((keyword) => inputValue.toLowerCase().includes(keyword));
      let context = '';

      if (!isStockQuery) {
        const searchResponse = await fetch('/api/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: inputValue })
        });

        if (searchResponse.ok) {
          const searchData = await searchResponse.json();
          context = searchData.context || '';
        } else {
          console.warn('Search request failed, continuing without portfolio context.');
        }
      }

      const chatResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputValue, context })
      });

      if (!chatResponse.ok) {
        let errorMessage = 'Chat failed';
        try {
          const errorData = await chatResponse.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          // Fall back to the default message when the server response is not JSON.
        }
        throw new Error(errorMessage);
      }

      const chatData = await chatResponse.json();
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'bot',
          text: chatData.message || 'Sorry, I could not generate a response. Please try again.'
        }
      ]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'bot',
          text: error.message || 'Sorry, I ran into an error while replying. Please try again.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleStockShortcut = () => {
    setInputValue('Stock Bot: ');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          border: '1px solid #211d16',
          background: '#211d16',
          color: '#f6f1e6',
          fontSize: '19px',
          cursor: 'pointer',
          boxShadow: '0 14px 30px rgba(33, 29, 22, 0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          transform: isOpen ? 'scale(0.92)' : 'scale(1)',
          zIndex: 999
        }}
        title="Chat with me"
      >
        {isOpen ? <FaTimes /> : <FaComments />}
      </button>

      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '1rem',
            width: 'min(400px, calc(100vw - 2rem))',
            height: '500px',
            backgroundColor: '#fdfaf3',
            borderRadius: '6px',
            boxShadow: '0 26px 56px rgba(33, 29, 22, 0.22)',
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid #211d16',
            zIndex: 999,
            animation: 'slideUp 0.3s ease'
          }}
        >
          <div
            style={{
              padding: '1rem 1.1rem',
              borderBottom: '1px solid rgba(33, 29, 22, 0.14)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#ece3cf'
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, fontFamily: "'Fraunces', Georgia, serif", color: '#211d16' }}>Chat with Rohan</h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#8a8271',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#211d16';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#8a8271';
              }}
            >
              <FaTimes />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: '#f6f1e6'
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                  animation: 'fadeIn 0.3s ease'
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '10px 14px',
                    borderRadius: '4px',
                    wordWrap: 'break-word',
                    whiteSpace: 'pre-wrap',
                    fontSize: '0.93rem',
                    lineHeight: '1.5',
                    background: msg.type === 'user' ? '#211d16' : '#fdfaf3',
                    color: msg.type === 'user' ? '#f6f1e6' : '#211d16',
                    border: msg.type === 'bot' ? '1px solid rgba(33, 29, 22, 0.14)' : 'none'
                  }}
                >
                  {msg.text}
                  {msg.stockShortcut && (
                    <button
                      type="button"
                      onClick={handleStockShortcut}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '10px',
                        padding: '6px 11px',
                        borderRadius: '3px',
                        border: '1px dashed #b5401f',
                        background: 'rgba(181, 64, 31, 0.08)',
                        color: '#7c2a12',
                        cursor: 'pointer',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        fontFamily: "'IBM Plex Mono', monospace"
                      }}
                    >
                      Stock Bot
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '4px',
                    background: '#fdfaf3',
                    border: '1px solid rgba(33, 29, 22, 0.14)',
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'center'
                  }}
                >
                  <FaCircleNotch style={{ animation: 'spin 1s linear infinite', color: '#b5401f' }} />
                  <span style={{ color: '#8a8271', fontSize: '0.88rem' }}>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div
            style={{
              padding: '1rem',
              borderTop: '1px solid rgba(33, 29, 22, 0.14)',
              display: 'flex',
              gap: '8px',
              background: '#ece3cf'
            }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me something..."
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '4px',
                border: '1px solid rgba(33, 29, 22, 0.2)',
                background: '#fdfaf3',
                color: '#211d16',
                fontSize: '0.93rem',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'all 0.2s',
                cursor: isLoading ? 'not-allowed' : 'text',
                opacity: isLoading ? 0.6 : 1
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#b5401f';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(33, 29, 22, 0.2)';
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '4px',
                border: 'none',
                background: isLoading || !inputValue.trim() ? 'rgba(33, 29, 22, 0.16)' : '#211d16',
                color: '#f6f1e6',
                cursor: isLoading || !inputValue.trim() ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                fontSize: '1rem'
              }}
              onMouseEnter={(e) => {
                if (!isLoading && inputValue.trim()) {
                  e.target.style.transform = 'scale(1.05)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
              }}
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
