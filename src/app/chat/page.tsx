"use client";

import { useEffect, useRef, useState } from "react";
import {
  Send,
  MessageCircle,
  Trash2,
  Loader2,
  Bot,
  User,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateId } from "@/lib/utils";
import {
  getProfile,
  getChatHistory,
  saveChatHistory,
  clearChatHistory,
} from "@/lib/storage";
import { ChatMessage, COURSE_SHORT_LABELS } from "@/types";
import MathRenderer from "@/components/MathRenderer";
import { useTranslation } from "@/lib/i18n";

export default function ChatPage() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [course, setCourse] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const profile = getProfile();
    if (profile) {
      setCourse(COURSE_SHORT_LABELS[profile.course]);
    }

    const history = getChatHistory();
    if (history.length > 0) {
      setMessages(history);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(content?: string) {
    const text = content || input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    // Auto-resize textarea
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          course,
        }),
      });

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: data.message || data.error || "Sorry, I couldn't generate a response.",
        timestamp: Date.now(),
      };

      const updatedMessages = [...newMessages, assistantMessage];
      setMessages(updatedMessages);
      saveChatHistory(updatedMessages);
    } catch {
      const errorMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: t.chat.errorMessage,
        timestamp: Date.now(),
      };
      const updatedMessages = [...newMessages, errorMessage];
      setMessages(updatedMessages);
    } finally {
      setIsLoading(false);
    }
  }

  function handleClear() {
    setMessages([]);
    clearChatHistory();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    // Auto-resize
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 150) + "px";
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="border-b border-border bg-surface px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            <MessageCircle size={20} className="text-accent-dark" />
          </div>
          <div>
            <h1 className="font-bold text-foreground">{t.chat.title}</h1>
            <p className="text-xs text-muted">
              {t.chat.subtitle}{course ? ` · ${course}` : ""}
            </p>
          </div>
        </div>
        {messages.length > 0 && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-error transition-colors px-3 py-2 rounded-lg hover:bg-error/5"
          >
            <Trash2 size={14} />
            {t.chat.clearChat}
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState
            onPromptClick={(p) => sendMessage(p)}
            greeting={t.chat.greeting}
            greetingDesc={t.chat.greetingDesc}
            tryAsking={t.chat.tryAsking}
            quickPrompts={t.chat.quickPrompts as unknown as string[]}
          />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-primary" />
                </div>
                <div className="bg-surface rounded-2xl rounded-tl-sm border border-border px-4 py-3">
                  <div className="flex items-center gap-2 text-muted">
                    <Loader2 size={14} className="animate-spin" />
                    <span className="text-sm">{t.chat.thinking}</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-surface px-4 py-4 flex-shrink-0">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder={t.chat.placeholder}
                rows={1}
                className="w-full px-4 py-3 pr-12 rounded-xl border border-border bg-background text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition resize-none"
                disabled={isLoading}
              />
            </div>
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className={cn(
                "p-3 rounded-xl transition-all flex-shrink-0",
                input.trim() && !isLoading
                  ? "bg-primary text-white hover:bg-primary-light shadow-md"
                  : "bg-muted/10 text-muted cursor-not-allowed"
              )}
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-[10px] text-muted/50 mt-2 text-center">
            {t.chat.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-fade-in",
        isUser ? "flex-row-reverse" : ""
      )}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
          isUser ? "bg-primary" : "bg-primary/10"
        )}
      >
        {isUser ? (
          <User size={16} className="text-white" />
        ) : (
          <Bot size={16} className="text-primary" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-primary text-white rounded-tr-sm"
            : "bg-surface border border-border rounded-tl-sm"
        )}
      >
        {isUser ? (
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        ) : (
          <MathRenderer content={message.content} className="text-sm" />
        )}
      </div>
    </div>
  );
}

function EmptyState({
  onPromptClick,
  greeting,
  greetingDesc,
  tryAsking,
  quickPrompts,
}: {
  onPromptClick: (prompt: string) => void;
  greeting: string;
  greetingDesc: string;
  tryAsking: string;
  quickPrompts: string[];
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-12">
      <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-4">
        <Sparkles size={28} className="text-accent-dark" />
      </div>
      <h2 className="text-xl font-bold text-foreground mb-2">
        {greeting}
      </h2>
      <p className="text-muted text-sm text-center max-w-md mb-8">
        {greetingDesc}
      </p>

      <div className="w-full max-w-md space-y-2">
        <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
          {tryAsking}
        </p>
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => onPromptClick(prompt)}
            className="w-full text-left px-4 py-3 rounded-xl bg-surface border border-border text-sm text-foreground hover:border-primary/30 hover:shadow-sm transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
