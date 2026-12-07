import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, Calendar, Cpu, Layers, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

function ProjectVisual({ type }) {
  if (type === 'sattam') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-4">
        <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-indigo-500/25 blur-xl" />
        <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-cyan-500/25 blur-xl" />
        {/* Animated Android Login Mockup */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-36 rounded-2xl border border-indigo-400/30 bg-slate-900/90 p-3 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] text-cyan-300">SATTAM AI</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-16 rounded bg-slate-700" />
            <div className="h-5 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 font-mono text-[8px] text-slate-400">
              user@legal.ai
            </div>
            <div className="h-5 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 font-mono text-[8px] text-slate-500">
              ••••••••
            </div>
            <div className="h-5 rounded-md bg-gradient-to-r from-cyan-500 to-indigo-500 text-center font-mono text-[8px] font-bold leading-5 text-white">
              SIGN IN
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (type === 'portal') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-cyan-950/70 to-slate-900 p-4">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full max-w-[220px] rounded-xl border border-cyan-400/30 bg-slate-900/90 p-3 shadow-2xl"
        >
          <div className="mb-2 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-auto font-mono text-[8px] text-cyan-300">portal.app</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="col-span-1 space-y-1 rounded bg-slate-800/70 p-1.5">
              <div className="h-1.5 w-8 rounded bg-cyan-400/50" />
              <div className="h-1.5 w-6 rounded bg-slate-700" />
              <div className="h-1.5 w-7 rounded bg-slate-700" />
            </div>
            <div className="col-span-2 space-y-1.5">
              <div className="flex items-center justify-between rounded bg-slate-800/90 px-2 py-1">
                <span className="h-1.5 w-12 rounded bg-indigo-400/70" />
                <span className="rounded bg-emerald-500/20 px-1 font-mono text-[7px] text-emerald-300">
                  APPLIED
                </span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-800/90 px-2 py-1">
                <span className="h-1.5 w-10 rounded bg-cyan-400/70" />
                <span className="rounded bg-cyan-500/20 px-1 font-mono text-[7px] text-cyan-300">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Robot Visual
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-emerald-950/60 to-slate-900 p-4">
      {/* Radar rings */}
      <motion.div
        animate={{ scale: [0.8, 1.5], opacity: [0.55, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        className="absolute h-28 w-28 rounded-full border border-emerald-400/50"
      />
      <motion.div
        animate={{ scale: [0.8, 1.5], opacity: [0.55, 0] }}
        transition={{ duration: 2.4, delay: 1.2, repeat: Infinity, ease: 'easeOut' }}
        className="absolute h-28 w-28 rounded-full border border-cyan-400/50"
      />
      <motion.div
        animate={{ x: [-4, 4, -4] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex flex-col items-center"
      >
        <div className="flex h-16 w-24 items-center justify-center rounded-2xl border border-emerald-400/40 bg-slate-900/90 shadow-lg shadow-emerald-500/20">
          <Cpu className="h-7 w-7 text-emerald-400" />
        </div>
        <div className="mt-1 flex w-20 justify-between px-1">
          <span className="h-3.5 w-5 rounded-full border border-cyan-400/60 bg-slate-800" />
          <span className="h-3.5 w-5 rounded-full border border-cyan-400/60 bg-slate-800" />
        </div>
        <span className="mt-2 font-mono text-[9px] tracking-wider text-emerald-300">
          AUTONOMOUS NAV • IIP
        </span>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500">
            04 // Featured Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Projects &amp; <span className="text-gradient">Innovations</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Click any project card to inspect the full objective, role, architecture notes, and
            verified outcomes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {resumeData.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedProject(project)}
              className="glass-panel group flex cursor-pointer flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/50"
            >
              <div>
                <ProjectVisual type={project.visualType} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-600 dark:text-cyan-300">
                    {project.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug group-hover:text-cyan-500 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs font-semibold text-cyan-600 dark:border-slate-800 dark:text-cyan-300">
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-slate-600 transition hover:text-rose-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-lg bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                {selectedProject.category}
              </span>

              <h3 className="mt-3 pr-10 font-display text-2xl font-bold">
                {selectedProject.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  {selectedProject.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  Role: {selectedProject.role}
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed">
                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="font-mono text-xs font-semibold uppercase text-cyan-500">
                    Objective
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">
                    {selectedProject.objective}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold uppercase text-indigo-400">
                    Execution &amp; Contribution
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-emerald-500">
                    <Award className="h-4 w-4" />
                    Outcome &amp; Impact
                  </div>
                  <p className="mt-1 text-slate-800 dark:text-emerald-100">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
