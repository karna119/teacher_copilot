/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { geminiFetch as fetch } from "../lib/clientGeminiProxy";
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  User,
  Lightbulb,
  ArrowRight,
  RefreshCw
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

const CONTEXT_PROMPTS = [
  "Formulate 3 Bloom-based Course Outcomes for Database Systems",
  "Summarize active learning activities for a 50-minute AI lecture",
  "Recommend continuous assessment parameters for an agile development workshop",
  "Write an email template to notify HOD of curriculum alignment reviews"
];

export default function AIChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      sender: "assistant",
      text: "Greetings Academician! I am your curated EduGenie Assistant. Send any customized requests regarding lesson plans, grading schemas, question distributions, or syllabus drafting. How can I facilitate your curriculum planning today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: `m-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, history: [] })
      });
      const data = await response.json();
      if (data.success) {
        const assistantMsg: Message = {
          id: `m-${Date.now() + 1}`,
          sender: "assistant",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        const errMsg: Message = {
          id: `m-${Date.now() + 1}`,
          sender: "assistant",
          text: "ERROR: Generative system was unable to formulate a response. Root Cause: " + data.error,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setMessages((prev) => [...prev, errMsg]);
      }
    } catch (e) {
      console.error(e);
      const errMsg: Message = {
        id: `m-${Date.now() + 1}`,
        sender: "assistant",
        text: "Error reaching serverside chat proxy.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-msg",
        sender: "assistant",
        text: "Welcome back! What academic task or mapping constraints can I draft or evaluate for you?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto p-2 h-[550px]">
      {/* Suggestions panel (left 2/5ths) */}
      <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm self-start space-y-5">
        <div className="border-b pb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Lightbulb className="h-5 w-5 text-amber-500 animate-pulse" />
            <h3 className="font-sans font-extrabold text-sm text-slate-800">Socratic Suggestion Keys</h3>
          </div>
          <button
            id="chat-clear-btn"
            onClick={clearChat}
            className="text-[10px] uppercase font-bold text-slate-450 hover:text-indigo-600 transition-colors flex items-center gap-0.5"
            title="Reset active chat streams"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="space-y-2.5">
          <p className="text-[11px] text-slate-450 leading-relaxed">
            Click any core suggestion pill below to query the virtual educator assistant directly regarding course mapping standards:
          </p>
          <div className="flex flex-col gap-2">
            {CONTEXT_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                id={`chat-prompt-sugg-${prompt.slice(0, 15).replace(/\s+/g, "_")}`}
                type="button"
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="w-full text-left text-[11px] p-2.5 rounded-xl border border-slate-150 bg-slate-50/50 hover:bg-slate-100/80 transition-all font-medium text-slate-700 flex items-center justify-between group outline-none"
              >
                <span className="truncate pr-2">{prompt}</span>
                <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transform translate-x-1 group-hover:translate-x-0 transition-all text-indigo-650 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main chat window container (right 3/5ths) */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between overflow-hidden relative">
        {/* Messages list body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[460px]">
          {messages.map((msg) => {
            const isAI = msg.sender === "assistant";
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 max-w-[85%] ${isAI ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                <div
                  className={`p-2 rounded-full border shrink-0 ${
                    isAI
                      ? "bg-indigo-50 border-indigo-200 text-indigo-605 text-indigo-600"
                      : "bg-slate-100 border-slate-300 text-slate-700"
                  }`}
                >
                  {isAI ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>

                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed space-y-1 ${
                    isAI
                      ? "bg-slate-50 border border-slate-150 text-slate-805 rounded-tl-none font-medium"
                      : "bg-indigo-600 border border-indigo-500 text-white rounded-tr-none font-semibold"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span
                    className={`block text-[9px] text-right mt-1 font-mono ${
                      isAI ? "text-slate-400" : "text-indigo-200"
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-indigo-650 italic pl-5 py-3">
              <Bot className="h-4 w-4 animate-bounce" />
              <span>EduGenie Assistant thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="border-t border-slate-150 p-3 bg-slate-50/50 flex items-center gap-2 relative"
        >
          <input
            id="chat-input-text-box"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            placeholder="Query syllabus outlines or accreditation CO-PO guidelines..."
            className="flex-1 text-xs bg-white border border-slate-205 rounded-xl pl-3.5 pr-10 py-2.5 outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            id="chat-submit-message-btn"
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-xl shadow-sm transition-all absolute right-5 top-4.5 shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
