
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Hardcoded basketball-related images for visual support in chat
  const basketballImages = [
    "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=200&h=150&fit=crop",
    "https://images.unsplash.com/photo-1519766304817-4f37bda74a26?q=80&w=200&h=150&fit=crop",
    "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=200&h=150&fit=crop",
    "https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=200&h=150&fit=crop"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: inputValue,
        config: {
          systemInstruction: "Tu es l'assistant virtuel de l'ABC Academy Basket Club à Golf, Sénégal. Ton ton est motivant, professionnel et inspirant. Aide les parents et les jeunes sur les tarifs (25k inscription, 10k mensuel), horaires, et l'esprit du club. N'invente pas de noms de coachs (il y en a 7). Garde tes réponses concises."
        }
      });

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text || "Désolé, je rencontre une petite difficulté technique.",
        image: basketballImages[Math.floor(Math.random() * basketballImages.length)]
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Gemini Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] sm:w-[400px] h-[550px] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          <div className="bg-orange-500 p-6 flex justify-between items-center text-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-black text-orange-500">ABC</div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest leading-none">ABC Assistant</h4>
                <span className="text-[10px] font-bold opacity-80 uppercase">En ligne • Motivé</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-2xl hover:scale-110 transition-transform">✕</button>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto bg-gray-50 space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <p className="text-gray-400 font-bold text-sm">Bonjour ! Comment l'ABC Academy peut vous aider aujourd'hui ?</p>
              </div>
            )}
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-medium ${
                  msg.role === 'user' ? 'bg-orange-500 text-white rounded-br-none' : 'bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
                {msg.image && (
                  <img src={msg.image} className="mt-2 w-32 h-24 rounded-2xl object-cover shadow-sm border-2 border-white" alt="basketball" />
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-1 items-center p-2">
                <div className="w-1.5 h-1.5 bg-orange-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-100 shrink-0 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Votre question..."
              className="flex-grow p-3 bg-gray-50 rounded-2xl outline-none focus:border-orange-500 border border-transparent transition-all text-sm font-bold"
            />
            <button 
              onClick={handleSend}
              className="bg-orange-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors shadow-lg"
            >
              ➔
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all transform animate-bounce-slow"
        >
          <span className="text-3xl">🏀</span>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
