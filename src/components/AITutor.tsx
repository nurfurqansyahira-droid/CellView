import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, MicroscopeType } from "../types";
import { Bot, User, Send, Sparkles, HelpCircle, Loader2, Minimize2, Maximize2 } from "lucide-react";

interface AITutorProps {
  currentCellId?: string;
  activeMicroscope?: MicroscopeType | string;
}

export default function AITutor({ currentCellId, activeMicroscope }: AITutorProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-msg',
      role: 'model',
      text: `### Welcome to CellView AI Tutor! 🧬

Hello! I am your advanced, interactive cytology tutor. I've been trained on real university textbooks and microscopy datasets to help you visualize cells, subcomponents, and staining behaviors.

**Ask me biological questions like:**
* Why does the *nucleus* turn blue under DAPI fluorescent staining?
* What is the structural differences between *TEM and SEM electron paths*?
* Why is *Fluorescence microscopy* useful in cell biology?
* How does *Confocal laser scanning* eliminate out-of-focus light?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested preset questions for undergraduate clinical practical exams
  const suggestions = [
    "Why is the nucleus blue?",
    "Compare TEM vs SEM",
    "Why is fluorescence useful?",
    "What is the biconcave cell structure?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          context: {
            itemName: currentCellId || "General Exploring",
            microscopeType: activeMicroscope || "All"
          }
        })
      });

      if (!response.ok) {
        throw new Error("Tutor service responded with failure.");
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `ttr-${Date.now()}`,
        role: 'model',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (err: any) {
      console.error("Failed to fetch AI response:", err);
      // fallback message inside log
      const errMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: `⚠️ **Tutor connectivity offline** \n\nI struggled reaching the server. Ensure your \`GEMINI_API_KEY\` is configured in your platform Secrets control dashboard under Settings. Until then, you can ask standard questions like **TEM vs SEM** to receive immediate offline database answers!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Safe markdown text layout parsing for basic visual rhythm, boldface text, and linebreaks
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith("### ")) {
        return <h4 key={idx} className="text-sm font-bold text-slate-900 dark:text-white mt-3 mb-1">{line.replace("### ", "")}</h4>;
      }
      if (line.startsWith("## ")) {
        return <h3 key={idx} className="text-base font-bold text-slate-900 dark:text-white mt-4 mb-2">{line.replace("## ", "")}</h3>;
      }
      // Unordered lists
      if (line.startsWith("* ") || line.startsWith("- ")) {
        const cleaned = line.replace(/^[*|-]\s+/, "");
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-0.5">
            {parseBoldText(cleaned)}
          </li>
        );
      }
      // Tables - basic formatting detection
      if (line.includes("|") && idx > 0 && lines[idx - 1].includes("|")) {
        const cells = line.split("|").map(c => c.trim()).filter(Boolean);
        if (line.includes("---")) return null; // skip separator row
        return (
          <div key={idx} className="flex gap-2 p-1.5 bg-slate-50 dark:bg-slate-800 text-[10px] border-b border-slate-100 dark:border-slate-700 font-mono">
            {cells.map((cell, cidx) => (
              <span key={cidx} className="flex-1 truncate">{cell}</span>
            ))}
          </div>
        );
      }
      
      return (
        <p key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-h-[0.5rem] mb-1.5 font-light">
          {parseBoldText(line)}
        </p>
      );
    });
  };

  // Simple string search and split helper to support **bold text** blocks beautifully!
  const parseBoldText = (text: string) => {
    if (!text.includes("**")) return text;
    const parts = text.split("**");
    return parts.map((part, index) => 
      index % 2 === 1 ? <strong key={index} className="font-bold text-slate-900 dark:text-white">{part}</strong> : part
    );
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center space-x-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl transition-all cursor-pointer border border-blue-500 scale-100 hover:scale-105"
        >
          <Bot className="h-5 w-5 animate-bounce" />
          <span className="text-xs font-bold">Ask AI Tutor</span>
          <span className="h-2 w-2 bg-emerald-400 rounded-full animate-ping"></span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[500px]" id="ai-tutor-container">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3.5 flex justify-between items-center text-white shrink-0">
        <div className="flex items-center space-x-2.5">
          <div className="p-1 px-1.5 bg-white/20 rounded-md">
            <Bot className="h-4 w-4" id="tutor-chat-icon" />
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-tight">CellView AI Tutor</h3>
            <p className="text-[9px] text-blue-100 flex items-center space-x-1 mt-0.5">
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
              <span>Available • 3.5 Flash Model</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsMinimized(true)}
          className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded transition-colors cursor-pointer"
          title="Minimize Chat Panel"
        >
          <Minimize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Suggestion pills block */}
      <div className="bg-slate-50 dark:bg-slate-950/40 p-2 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1 items-center shrink-0">
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mr-1.5">Exam Qs:</span>
        {suggestions.map((sug, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(sug)}
            className="px-2 py-1 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700/50 text-[10px] text-slate-600 dark:text-slate-350 hover:text-blue-600 border border-slate-200 dark:border-slate-750 rounded-md transition-all cursor-pointer"
          >
            {sug}
          </button>
        ))}
      </div>

      {/* Dialogue Message List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            
            {/* Avatar icon */}
            <div className={`p-1.5 rounded-lg shrink-0 ${
              msg.role === 'user' 
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' 
                : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
            }`}>
              {msg.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
            </div>

            {/* Bubble wrapper */}
            <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-sm ${
              msg.role === 'user'
                ? 'bg-indigo-600 text-white rounded-tr-none'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/50 dark:border-slate-700'
            }`}>
              
              {/* Message text with customized rendering */}
              {msg.role === 'user' ? (
                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div className="space-y-1">{renderMessageContent(msg.text)}</div>
              )}

              {/* Timestamp footer indicator */}
              <div className={`text-[9px] mt-1.5 text-right opacity-60 ${
                msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'
              }`}>
                {msg.timestamp}
              </div>

            </div>

          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="p-1.5 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded-lg shrink-0">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-tl-none p-3 shadow-sm border border-slate-200/50 dark:border-slate-700 flex items-center space-x-2">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-blue-400" />
              <span className="text-xs text-slate-550 dark:text-slate-400 font-mono italic">AI Tutor is typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a cytology or microscopy question..."
          className="flex-1 px-3 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-blue-500 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/10 shrink-0"
          disabled={isLoading || !input.trim()}
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

    </div>
  );
}
