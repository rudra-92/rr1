/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Minimize2, Maximize2, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getShoppingAssistantResponse } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; content: string }[]>([
    { role: 'ai', content: "Hi! I'm your Smart Price Assistant. Not sure which variant to pick? Ask me anything about these deals!" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await getShoppingAssistantResponse(messages, userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: response || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            layoutId="chat-box"
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform"
          >
            <Bot className="w-6 h-6" />
          </motion.button>
        ) : (
          <motion.div
            layoutId="chat-box"
            className={`flex flex-col border shadow-2xl glass-card overflow-hidden transition-all duration-500 ease-in-out ${isMinimized ? 'w-64 h-14' : 'w-[380px] h-[550px]'}`}
          >
            <CardHeader className="p-4 bg-white/5 border-b border-white/10 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <CardTitle className="text-sm font-bold text-white">Smart Assistant</CardTitle>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-sm" />
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 rounded-lg text-slate-400" onClick={() => setIsMinimized(!isMinimized)}>
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 rounded-lg text-slate-400" onClick={() => setIsOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            {!isMinimized && (
              <>
                <CardContent className="flex-1 p-0 overflow-hidden">
                  <ScrollArea className="h-[400px] p-4" viewportRef={scrollRef}>
                    <div className="space-y-6">
                      {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] leading-relaxed relative ${
                            m.role === 'user' 
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                              : 'bg-white/10 border border-white/5 text-slate-200 backdrop-blur-md'
                          }`}>
                            {m.content}
                          </div>
                        </div>
                      ))}
                      {isLoading && (
                        <div className="flex justify-start">
                          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-[13px] animate-pulse flex items-center gap-2 text-slate-400">
                            <Sparkles className="w-4 h-4 animate-spin text-blue-400" />
                            Analyzing market data...
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
                <CardFooter className="p-4 border-t border-white/10 bg-white/[0.02]">
                  <form 
                    className="flex w-full items-center gap-2" 
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  >
                    <Input 
                      placeholder="Ask about specs, deals, price drops..." 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      className="flex-1 h-11 bg-white/5 border-white/10 text-sm focus-visible:ring-blue-500/30 rounded-xl"
                    />
                    <Button size="icon" className="h-11 w-11 shrink-0 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 border-none" disabled={isLoading}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </CardFooter>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
