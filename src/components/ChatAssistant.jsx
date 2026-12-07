import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, KeyRound, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { getGeminiAssistantReply, getLocalAssistantReply } from '../utils/chatEngine';

const QUICK_PROMPTS = [
  'What awards has Sharvesh won?',
  'Tell me about Sattam AI',
  'Delivery Robot & IIP?',
  'Internship experience',
  'React & ATmega16 skills',
  'How to contact?',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi! I'm **Sharvesh AI**. Ask me anything about K Sharvesh's **projects**, **internships**, **95.2% Diploma & awards**, **skills**, or **contact info**!",
};

function FormattedMessage({ text }) {
  const lines = text.split('\n');

  const renderInline = (line) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-slate-950 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <em key={idx} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, i) => (
        <p key={i}>{renderInline(line)}</p>
      ))}
    </div>
  );
}

export default function ChatAssistant({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (rawText) => {
    const query = rawText.trim();
    if (!query || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: query };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput('');
    setIsTyping(true);

    try {
      let replyText = '';
      if (apiKey.trim()) {
        try {
          replyText = await getGeminiAssistantReply(query, updatedHistory, apiKey.trim());
        } catch {
          replyText = `${getLocalAssistantReply(
            query
          )}\n\n*(Note: Live Gemini API key check failed, so I answered using the built-in resume engine.)*`;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 380));
        replyText = getLocalAssistantReply(query);
      }

      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: replyText },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed right-5 bottom-5 z-50 flex items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="hidden rounded-full border border-cyan-400/30 bg-white/90 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur dark:bg-slate-900/90 dark:text-slate-100 sm:inline-flex items-center gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Ask Sharvesh AI
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Sharvesh AI chat assistant"
              className="group relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-2xl shadow-cyan-500/35 transition hover:scale-105 active:scale-95"
            >
              <span className="absolute -inset-1 -z-10 animate-pulse rounded-2xl bg-cyan-400/30 blur-md" />
              <Bot className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="glass-panel fixed right-4 bottom-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-cyan-500/30 shadow-2xl sm:right-6 sm:bottom-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-gradient-to-r from-cyan-500/15 via-indigo-500/10 to-transparent px-4 py-3.5 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-md">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold">
                    Sharvesh AI
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {apiKey.trim() ? 'Gemini Live Mode' : 'Resume Knowledge Engine'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  title="Optional Gemini API Key"
                  aria-label="Toggle API settings"
                  className={`rounded-lg p-2 transition ${
                    showSettings
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <KeyRound className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset chat"
                  aria-label="Reset conversation"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-200/50 hover:text-cyan-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat assistant"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-200/50 hover:text-rose-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Optional API Key Bar */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-b border-slate-200/70 bg-slate-100/70 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <label className="block font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    Optional Gemini API Key (runs 100% locally without one)
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Paste AIza... key for live LLM mode"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs outline-none focus:border-cyan-400 dark:border-slate-700 dark:bg-slate-950"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs sm:text-sm">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                        : 'rounded-bl-sm border border-slate-200/80 bg-slate-100/80 text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <p>{msg.text}</p>
                    ) : (
                      <FormattedMessage text={msg.text} />
                    )}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200/60 px-3 py-2 dark:border-slate-800/80">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-200/70 bg-white/60 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, awards..."
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs outline-none transition focus:border-cyan-400 dark:border-slate-800 dark:bg-slate-900 sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
