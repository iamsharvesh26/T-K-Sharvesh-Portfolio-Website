import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Send } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';
import Magnet from './reactbits/Magnet';

export default function ContactSection({ onOpenAdmin }) {
  const { data } = usePortfolioData();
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
    window.open(`mailto:${data.profile.email}?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <>
      <section id="contact" className="relative z-10 mx-auto max-w-[1000px] px-4 pt-10 pb-16 sm:px-6">
        <h2 className="section-heading">
          <BlurText text="Contact & Profiles" delay={55} />
        </h2>

        <div className="mt-5 grid gap-6 md:grid-cols-12">
          {/* Left: Reference-style bordered Key-Value Contact Block + Profile Buttons */}
          <div className="space-y-4 md:col-span-5">
            <div className="divide-y divide-[#f1f3f5] rounded-md border border-[#dee2e6] bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#868e96]">
                    Email
                  </div>
                  <a
                    href={`mailto:${data.profile.email}`}
                    className="text-sm font-medium text-[#005a9e] hover:underline dark:text-cyan-300"
                  >
                    {data.profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', data.profile.email)}
                  aria-label="Copy email"
                  className="rounded p-1.5 text-[#868e96] hover:bg-[#f1f3f5] hover:text-[#0d3b6e] dark:hover:bg-slate-800"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-[#2e7d32]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#868e96]">
                    Mobile
                  </div>
                  <a
                    href={`tel:${data.profile.phone}`}
                    className="font-mono text-sm font-medium text-[#212529] hover:text-[#005a9e] dark:text-slate-100"
                  >
                    {data.profile.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', data.profile.phone)}
                  aria-label="Copy phone"
                  className="rounded p-1.5 text-[#868e96] hover:bg-[#f1f3f5] hover:text-[#0d3b6e] dark:hover:bg-slate-800"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-[#2e7d32]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="px-4 py-3">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#868e96]">
                  Institution &amp; Location
                </div>
                <div className="text-sm text-[#343a40] dark:text-slate-300">
                  PSG College of Technology, {data.profile.location}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#343a40] transition hover:border-[#005a9e] hover:text-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#343a40] transition hover:border-[#005a9e] hover:text-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={data.profile.blog}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#343a40] transition hover:border-[#005a9e] hover:text-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Blogspot
              </a>
            </div>
          </div>

          {/* Right: Direct Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-md border border-[#dee2e6] bg-[#f8f9fa] p-5 dark:border-slate-800 dark:bg-[#0d1424] md:col-span-7"
          >
            <h3 className="font-serif text-lg font-semibold text-[#212529] dark:text-white">
              Send a Direct Message
            </h3>
            <p className="mt-0.5 text-xs text-[#6c757d] dark:text-slate-400">
              Composes an email directly to {data.profile.email}.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name"
                className="rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900"
              />
              <input
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="Your Email"
                className="rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900"
              />
            </div>

            <textarea
              rows={3}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write your message..."
              className="mt-3 w-full resize-none rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              {submitted ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2e7d32]">
                  <Check className="h-4 w-4" />
                  Mail client opened!
                </span>
              ) : (
                <span className="text-xs text-[#868e96]">
                  React + Vite + React Bits Portfolio
                </span>
              )}

              <Magnet padding={20} magnetStrength={4}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded bg-[#0d3b6e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#c7500a] dark:bg-cyan-600 dark:hover:bg-amber-600"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </button>
              </Magnet>
            </div>
          </form>
        </div>
      </section>

      {/* Full-width Reference Editorial Footer */}
      <footer className="border-t border-[#dee2e6] bg-[#f8f9fa] py-6 text-center text-xs text-[#6c757d] dark:border-slate-800 dark:bg-[#070b14] dark:text-slate-400">
        <div className="mx-auto max-w-[1000px] px-4">
          <p className="font-medium text-[#343a40] dark:text-slate-200">
            {data.profile.name} • {data.profile.subtitle}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#868e96]">
            Built with React, Vite, Tailwind CSS, Framer Motion &amp; React Bits Animations
            {onOpenAdmin && (
              <>
                {' '}
                •{' '}
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="font-semibold text-[#005a9e] underline hover:text-[#c7500a] dark:text-cyan-300"
                >
                  Admin Edit
                </button>
              </>
            )}
          </p>
        </div>
      </footer>
    </>
  );
}
