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
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: 'none',
          background: 'linear-gradient(135deg, var(--accent-warm) 0%, var(--accent-cool) 100%)',
          color: '#081120',
          fontSize: '20px',
          cursor: 'pointer',
          boxShadow: '0 18px 35px rgba(10, 22, 45, 0.45)',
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
            backgroundColor: '#101b33',
            borderRadius: '24px',
            boxShadow: '0 30px 60px rgba(2, 8, 20, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            zIndex: 999,
            animation: 'slideUp 0.3s ease'
          }}
        >
          <div
            style={{
              padding: '1rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(135deg, rgba(255, 122, 69, 0.14), rgba(39, 225, 193, 0.14))'
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#f5f7ff' }}>Chat with Rohan</h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#98a8c7',
                fontSize: '1.2rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#98a8c7';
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
              background: '#0b1427'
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
                    borderRadius: '14px',
                    wordWrap: 'break-word',
                    whiteSpace: 'pre-wrap',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    background: msg.type === 'user'
                      ? 'linear-gradient(135deg, var(--accent-warm) 0%, #ff4d8d 100%)'
                      : 'rgba(255, 255, 255, 0.05)',
                    color: msg.type === 'user' ? '#fff' : '#e0e7ff',
                    border: msg.type === 'bot' ? '1px solid rgba(255, 255, 255, 0.08)' : 'none'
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
                        padding: '7px 12px',
                        borderRadius: '999px',
                        border: '1px dashed rgba(96, 165, 250, 0.65)',
                        background: 'rgba(59, 130, 246, 0.08)',
                        color: '#dbeafe',
                        cursor: 'pointer',
                        fontSize: '0.82rem',
                        fontWeight: 700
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
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'center'
                  }}
                >
                  <FaCircleNotch style={{ animation: 'spin 1s linear infinite', color: 'var(--accent-cool)' }} />
                  <span style={{ color: '#98a8c7', fontSize: '0.9rem' }}>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div
            style={{
              padding: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              gap: '8px',
              background: '#101b33'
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
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'rgba(255, 255, 255, 0.04)',
                color: '#fff',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'all 0.2s',
                cursor: isLoading ? 'not-allowed' : 'text',
                opacity: isLoading ? 0.6 : 1
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--accent-cool)';
                e.target.style.background = 'rgba(255, 255, 255, 0.08)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.target.style.background = 'rgba(255, 255, 255, 0.04)';
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                border: 'none',
                background: isLoading || !inputValue.trim()
                  ? 'rgba(255, 255, 255, 0.14)'
                  : 'linear-gradient(135deg, var(--accent-warm) 0%, var(--accent-cool) 100%)',
                color: '#081120',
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
