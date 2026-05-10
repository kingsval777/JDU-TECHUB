
import { useState, useRef, useEffect } from "react";
import { getChatResponse } from "@/services/aiService";
import { ChatMessage as ChatMessageType } from "@/types";
import { Send, Zap, User, Sparkles, MessageSquare, Trash2, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          content: "Welcome to the tech future! I am **JJ VOID**, your smart tech assistant. How can I help you navigate the JDU TECHHUB today?",
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, []);

  useEffect(() => {
    // Auto scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const response = await getChatResponse(messages, input);

    const modelMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      role: "model",
      content: response,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem("jdu_chat_history");
  };

  return (
    <div className="h-screen flex pt-20 overflow-hidden bg-black">
      <div className="container mx-auto px-4 md:px-6 h-full flex flex-col max-w-5xl">
        {/* Chat Header */}
        <div className="flex items-center justify-between py-6 border-b border-white/5">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center relative shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                 <Zap size={28} className="text-black fill-black" />
                 <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black" />
              </div>
              <div>
                 <h1 className="text-2xl font-bold font-outfit uppercase tracking-tight">JJ <span className="text-primary italic">VOID</span></h1>
                 <p className="text-xs text-primary font-mono uppercase tracking-widest">Neural assistant • JDU TechHub</p>
              </div>
           </div>
           <Button variant="ghost" size="icon" onClick={clearChat} className="rounded-xl text-gray-500 hover:text-white hover:bg-white/5">
              <Trash2 size={20} />
           </Button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-hidden relative">
          <ScrollArea className="h-full pr-4 py-8" viewportRef={scrollRef}>
            <div className="flex flex-col gap-8 max-w-3xl mx-auto">
              <AnimatePresence>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "flex gap-4 w-full",
                      m.role === "user" ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border",
                      m.role === "user" ? "bg-white/5 border-white/10" : "bg-primary border-primary text-black"
                    )}>
                      {m.role === "user" ? <User size={20} /> : <Zap size={20} className="fill-black" />}
                    </div>
                    <div className={cn(
                      "p-6 rounded-[32px] max-w-full md:max-w-[80%] leading-relaxed",
                      m.role === "user" 
                        ? "bg-white/5 border border-white/10 rounded-tr-none text-gray-200" 
                        : "bg-white/[0.03] border border-white/5 rounded-tl-none text-gray-300"
                    )}>
                      <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10 text-sm md:text-base">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                      <p className="text-[10px] text-gray-600 mt-4 font-mono uppercase">
                        {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <div className="flex gap-4 animate-pulse">
                   <div className="w-10 h-10 rounded-xl bg-primary/20" />
                   <div className="h-20 w-1/2 bg-white/5 rounded-[32px]" />
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Input Area */}
        <div className="py-8 border-t border-white/5">
           <div className="max-w-3xl mx-auto relative">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask JJ VOID about tech..." 
                className="h-16 pl-6 pr-20 bg-white/5 border-white/10 rounded-3xl text-lg focus-visible:ring-primary focus-visible:border-primary transition-all"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                 <Button 
                   onClick={handleSend}
                   size="icon" 
                   disabled={!input.trim() || isLoading}
                   className="w-12 h-12 rounded-2xl bg-primary text-black hover:scale-105 transition-transform"
                 >
                   <Send size={20} />
                 </Button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-4">
                 <span className="text-[10px] text-gray-600 uppercase tracking-widest font-mono">Neural Model: Gemini 3 Flash</span>
                 <span className="text-gray-800 tracking-tighter">•</span>
                 <span className="text-[10px] text-gray-600 uppercase tracking-widest font-mono">Safety Filter Active</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
