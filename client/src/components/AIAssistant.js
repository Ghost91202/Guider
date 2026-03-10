import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiX, FiMinimize2, FiMaximize2 } from 'react-icons/fi';

function AIAssistant({ context = 'learning', jobId = null, topic = null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi! 👋 I'm your AI Learning Assistant. I can help you with ${
        context === 'job'
          ? `preparing for the position and analyzing your skill gaps.`
          : `coding problems, interview questions, roadmaps, and more.`
      }`,
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);
  const token = localStorage.getItem('token');

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const suggestions = {
    learning: [
      'Explain this coding problem',
      'Give me tips for DSA',
      'What interview questions should I practice?',
      'How do I approach system design?'
    ],
    job: [
      'What skills do I need to learn?',
      'Create a learning plan for this role',
      'What interview questions might be asked?',
      'How can I fill my skill gaps?'
    ],
    interview: [
      'How do I answer behavioral questions?',
      'Give me STAR method examples',
      'What are common mistakes?',
      'How should I close an interview?'
    ]
  };

  const getContextualSuggestions = () => suggestions[context] || suggestions.learning;

  const handleSendMessage = async (message = inputValue) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      // Call AI backend API
      const response = await fetch('http://localhost:5000/api/ai/career-advice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          question: message,
          context: {
            context,
            jobId,
            topic
          }
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();

      const aiResponse = {
        id: messages.length + 2,
        text: data.advice,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error calling AI:', error);

      const errorResponse = {
        id: messages.length + 2,
        text: `I encountered an error: ${error.message}. Please try again or use the quick questions below.`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r bg-black text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center z-40"
        title="Open AI Assistant"
      >
        <span className="text-2xl">🤖</span>
      </button>
    );
  }

  if (isMinimized) {
    return (
      <div
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-6 right-6 w-64 bg-white bg-slate-800 shadow-lg rounded-lg p-4 cursor-pointer border border-slate-200 border-slate-700 z-40"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <div>
              <p className="font-semibold text-sm">AI Assistant</p>
              <p className="text-xs text-slate-500 text-slate-400">Click to expand</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
          >
            <FiX size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white bg-slate-800 shadow-2xl rounded-lg flex flex-col border border-slate-200 border-slate-700 z-40">
      {/* Header */}
      <div className="bg-gradient-to-r bg-black text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <div>
            <h3 className="font-bold">AI Learning Assistant</h3>
            <p className="text-xs opacity-90">Always here to help</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
          >
            <FiMinimize2 size={18} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
          >
            <FiX size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-cyan-600 text-white rounded-br-none'
                  : 'bg-slate-100 bg-slate-700 text-slate-900 text-white rounded-bl-none'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 bg-slate-700 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 py-3 border-t border-slate-200 border-slate-700">
          <p className="text-xs text-slate-600 text-slate-400 mb-3 font-semibold">Suggestions:</p>
          <div className="grid grid-cols-2 gap-2">
            {getContextualSuggestions().map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(suggestion)}
                className="text-xs bg-cyan-50 bg-cyan-900 text-cyan-700 text-cyan-300 p-2 rounded hover:bg-cyan-100 dark:hover:bg-cyan-800 transition text-left"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-slate-200 border-slate-700 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything..."
            className="flex-1 bg-slate-50 bg-slate-700 border border-slate-300 border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            disabled={loading}
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputValue.trim()}
            className="bg-cyan-600 text-white p-2 rounded-lg hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <FiSend size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIAssistant;
