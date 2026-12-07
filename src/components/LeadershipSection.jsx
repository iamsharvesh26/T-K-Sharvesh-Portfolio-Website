import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';

export default function LeadershipSection() {
  const { data } = usePortfolioData();
  return (
    <section id="leadership" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <h2 className="section-heading">
        <BlurText text="Education & Campus Leadership" delay={55} />
      </h2>

      {/* Education Table */}
      <h3 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#6c757d]">
        Academic Credentials
      </h3>
      <div className="mt-2 overflow-x-auto rounded-md border border-[#dee2e6] bg-white dark:border-slate-800 dark:bg-[#0d1424]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#dee2e6] bg-[#f8f9fa] font-mono text-xs text-[#6c757d] dark:border-slate-800 dark:bg-slate-900">
              <th className="px-4 py-2.5 font-medium">Program</th>
              <th className="px-4 py-2.5 font-medium">Institution</th>
              <th className="px-4 py-2.5 font-medium">Period</th>
              <th className="px-4 py-2.5 font-medium">Score / Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f3f5] dark:divide-slate-800">
            {data.education.map((edu) => (
              <tr
                key={edu.id}
                className="transition-colors hover:bg-[#f8f9fa] dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-3 font-semibold text-[#212529] dark:text-slate-100">
                  {edu.degree}
                </td>
                <td className="px-4 py-3 text-[#495057] dark:text-slate-300">
                  {edu.institution}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#6c757d] dark:text-slate-400">
                  {edu.period}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded bg-[#e8f5e9] px-2 py-0.5 font-mono text-xs font-semibold text-[#2e7d32] dark:bg-emerald-950/60 dark:text-emerald-300">
                    {edu.metric}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leadership & Club Roles Table */}
      <h3 className="mt-7 font-mono text-xs font-semibold uppercase tracking-wider text-[#6c757d]">
        Roles &amp; Club Responsibilities
      </h3>
      <div className="mt-2 overflow-x-auto rounded-md border border-[#dee2e6] bg-white dark:border-slate-800 dark:bg-[#0d1424]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#dee2e6] bg-[#f8f9fa] font-mono text-xs text-[#6c757d] dark:border-slate-800 dark:bg-slate-900">
              <th className="px-4 py-2.5 font-medium">Role</th>
              <th className="px-4 py-2.5 font-medium">Club / Association</th>
              <th className="px-4 py-2.5 font-medium">Institution</th>
              <th className="px-4 py-2.5 font-medium">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f3f5] dark:divide-slate-800">
            {data.leadershipRoles.map((item, idx) => (
              <tr
                key={idx}
                className="transition-colors hover:bg-[#f8f9fa] dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-3 font-semibold text-[#005a9e] dark:text-cyan-300">
                  {item.role}
                </td>
                <td className="px-4 py-3 font-medium text-[#212529] dark:text-slate-100">
                  {item.org}
                </td>
                <td className="px-4 py-3 text-[#495057] dark:text-slate-300">
                  {item.institution}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#6c757d] dark:text-slate-400">
                  {item.period}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
