import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import clsx from 'clsx';

export default function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: '¡Hola! Soy el asistente virtual de DACE. ¿En qué te puedo ayudar hoy?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Add user message
        const newMsg = { id: Date.now(), type: 'user', text: input };
        setMessages(prev => [...prev, newMsg]);
        setInput('');
        setIsTyping(true);

        try {
            /*
            // n8n Webhook POST Setup
            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            const response = await fetch(webhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ message: newMsg.text, sessionId: 'temp-session-id' })
            });
            const data = await response.json();
            */

            // Simulating network delay for now
            setTimeout(() => {
                setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: 'Esta es una respuesta simulada. La conexión con n8n está comentada en handleSubmit.' }]);
                setIsTyping(false);
            }, 1500);

        } catch (error) {
            console.error('Chatbot Error:', error);
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: 'Hubo un error de conexión.' }]);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Window */}
            <div className={clsx(
                "bg-white rounded-2xl shadow-2xl border border-slate-200 w-80 sm:w-96 overflow-hidden transition-all duration-300 mb-4 transform origin-bottom-right flex flex-col",
                isOpen ? "scale-100 h-[500px] opacity-100" : "scale-0 h-0 opacity-0 pointer-events-none"
            )}>
                {/* Header */}
                <div className="bg-institutional-blue p-4 flex items-center justify-between text-white shadow-md z-10">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-lg">
                            <Bot className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold leading-tight">Asistente DACE</h3>
                            <p className="text-xs text-blue-200 font-medium tracking-wide">En línea</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1.5 rounded-md transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {messages.map(msg => (
                        <div key={msg.id} className={clsx("flex", msg.type === 'user' ? "justify-end" : "justify-start")}>
                            <div className={clsx(
                                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm leading-relaxed",
                                msg.type === 'user'
                                    ? "bg-institutional-blue text-white rounded-tr-sm"
                                    : "bg-white border border-slate-200 text-slate-700 rounded-tl-sm"
                            )}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1.5 items-center h-10 w-[72px]">
                                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input area */}
                <div className="p-3 bg-white border-t border-slate-200">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Escribe tu consulta..."
                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-institutional-blue/50 focus:border-institutional-blue transition-all"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            className="p-2.5 bg-institutional-orange text-white rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50 shadow-sm disabled:cursor-not-allowed"
                        >
                            <Send className="w-4 h-4 ml-0.5" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    "bg-institutional-blue text-white p-4 rounded-full shadow-[0_10px_25px_-5px_rgba(30,64,175,0.5)] hover:bg-blue-800 hover:scale-105 transition-all outline-none",
                    isOpen && "rotate-180 scale-0 opacity-0 pointer-events-none"
                )}
            >
                <MessageSquare className="w-7 h-7" />
            </button>
        </div>
    );
}
