import { Calendar, MapPin } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';

const TOP_ACCENT = {
  blue: 'border-t-[#005a9e]',
  orange: 'border-t-[#c7500a]',
  green: 'border-t-[#2e7d32]',
};

const PILL_COLOR = {
  blue: 'bg-[#e7f1fb] text-[#005a9e] dark:bg-cyan-950/60 dark:text-cyan-300',
  orange: 'bg-[#fff3e0] text-[#c7500a] dark:bg-amber-950/60 dark:text-amber-300',
  green: 'bg-[#e8f5e9] text-[#2e7d32] dark:bg-emerald-950/60 dark:text-emerald-300',
};

export default function ExperienceTimeline() {
  const { data } = usePortfolioData();
  return (
    <section id="internships" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#dee2e6] pb-2 dark:border-slate-800">
        <h2 className="font-serif text-2xl font-semibold text-[#212529] dark:text-slate-100">
          <BlurText text="Internships & Industry Training" delay={55} />
        </h2>
        <span className="font-mono text-xs text-[#868e96]">
          {data.internships.length} Completed Roles • Coimbatore
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {data.internships.map((item) => (
          <SpotlightCard
            key={item.id}
            className={`editorial-card border-t-[3px] ${
              TOP_ACCENT[item.accent] || TOP_ACCENT.blue
            } p-5`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                  PILL_COLOR[item.accent] || PILL_COLOR.blue
                }`}
              >
                {item.domain}
              </span>
              <span className="font-mono text-[11px] text-[#6c757d] dark:text-slate-400">
                {item.period}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-lg font-semibold text-[#212529] dark:text-white">
              {item.role}
            </h3>
            <p className="text-sm font-semibold text-[#005a9e] dark:text-cyan-300">
              {item.company}
            </p>

            <div className="mt-1.5 flex items-center gap-3 text-xs text-[#868e96]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {item.location}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Calendar className="h-3 w-3" />
                {item.period}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 text-[13.5px] text-[#495057] dark:text-slate-300">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#005a9e] dark:bg-cyan-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#f1f3f5] pt-3 dark:border-slate-800">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#dee2e6] bg-[#f8f9fa] px-2 py-0.5 font-mono text-[10px] text-[#495057] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
