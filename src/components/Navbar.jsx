import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Bot, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'internships', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'awards', label: 'Awards' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, toggleTheme, onOpenChat }) {
  const { data } = usePortfolioData();
  const [activeSection, setActiveSection] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tickerLoops = [...(data.tickerItems || []), ...(data.tickerItems || [])];

  return (
    <div className="sticky top-0 z-40">
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#0d3b6e] via-[#005a9e] to-[#c7500a]"
      />

      {/* Primary Editorial Navbar (54px) */}
      <header className="h-[54px] border-b border-[#dee2e6] bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#070b14]/95">
        <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between px-4 sm:px-6">
          <a
            href="#about"
            className="font-serif text-lg font-semibold tracking-tight text-[#0d3b6e] transition hover:text-[#c7500a] dark:text-cyan-300"
          >
            {data.profile.name}
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-[13px] font-bold transition-colors duration-200 ${
                    isActive
                      ? 'text-[#c7500a] dark:text-amber-400'
                      : 'text-[#495057] hover:text-[#c7500a] dark:text-slate-300 dark:hover:text-amber-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-1.5 rounded bg-[#0d3b6e] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#c7500a] dark:bg-cyan-600 dark:hover:bg-amber-600"
            >
              <Bot className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#dee2e6] bg-[#f8f9fa] text-[#495057] transition hover:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-[#0d3b6e]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#dee2e6] bg-[#f8f9fa] text-[#495057] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <div className="border-b border-[#dee2e6] bg-white px-4 py-3 shadow-md dark:border-slate-800 dark:bg-[#0b1120] lg:hidden">
          <div className="mx-auto grid max-w-[1040px] grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded px-3 py-1.5 text-xs font-bold ${
                  activeSection === item.id
                    ? 'bg-[#e7f1fb] text-[#0d3b6e] dark:bg-slate-800 dark:text-cyan-300'
                    : 'text-[#495057] dark:text-slate-300'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Secondary Sticky Highlights Marquee Ticker (38px) */}
      <div className="ticker-wrap relative flex h-[38px] items-center overflow-hidden border-b-2 border-[#0a2d55] bg-[#0d3b6e] text-white">
        <div className="relative z-10 flex h-full shrink-0 items-center gap-1.5 bg-[#c7500a] px-3.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
          <Sparkles className="h-3 w-3" />
          <span>Highlights</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track items-center">
            {tickerLoops.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                className="inline-flex items-center whitespace-nowrap border-r border-white/15 px-5 py-1 text-xs font-medium text-slate-100 transition hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
