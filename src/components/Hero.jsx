import { motion } from 'framer-motion';
import {
  Award,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';
import CountUp from './reactbits/CountUp';
import DecryptedText from './reactbits/DecryptedText';
import Dock from './reactbits/Dock';
import Magnet from './reactbits/Magnet';
import RotatingText from './reactbits/RotatingText';
import ShinyText from './reactbits/ShinyText';
import SpotlightCard from './reactbits/SpotlightCard';

export default function Hero({ onOpenChat }) {
  const { data } = usePortfolioData();
  const profileLinks = [
    { label: 'GitHub', href: data.profile.github, icon: Github },
    { label: 'LinkedIn', href: data.profile.linkedin, icon: Linkedin },
    { label: 'Tech Blog', href: data.profile.blog, icon: ExternalLink },
    { label: 'Email', href: `mailto:${data.profile.email}`, icon: Mail },
    { label: 'Phone', href: `tel:${data.profile.phone}`, icon: Phone },
  ];

  const dockItems = [
    { label: 'Timeline', href: '#timeline', icon: <Terminal className="h-4 w-4" /> },
    { label: 'Internships', href: '#internships', icon: <Briefcase className="h-4 w-4" /> },
    { label: 'Projects', href: '#projects', icon: <Code2 className="h-4 w-4" /> },
    { label: 'Awards', href: '#awards', icon: <Award className="h-4 w-4" /> },
    { label: 'Skills', href: '#skills', icon: <Cpu className="h-4 w-4" /> },
    {
      label: 'Ask AI',
      href: '#chat',
      onClick: (e) => {
        e.preventDefault();
        onOpenChat();
      },
      icon: <Bot className="h-4 w-4 text-[#c7500a]" />,
    },
  ];

  return (
    <section id="about" className="relative z-10 mx-auto max-w-[1000px] px-4 pt-10 pb-12 sm:px-6">
      <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
        {/* Left Column (~195px): Circular Avatar + Profile Links */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[220px] shrink-0 md:w-[195px]"
        >
          <Magnet padding={24} magnetStrength={5} className="mx-auto block w-fit">
            <div className="relative mx-auto flex h-[176px] w-[176px] items-center justify-center rounded-full border-2 border-[#dee2e6] bg-gradient-to-br from-[#0d3b6e] via-[#005a9e] to-[#0a2d55] shadow-md dark:border-slate-700">
              <div className="absolute inset-2 rounded-full border border-white/20" />
              <div className="text-center text-white">
                <div className="font-serif text-4xl font-bold tracking-wider">KS</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cyan-200">
                  PSG Tech • CSE
                </div>
              </div>
              <span
                title="Active Builder"
                className="absolute right-3 bottom-3 h-4 w-4 rounded-full border-2 border-white bg-[#2e7d32]"
              />
            </div>
          </Magnet>

          {/* Profiles List */}
          <div className="mt-6">
            <div className="pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#868e96]">
              Developer Profiles
            </div>
            <ul className="divide-y divide-[#f1f3f5] border-t border-[#f1f3f5] dark:divide-slate-800 dark:border-slate-800">
              {profileLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex items-center gap-2.5 py-2 text-[13px] font-medium text-[#343a40] transition-colors hover:text-[#c7500a] dark:text-slate-300 dark:hover:text-amber-300"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#005a9e] dark:text-cyan-400" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.aside>

        {/* Right Column: Editorial Bio + KPI Grid + Interest Pills + React Bits Dock */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#212529] dark:text-white sm:text-[2.25rem]">
            <BlurText text={data.profile.name} delay={70} />
          </h1>

          <p className="mt-1 text-[15px] font-medium text-[#005a9e] dark:text-cyan-300">
            {data.profile.subtitle}
          </p>

          {/* Left-bordered Quote / Tagline Strip */}
          <div className="mt-3 border-l-[3px] border-[#c7500a] bg-[#fff8f2] py-1.5 pl-3.5 pr-3 text-left text-sm text-[#495057] dark:bg-amber-950/20 dark:text-slate-300">
            <ShinyText
              text={data.profile.tagline.split('|')[0]?.trim() || 'Passionate Problem Solver'}
              className="font-semibold text-[#212529] dark:text-white"
            />
            <span className="mx-2 text-[#adb5bd]">|</span>
            <RotatingText
              texts={data.profile.roles}
              className="font-medium text-[#005a9e] dark:text-cyan-300"
            />
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6c757d] dark:text-slate-400 md:justify-start">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#005a9e]" />
              {data.profile.location}
            </span>
            <span>•</span>
            <span>Best Outgoing Student Awardee</span>
            <span>•</span>
            <span>Published in IIP Book Series</span>
          </div>

          <p className="mt-4 text-[15.5px] leading-relaxed text-[#343a40] dark:text-slate-300">
            {data.profile.summary}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#495057] dark:text-slate-400">
            {data.profile.secondaryBio}
          </p>

          {/* 4x2 KPI Stat-Chip Grid (matching reference color-coded top border cards) */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {data.kpiChips.map((chip) => (
              <SpotlightCard
                key={chip.label}
                className={`editorial-card border-t-[3px] ${chip.borderColor} px-3 py-2.5 text-left`}
              >
                <div className="font-serif text-xl font-bold text-[#212529] dark:text-white">
                  {chip.numValue !== undefined ? (
                    <CountUp
                      to={chip.numValue}
                      decimals={chip.decimals}
                      suffix={chip.suffix}
                    />
                  ) : (
                    <DecryptedText text={chip.textValue} />
                  )}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#005a9e] dark:text-cyan-300">
                  {chip.label}
                </div>
                <div className="text-[11px] text-[#868e96] dark:text-slate-400">
                  {chip.subtext}
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Core Interest Pills */}
          <div className="mt-5 flex flex-wrap justify-center gap-1.5 md:justify-start">
            {data.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-[#dee2e6] bg-[#f8f9fa] px-3 py-1 text-xs font-medium text-[#495057] transition hover:border-[#005a9e] hover:bg-[#e7f1fb] hover:text-[#0d3b6e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                {interest}
              </span>
            ))}
          </div>

          {/* React Bits Interactive Dock Navigator */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Dock items={dockItems} />
            <Magnet padding={24} magnetStrength={4}>
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0d3b6e] px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[#c7500a] dark:bg-cyan-600 dark:hover:bg-amber-600"
              >
                <Bot className="h-4 w-4" />
                Chat with Sharvesh AI
              </button>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
