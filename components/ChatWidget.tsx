import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { Icons } from './Icons';
import { CONTENT } from '../constants';
import { ChatMessage } from '../types';
import { generateAIResponse } from '../services/gemini';

export const ChatWidget: React.FC = () => {
  const { language, dir } = useLanguage();
  const text = CONTENT[language].ai;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    if (messages.length === 0 && isOpen) {
      setMessages([
        { id: 'welcome', role: 'model', text: text.welcome }
      ]);
    }
  }, [isOpen, language, messages.length, text.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await generateAIResponse(input, language);

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className={`fixed bottom-6 z-50 ${dir === 'rtl' ? 'left-6' : 'right-6'}`}>
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col transition-all duration-300 ease-in-out transform origin-bottom-right">
          {/* Header */}
          <div className="bg-axion-blue p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Icons.Cpu className="w-5 h-5" />
              <span className="font-semibold">{text.widgetTitle}</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <Icons.Close className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 h-80 overflow-y-auto p-4 bg-gray-50 space-y-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-axion-blue text-white rounded-br-none'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-500 text-xs px-3 py-2 rounded-full animate-pulse">
                  {text.thinking}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={text.placeholder}
              className={`flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-axion-blue/20 text-sm ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 bg-axion-blue text-white rounded-full hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icons.Send className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center justify-center w-14 h-14 bg-axion-blue text-white rounded-full shadow-lg hover:bg-blue-800 hover:scale-105 transition-all duration-300"
        >
          <Icons.Message className="w-7 h-7 group-hover:animate-bounce" />
        </button>
      )}
    </div>
  );
};