import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

const TELEMETRY_TABS = [
  { id: 'react', label: 'React.jsx' },
  { id: 'embedded', label: 'ATmega16.c' },
  { id: 'metrics', label: 'Telemetry' },
];

export default function Hero({ onOpenChat }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('react');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [gpioPins, setGpioPins] = useState([true, false, true, true]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % resumeData.profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const togglePin = (index) => {
    setGpioPins((prev) => prev.map((val, idx) => (idx === index ? !val : val)));
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6"
    >
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-16 right-1/4 h-80 w-80 rounded-full bg-indigo-500/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>B.E. CSE @ PSG College of Technology • 95.2% IT Diploma</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:leading-[1.08]">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{resumeData.profile.name}</span>
          </h1>

          <div className="mt-4 flex h-10 items-center gap-2 text-lg font-medium text-slate-600 dark:text-slate-300 sm:text-2xl">
            <Sparkles className="h-5 w-5 shrink-0 text-cyan-400" />
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block font-display text-slate-800 dark:text-slate-100"
                >
                  {resumeData.profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {resumeData.profile.summary}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <Bot className="h-4 w-4 text-cyan-400" />
              <span>Chat with Sharvesh AI</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Meta & Socials */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-cyan-400" />
              {resumeData.profile.location}
            </span>
            <span className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
            <a
              href={resumeData.profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-500"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={resumeData.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-500"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={resumeData.profile.blog}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-500"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Blogspot</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Silicon & React Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl" />

            {/* Window bar */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-200/70 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  sharvesh.workspace
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-500">
                <Terminal className="h-3 w-3" />
                ONLINE
              </span>
            </div>

            {/* Interactive Tabs */}
            <div className="mb-4 flex gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-900/90">
              {TELEMETRY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-1 rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition ${
                    activeTab === tab.id
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="hero-code-tab"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-slate-800"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'react' && (
                <motion.div
                  key="react"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200"
                >
                  <p className="text-slate-500">// Component-driven frontend engineering</p>
                  <p className="mt-1">
                    <span className="text-indigo-400">const</span>{' '}
                    <span className="text-cyan-300">developer</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    name: <span className="text-emerald-300">&quot;K Sharvesh&quot;</span>,
                  </p>
                  <p className="pl-4">
                    stack: [<span className="text-emerald-300">&quot;React JS&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;JS&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;Python&quot;</span>],
                  </p>
                  <p className="pl-4">
                    award: <span className="text-amber-300">&quot;Best Outgoing Student&quot;</span>,
                  </p>
                  <p className="pl-4">
                    diplomaScore: <span className="text-cyan-300">95.2</span>,
                  </p>
                  <p>{'};'}</p>
                </motion.div>
              )}

              {activeTab === 'embedded' && (
                <motion.div
                  key="embedded"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="rounded-2xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
                    <p className="text-slate-500">/* ATmega16 GPIO Interface Simulation */</p>
                    <p className="mt-1">
                      <span className="text-indigo-400">#include</span>{' '}
                      <span className="text-emerald-300">&lt;avr/io.h&gt;</span>
                    </p>
                    <p>
                      <span className="text-cyan-300">DDRB</span> = 0x0F;{' '}
                      <span className="text-slate-500">// Click pins below</span>
                    </p>
                    <p>
                      <span className="text-cyan-300">PORTB</span> = 0b0000
                      {gpioPins.map((on) => (on ? '1' : '0')).join('')};
                    </p>
                  </div>

                  {/* Interactive GPIO Simulator */}
                  <div className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-100/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                      <Cpu className="h-4 w-4 text-emerald-400" />
                      GPIO PB0–PB3
                    </span>
                    <div className="flex gap-2">
                      {gpioPins.map((active, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => togglePin(idx)}
                          className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[11px] font-bold transition ${
                            active
                              ? 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-400/40'
                              : 'bg-slate-300 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                          title={`Toggle Pin PB${idx}`}
                        >
                          {idx}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'metrics' && (
                <motion.div
                  key="metrics"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-2 gap-2.5"
                >
                  {resumeData.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="font-display text-lg font-bold text-gradient">
                        {item.value}
                      </div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.subtext}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>PSG Tech • CSE</span>
              <span className="font-mono text-cyan-500">Ready for Opportunities</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
