import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ExperienceTimeline() {
  const [tab, setTab] = useState('internships');

  return (
    <section id="experience" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500">
              03 // Journey &amp; Milestones
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Experience &amp; <span className="text-gradient">Education</span>
            </h2>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-white/70 p-1.5 dark:border-slate-800 dark:bg-slate-900/70">
            <button
              type="button"
              onClick={() => setTab('internships')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                tab === 'internships'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Internships (3)
            </button>
            <button
              type="button"
              onClick={() => setTab('education')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                tab === 'education'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Education (3)
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'internships' ? (
            <motion.div
              key="internships"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-indigo-500 before:to-emerald-400 sm:pl-10 sm:before:left-3.5"
            >
              {resumeData.internships.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-panel relative rounded-3xl p-6"
                >
                  <span className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950 shadow-md shadow-cyan-400/50 sm:-left-[34px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-600 dark:text-cyan-300">
                        {item.domain}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold">{item.role}</h3>
                      <p className="text-sm font-medium text-indigo-500 dark:text-indigo-300">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 bg-slate-100/70 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-0.5 before:bg-gradient-to-b before:from-indigo-400 before:via-cyan-400 before:to-emerald-400 sm:pl-10 sm:before:left-3.5"
            >
              {resumeData.education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-panel relative rounded-3xl p-6"
                >
                  <span className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-400 bg-slate-950 shadow-md shadow-indigo-400/50 sm:-left-[34px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                        {edu.status}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold">{edu.degree}</h3>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="rounded-xl bg-gradient-to-r from-cyan-500/15 to-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
                        {edu.metric}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {edu.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                      >
                        <Award className="h-3.5 w-3.5 text-amber-400" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
