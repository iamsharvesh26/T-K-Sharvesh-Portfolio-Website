import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe, Sparkles, Terminal } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const CATEGORY_ICONS = {
  web: Globe,
  programming: Terminal,
  embedded: Cpu,
  soft: Sparkles,
};

const ACCENT_CLASSES = {
  cyan: 'from-cyan-400 to-sky-500',
  indigo: 'from-indigo-400 to-violet-500',
  emerald: 'from-emerald-400 to-teal-500',
  amber: 'from-amber-400 to-orange-500',
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? resumeData.skillCategories
      : resumeData.skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500">
              02 // Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Skills &amp; <span className="text-gradient">Capabilities</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-md shadow-cyan-500/20'
                  : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300'
              }`}
            >
              All Domains
            </button>
            {resumeData.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-md shadow-cyan-500/20'
                    : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Terminal;
              const gradient = ACCENT_CLASSES[category.accent] || ACCENT_CLASSES.cyan;

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel rounded-3xl p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-slate-950 shadow-sm`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-xl font-bold">{category.title}</h3>
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {category.skills.map((skill, idx) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {skill.tag}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.08, ease: 'easeOut' }}
                            className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
