"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, Bot, User } from "lucide-react";
import { askChatbot } from "@/app/actions";

interface Message {
    role: "user" | "bot";
    content: string;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "bot", content: "안녕하세요! 어떤 웹툰을 찾으시나요? 좋아하는 장르나 소재를 말씀해주시면 추천해드릴게요." },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput("");
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await askChatbot(userMessage);
            setMessages((prev) => [...prev, { role: "bot", content: response }]);
        } catch (error) {
            setMessages((prev) => [...prev, { role: "bot", content: "죄송합니다. 오류가 발생했습니다. 다시 시도해주세요." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-white shadow-lg transition-transform hover:scale-110 dark:bg-zinc-50 dark:text-zinc-950 ${isOpen ? "scale-0" : "scale-100"
                    }`}
            >
                <MessageCircle size={28} />
            </button>

            <div
                className={`fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 ${isOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-95 pointer-events-none"
                    }`}
            >
                <div className="flex items-center justify-between bg-zinc-900 p-4 text-white dark:bg-zinc-800">
                    <div className="flex items-center gap-2">
                        <Bot size={20} />
                        <span className="font-semibold">웹툰 추천 챗봇</span>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="hover:text-zinc-300">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div
                                className={`flex max-w-[80%] gap-2 ${m.role === "user" ? "flex-row-reverse" : "flex-row"
                                    }`}
                            >
                                <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.role === "user" ? "bg-zinc-100 text-zinc-600" : "bg-zinc-900 text-white"
                                    }`}>
                                    {m.role === "user" ? <User size={16} /> : <Bot size={16} />}
                                </div>
                                <div
                                    className={`rounded-2xl px-4 py-2 text-sm leading-relaxed ${m.role === "user"
                                            ? "bg-zinc-900 text-white rounded-tr-none"
                                            : "bg-zinc-100 text-zinc-900 rounded-tl-none dark:bg-zinc-800 dark:text-zinc-100"
                                        }`}
                                >
                                    {m.content}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="flex gap-2">
                                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white">
                                    <Bot size={16} />
                                </div>
                                <div className="rounded-2xl bg-zinc-100 px-4 py-2 text-sm text-zinc-500 rounded-tl-none dark:bg-zinc-800">
                                    추천 웹툰을 찾는 중...
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSubmit} className="border-t border-zinc-200 p-4 dark:border-zinc-800">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="메시지를 입력하세요..."
                            className="flex-1 rounded-xl bg-zinc-100 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white transition-opacity disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-950"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
