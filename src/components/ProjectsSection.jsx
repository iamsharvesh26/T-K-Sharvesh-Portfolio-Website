import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, Calendar, Cpu, Layers, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import RotatingText from './reactbits/RotatingText';
import SpotlightCard from './reactbits/SpotlightCard';
import TiltedCard from './reactbits/TiltedCard';

function ProjectVisual({ type }) {
  if (type === 'sattam') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded border border-[#dee2e6] bg-gradient-to-br from-[#0d3b6e] via-[#0a2d55] to-[#102a4c] p-4 dark:border-slate-700">
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-36 rounded-xl border border-white/20 bg-white/10 p-2.5 backdrop-blur-sm"
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold text-amber-300">SATTAM AI</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-1.5">
            <div className="h-4 rounded bg-white/15 px-2 font-mono text-[8px] leading-4 text-slate-200">
              legal.user@app
            </div>
            <div className="h-4 rounded bg-white/15 px-2 font-mono text-[8px] leading-4 text-slate-300">
              ••••••••
            </div>
            <div className="h-4 rounded bg-[#c7500a] text-center font-mono text-[8px] font-bold leading-4 text-white">
              LOGIN
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (type === 'portal') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded border border-[#dee2e6] bg-gradient-to-br from-[#f8f9fa] via-[#e7f1fb] to-[#dee8f5] p-4 dark:border-slate-700 dark:from-slate-900 dark:to-slate-800">
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full max-w-[215px] rounded-lg border border-[#b6d4f5] bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center gap-1 border-b border-[#f1f3f5] pb-1 dark:border-slate-800">
            <span className="h-2 w-2 rounded-full bg-[#c7500a]" />
            <span className="h-2 w-2 rounded-full bg-[#005a9e]" />
            <span className="h-2 w-2 rounded-full bg-[#2e7d32]" />
            <span className="ml-auto font-mono text-[8px] text-[#005a9e]">internship.portal</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded bg-[#f8f9fa] px-2 py-1 dark:bg-slate-800">
              <span className="h-1.5 w-16 rounded bg-[#005a9e]/60" />
              <span className="rounded bg-[#e8f5e9] px-1.5 font-mono text-[7px] font-semibold text-[#2e7d32]">
                APPROVED
              </span>
            </div>
            <div className="flex items-center justify-between rounded bg-[#f8f9fa] px-2 py-1 dark:bg-slate-800">
              <span className="h-1.5 w-14 rounded bg-[#0d3b6e]/60" />
              <span className="rounded bg-[#e7f1fb] px-1.5 font-mono text-[7px] font-semibold text-[#005a9e]">
                ACTIVE
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded border border-[#dee2e6] bg-gradient-to-br from-[#0a2d55] via-[#0d3b6e] to-[#123c2d] p-4 dark:border-slate-700">
      <motion.div
        animate={{ scale: [0.8, 1.45], opacity: [0.55, 0] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeOut' }}
        className="absolute h-24 w-24 rounded-full border border-emerald-400/50"
      />
      <motion.div
        animate={{ x: [-4, 4, -4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex flex-col items-center"
      >
        <div className="flex h-14 w-20 items-center justify-center rounded-xl border border-emerald-400/40 bg-slate-900/90">
          <Cpu className="h-6 w-6 text-emerald-400" />
        </div>
        <span className="mt-2 font-mono text-[9px] tracking-wider text-emerald-200">
          AUTONOMOUS ROVER • IIP
        </span>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const { data } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#dee2e6] pb-2 dark:border-slate-800">
        <h2 className="font-serif text-2xl font-semibold text-[#212529] dark:text-slate-100">
          <RotatingText
            texts={['Projects', 'AI, Web & Robotics Builds']}
            interval={3400}
          />
        </h2>
        <span className="font-mono text-xs text-[#868e96]">
          Click any card for case study
        </span>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {data.projects.map((project) => (
          <TiltedCard key={project.id} rotateAmplitude={6} scaleOnHover={1.015}>
            <SpotlightCard
              spotlightColor="rgba(199, 80, 10, 0.1)"
              className="editorial-card flex h-full cursor-pointer flex-col justify-between p-4"
            >
              <div onClick={() => setSelectedProject(project)}>
                <ProjectVisual type={project.visualType} />

                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <span className="rounded bg-[#e7f1fb] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005a9e] dark:bg-cyan-950/60 dark:text-cyan-300">
                    {project.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#868e96]">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-lg font-semibold leading-snug text-[#212529] dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-1.5 line-clamp-3 text-[13.5px] text-[#495057] dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#dee2e6] bg-[#f8f9fa] px-2 py-0.5 font-mono text-[10px] text-[#495057] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#f1f3f5] pt-2.5 text-xs font-semibold text-[#005a9e] dark:border-slate-800 dark:text-cyan-300">
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </SpotlightCard>
          </TiltedCard>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-lg border border-[#dee2e6] bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0d1424]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 rounded border border-[#dee2e6] p-1.5 text-[#495057] hover:border-[#c7500a] hover:text-[#c7500a] dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded bg-[#e7f1fb] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#005a9e] dark:bg-cyan-950 dark:text-cyan-300">
                {selectedProject.category}
              </span>

              <h3 className="mt-2.5 pr-8 font-serif text-2xl font-semibold text-[#212529] dark:text-white">
                {selectedProject.title}
              </h3>

              <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#6c757d] dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar className="h-3.5 w-3.5 text-[#005a9e]" />
                  {selectedProject.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5 text-[#c7500a]" />
                  Role: {selectedProject.role}
                </span>
              </div>

              <div className="mt-5 space-y-3.5 text-sm">
                <div className="border-l-4 border-[#005a9e] bg-[#f0f7ff] p-3.5 dark:bg-slate-900">
                  <div className="font-mono text-[11px] font-semibold uppercase text-[#005a9e] dark:text-cyan-300">
                    Objective
                  </div>
                  <p className="mt-1 text-[#212529] dark:text-slate-200">
                    {selectedProject.objective}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-[#6c757d]">
                    Execution &amp; Contribution
                  </div>
                  <p className="mt-1 text-[#343a40] dark:text-slate-300">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="border-l-4 border-[#2e7d32] bg-[#f2fbf4] p-3.5 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[#2e7d32] dark:text-emerald-300">
                    <Award className="h-3.5 w-3.5" />
                    Outcome &amp; Impact
                  </div>
                  <p className="mt-1 text-[#212529] dark:text-emerald-100">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
