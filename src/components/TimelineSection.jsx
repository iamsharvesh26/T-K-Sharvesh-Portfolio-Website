import { motion } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';

const BADGE_STYLES = {
  AWARD: 'bg-[#fff3e0] text-[#c7500a] border-[#ffe0b2] dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  PUBLICATION: 'bg-[#e8f5e9] text-[#2e7d32] border-[#c8e6c9] dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
  PROJECT: 'bg-[#e7f1fb] text-[#005a9e] border-[#b6d4f5] dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800',
  INTERNSHIP: 'bg-[#f1f3f5] text-[#0d3b6e] border-[#dee2e6] dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  EDUCATION: 'bg-[#f8f9fa] text-[#495057] border-[#dee2e6] dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700',
};

export default function TimelineSection() {
  const { data } = usePortfolioData();
  return (
    <section id="timeline" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <h2 className="section-heading">
        <BlurText text="Chronological Timeline" delay={60} />
      </h2>

      <div className="mt-5 overflow-hidden rounded-md border border-[#dee2e6] bg-white dark:border-slate-800 dark:bg-[#0d1424]">
        <table className="w-full border-collapse text-left text-sm">
          <tbody>
            {data.timelineByYear.map((group) => (
              <FragmentGroup key={group.year} group={group} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function FragmentGroup({ group }) {
  return (
    <>
      <tr className="border-t-2 border-[#dee2e6] bg-[#f8f9fa] dark:border-slate-700 dark:bg-slate-900/90">
        <th
          colSpan={2}
          className="px-4 py-2 font-serif text-base font-semibold text-[#0d3b6e] dark:text-cyan-300"
        >
          {group.year}
        </th>
      </tr>
      {group.entries.map((entry, idx) => (
        <motion.tr
          key={`${group.year}-${idx}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: idx * 0.04 }}
          className={`border-t border-[#f1f3f5] transition-colors hover:bg-[#f8f9fa] dark:border-slate-800 dark:hover:bg-slate-800/50 ${
            entry.highlight ? 'bg-[#f8fbff] dark:bg-slate-900/40' : ''
          }`}
        >
          <td className="w-[125px] align-top px-4 py-3 font-mono text-xs text-[#6c757d] dark:text-slate-400">
            {entry.date}
          </td>
          <td className="px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-block rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${
                  BADGE_STYLES[entry.badge] || BADGE_STYLES.EDUCATION
                }`}
              >
                {entry.badge}
              </span>
              <span className="font-semibold text-[#212529] dark:text-slate-100">
                {entry.title}
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[#495057] dark:text-slate-400">
              {entry.detail}
            </p>
          </td>
        </motion.tr>
      ))}
    </>
  );
}
