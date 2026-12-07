import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, KeyRound, RotateCcw, Send, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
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
  text: "Hello! I'm **Sharvesh AI**. Ask me about K Sharvesh's **95.2% IT Diploma & awards**, **internships**, **projects**, **skills**, or **contact details**!",
};

function FormattedMessage({ text }) {
  const lines = text.split('\n');

  const renderInline = (line) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-[#0d3b6e] dark:text-white">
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
  const { data } = usePortfolioData();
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
          replyText = await getGeminiAssistantReply(query, updatedHistory, apiKey.trim(), data);
        } catch {
          replyText = `${getLocalAssistantReply(
            query,
            data
          )}\n\n*(Note: Live Gemini API check failed, so I answered from the built-in resume engine.)*`;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 340));
        replyText = getLocalAssistantReply(query, data);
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

  return (
    <>
      {/* Reference-style Navy Circle Launcher + Pulsing Pill Label */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2"
          >
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="hidden rounded-full bg-[#0d3b6e] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg sm:inline-flex items-center gap-1.5"
            >
              Ask Sharvesh AI
            </motion.button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Sharvesh AI assistant"
              className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-white bg-[#0d3b6e] text-white shadow-xl transition-all duration-200 hover:scale-105 hover:bg-[#c7500a]"
            >
              <Bot className="h-6 w-6" />
              <span className="absolute right-1 top-1 h-3 w-3 animate-bounce rounded-full border-2 border-white bg-[#e74c3c]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reference-style Popover Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed right-4 bottom-4 z-50 flex h-[500px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-xl border border-[#dee2e6] bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0d1424] sm:right-5 sm:bottom-5"
          >
            {/* Deep Navy Header */}
            <div className="flex items-center justify-between bg-[#0d3b6e] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <Bot className="h-5 w-5 text-amber-300" />
                <div>
                  <div className="font-serif text-sm font-semibold">Sharvesh AI</div>
                  <div className="font-mono text-[10px] text-slate-200">
                    {apiKey.trim() ? 'Gemini Live Mode' : 'Resume Knowledge Assistant'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  title="Optional Gemini API Key"
                  aria-label="Toggle API key settings"
                  className="rounded p-1.5 text-slate-200 hover:bg-white/10"
                >
                  <KeyRound className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMessages([INITIAL_MESSAGE])}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="rounded p-1.5 text-slate-200 hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="rounded p-1.5 text-slate-200 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {showSettings && (
              <div className="border-b border-[#dee2e6] bg-[#f8f9fa] px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900">
                <label className="block font-mono text-[10px] uppercase text-[#6c757d]">
                  Optional Gemini API Key (works offline without one)
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Paste AIza... key"
                  className="mt-1 w-full rounded border border-[#dee2e6] bg-white px-2.5 py-1 font-mono text-xs outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 space-y-2.5 overflow-y-auto bg-[#f8f9fa] p-3.5 text-xs sm:text-[13px] dark:bg-[#090f1d]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 ${
                      msg.sender === 'user'
                        ? 'bg-[#0d3b6e] text-white'
                        : 'border border-[#dee2e6] bg-white text-[#343a40] dark:border-slate-800 dark:bg-[#0d1424] dark:text-slate-200'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <p>{msg.text}</p>
                    ) : (
                      <FormattedMessage text={msg.text} />
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-lg border border-[#dee2e6] bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#0d1424]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#005a9e] [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#005a9e] [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#005a9e]" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Light-Blue Suggestion Pills */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#dee2e6] bg-white px-3 py-2 dark:border-slate-800 dark:bg-[#0d1424]">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-[#b6d4f5] bg-[#e7f1fb] px-2.5 py-1 text-[11px] font-medium text-[#005a9e] transition hover:bg-[#005a9e] hover:text-white dark:border-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#dee2e6] bg-white p-2.5 dark:border-slate-800 dark:bg-[#0d1424]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, awards..."
                className="flex-1 rounded border border-[#dee2e6] bg-[#f8f9fa] px-3 py-1.5 text-xs outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0d3b6e] text-white transition hover:bg-[#c7500a] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
