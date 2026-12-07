import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';

export default function AwardsSection() {
  const { data } = usePortfolioData();
  return (
    <section id="awards" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <h2 className="section-heading">
        <BlurText text="Awards, Honors & Publications" delay={55} />
      </h2>

      {/* Dual Gradient Callout Banners matching reference consortium/conference banners */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <SpotlightCard className="rounded-md border border-[#b6d4f5] border-l-4 border-l-[#005a9e] bg-gradient-to-r from-[#f8f9fa] to-[#e7f1fb] p-4 dark:border-slate-700 dark:border-l-cyan-400 dark:from-slate-900 dark:to-slate-800">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#005a9e] dark:text-cyan-300">
            Academic Distinction
          </div>
          <h3 className="mt-1 font-serif text-lg font-semibold text-[#212529] dark:text-white">
            Best Outgoing Student of Department
          </h3>
          <p className="mt-1.5 text-[13.5px] text-[#343a40] dark:text-slate-300">
            Awarded at <span className="font-semibold">PSG Polytechnic College</span> upon
            graduating with <span className="font-mono font-semibold">95.2%</span> (First
            Class with Distinction) in Information Technology.
          </p>
        </SpotlightCard>

        <SpotlightCard
          spotlightColor="rgba(199, 80, 10, 0.14)"
          className="rounded-md border border-[#ffe0b2] border-l-4 border-l-[#c7500a] bg-gradient-to-r from-[#fff8f0] to-[#fff3e0] p-4 dark:border-slate-700 dark:border-l-amber-400 dark:from-slate-900 dark:to-amber-950/30"
        >
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#c7500a] dark:text-amber-300">
            Published Research &amp; Project Award
          </div>
          <h3 className="mt-1 font-serif text-lg font-semibold text-[#212529] dark:text-white">
            IIP Book Series • Best Final Year Project
          </h3>
          <p className="mt-1.5 text-[13.5px] text-[#343a40] dark:text-slate-300">
            <span className="font-semibold">
              Autonomous Delivery Robot — Little Indian The Last Mile
            </span>{' '}
            won Best Final Year Project of Department and was published in the IIP Book Series.
          </p>
        </SpotlightCard>
      </div>

      {/* Clean Award Rows */}
      <div className="mt-5 divide-y divide-[#f1f3f5] rounded-md border border-[#dee2e6] bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0d1424]">
        {data.awardsList.map((award, idx) => (
          <div
            key={`${award.title}-${idx}`}
            className="flex flex-col gap-1 px-4 py-3 transition-colors hover:bg-[#f8f9fa] dark:hover:bg-slate-800/50 sm:flex-row sm:items-baseline sm:gap-5"
          >
            <span className="w-12 shrink-0 font-mono text-xs font-semibold text-[#c7500a] dark:text-amber-400">
              {award.year}
            </span>
            <div className="flex-1">
              <span className="text-sm font-semibold text-[#212529] dark:text-slate-100">
                {award.title}
              </span>
              <span className="mx-2 hidden text-[#adb5bd] sm:inline">—</span>
              <span className="block text-[13px] text-[#6c757d] dark:text-slate-400 sm:inline">
                {award.org}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
