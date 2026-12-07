import { motion } from 'framer-motion';
import { Award, BookOpen, Code2, Cpu, Users } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function BentoHighlights() {
  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500">
            01 // Snapshot & Recognition
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Bridging <span className="text-gradient">Modern Web</span> &amp;{' '}
            <span className="text-gradient">Embedded Hardware</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-12">
          {/* Card 1: Main Bio & Diploma Distinction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel group relative overflow-hidden rounded-3xl p-6 md:col-span-7"
          >
            <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-500/20" />
            <div className="flex items-center gap-3 text-cyan-500">
              <Award className="h-6 w-6" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Academic Excellence
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold">
              95.2% IT Diploma &amp; Best Outgoing Student
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Graduated with First Class with Distinction from{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                PSG Polytechnic College
              </span>
              , earning both the{' '}
              <span className="font-semibold text-cyan-500">
                Best Outgoing Student of Department
              </span>{' '}
              and{' '}
              <span className="font-semibold text-indigo-400">
                Best Final Year Project
              </span>{' '}
              awards before advancing into B.E. CSE at{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                PSG College of Technology
              </span>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {resumeData.awards.map((award) => (
                <span
                  key={award}
                  className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300"
                >
                  {award}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: IIP Book Series Publication */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 md:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3 text-emerald-400">
                <BookOpen className="h-6 w-6" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Published Research
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">
                Published in IIP Book Series
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Co-created <span className="font-semibold">Little Indian The Last Mile</span>,
                an autonomous last-mile delivery robot combining hardware integration with
                structured engineering documentation.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span>Autonomous Robotics</span>
              <span className="font-mono">07/2023 – 04/2024</span>
            </div>
          </motion.div>

          {/* Card 3: Dual Engineering Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="glass-panel rounded-3xl p-6 md:col-span-5"
          >
            <div className="flex items-center gap-3 text-indigo-400">
              <div className="flex -space-x-1">
                <Code2 className="h-6 w-6" />
                <Cpu className="h-6 w-6 text-cyan-400" />
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Full-Stack + Silicon
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold">
              3 Industry Internships Completed
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Hands-on industry experience across React JS UI engineering (Bluekode Academy),
              Web Development (LeadPro Info Tech), and Embedded C / ATmega16 GPIO systems
              (Embuzz Technologies).
            </p>
          </motion.div>

          {/* Card 4: Campus Leadership & Content Creation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="glass-panel rounded-3xl p-6 md:col-span-7"
          >
            <div className="flex items-center gap-3 text-amber-400">
              <Users className="h-6 w-6" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Leadership &amp; Community
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold">
              Clubs, Documentation &amp; Content Creation
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-xs font-mono text-cyan-500">PSG Tech (Current)</div>
                <div className="mt-1 text-sm font-semibold">Volunteer</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Tamil Mandram Club &amp; CSE Association
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-xs font-mono text-indigo-400">PSG Polytechnic</div>
                <div className="mt-1 text-sm font-semibold">Secretary &amp; Program Exec</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Tamil Mandram Club &amp; IT Association
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
