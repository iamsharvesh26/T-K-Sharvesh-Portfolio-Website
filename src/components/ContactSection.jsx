import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `From: ${formState.name} (${formState.email || 'No email provided'})\n\n${formState.message}`
    );
    window.open(`mailto:${resumeData.profile.email}?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="relative z-10 px-4 pt-20 pb-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500">
            05 // Let&apos;s Connect
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Get in <span className="text-gradient">Touch</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold">Direct Channels</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Open to software engineering, React JS frontend, and embedded systems
                opportunities or collaborations.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-5 w-5 shrink-0 text-cyan-400" />
                    <div className="truncate">
                      <div className="text-[11px] font-mono text-slate-400">Email</div>
                      <a
                        href={`mailto:${resumeData.profile.email}`}
                        className="truncate text-sm font-medium hover:text-cyan-400"
                      >
                        {resumeData.profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('email', resumeData.profile.email)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-200/60 hover:text-cyan-500 dark:hover:bg-slate-800"
                    aria-label="Copy email"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400">Phone</div>
                      <a
                        href={`tel:${resumeData.profile.phone}`}
                        className="text-sm font-medium hover:text-emerald-400"
                      >
                        {resumeData.profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', resumeData.profile.phone)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-200/60 hover:text-emerald-400 dark:hover:bg-slate-800"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <MapPin className="h-5 w-5 shrink-0 text-indigo-400" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Location</div>
                    <div className="text-sm font-medium">{resumeData.profile.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={resumeData.profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={resumeData.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={resumeData.profile.blog}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <ExternalLink className="h-4 w-4" />
                Blogspot
              </a>
            </div>
          </motion.div>

          {/* Quick Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Compose an instant email directly to {resumeData.profile.email}.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-500 dark:text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm outline-none transition focus:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/80"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-500 dark:text-slate-400">
                  Your Email
                </label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm outline-none transition focus:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/80"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-xs text-slate-500 dark:text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Hi Sharvesh, let's collaborate on a React or Embedded project..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/80"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              {submitted ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Check className="h-4 w-4" />
                  Email client opened — thank you!
                </span>
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Opens your default mail app pre-filled
                </span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-95"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </motion.form>
        </div>

        <footer className="mt-16 border-t border-slate-200/70 pt-8 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          Built with React, Vite, Tailwind CSS &amp; Framer Motion • Portfolio of{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            K Sharvesh
          </span>
        </footer>
      </div>
    </section>
  );
}
