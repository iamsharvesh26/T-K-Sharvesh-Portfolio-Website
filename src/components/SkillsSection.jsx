import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';

export default function SkillsSection({ isDark }) {
  const { data } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [gpioPins, setGpioPins] = useState([true, false, true, true]);
  const canvasRef = useRef(null);

  const visibleCategories =
    selectedCategory === 'all'
      ? data.skillCategories
      : data.skillCategories.filter((c) => c.id === selectedCategory);

  const totalSkillsCount = data.skillCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  // Reference-style HTML5 Canvas Donut Chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 210;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const outerR = 88;
    const innerR = 54;
    let startAngle = -Math.PI / 2;

    const totalShare = data.skillCategories.reduce((s, c) => s + (c.share || 0), 0) || 100;
    data.skillCategories.forEach((cat) => {
      const sliceAngle = ((cat.share || 0) / totalShare) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, startAngle, startAngle + sliceAngle);
      ctx.arc(cx, cy, innerR, startAngle + sliceAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = cat.color;
      ctx.fill();
      ctx.strokeStyle = isDark ? '#0d1424' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      startAngle += sliceAngle;
    });
  }, [isDark, data.skillCategories]);

  const togglePin = (index) => {
    setGpioPins((prev) => prev.map((val, idx) => (idx === index ? !val : val)));
  };

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
      <h2 className="section-heading">
        <BlurText text="Technical Skills & Domain Matrix" delay={55} />
      </h2>

      {/* Donut Chart + Summary Legend Card (matching reference Publications Donut layout) */}
      <div className="mt-5 grid items-center gap-6 rounded-md border border-[#dee2e6] bg-[#f8f9fa] p-5 dark:border-slate-800 dark:bg-[#0d1424] md:grid-cols-12">
        <div className="relative mx-auto flex h-[210px] w-[210px] items-center justify-center md:col-span-4">
          <canvas ref={canvasRef} className="h-[210px] w-[210px]" />
          <div className="pointer-events-none absolute text-center">
            <div className="font-serif text-2xl font-bold text-[#212529] dark:text-white">
              {totalSkillsCount}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#6c757d]">
              Core Skills
            </div>
          </div>
        </div>

        <div className="space-y-4 md:col-span-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {data.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat.id ? 'all' : cat.id))
                }
                className={`rounded border bg-white p-2.5 text-left transition dark:bg-slate-900 ${
                  selectedCategory === cat.id
                    ? 'border-[#005a9e] ring-2 ring-[#005a9e]/20'
                    : 'border-[#dee2e6] hover:border-[#005a9e] dark:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="font-mono text-xs font-bold text-[#212529] dark:text-white">
                    {cat.share}%
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-[#495057] dark:text-slate-300">
                  {cat.title}
                </div>
              </button>
            ))}
          </div>

          {/* Interactive ATmega16 GPIO Register Demo */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#dee2e6] bg-white px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-2 font-mono text-xs text-[#343a40] dark:text-slate-200">
              <Cpu className="h-4 w-4 text-[#2e7d32]" />
              <span>ATmega16 PORTB Demo:</span>
              <span className="rounded bg-[#f1f3f5] px-2 py-0.5 font-semibold text-[#0d3b6e] dark:bg-slate-800 dark:text-cyan-300">
                0b0000{gpioPins.map((on) => (on ? '1' : '0')).join('')}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {gpioPins.map((active, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePin(idx)}
                  className={`h-7 w-9 rounded font-mono text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#2e7d32] text-white shadow-sm'
                      : 'border border-[#dee2e6] bg-[#f8f9fa] text-[#6c757d] dark:border-slate-700 dark:bg-slate-800'
                  }`}
                >
                  PB{idx}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
            selectedCategory === 'all'
              ? 'bg-[#0d3b6e] text-white'
              : 'border border-[#dee2e6] bg-white text-[#495057] hover:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          All Categories
        </button>
        {data.skillCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
              selectedCategory === cat.id
                ? 'bg-[#0d3b6e] text-white'
                : 'border border-[#dee2e6] bg-white text-[#495057] hover:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Skill Breakdown Cards */}
      <motion.div layout className="mt-4 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category) => (
            <motion.div
              layout
              key={category.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <SpotlightCard className="editorial-card h-full p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-[#212529] dark:text-white">
                    {category.title}
                  </h3>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                </div>
                <p className="mt-1 text-xs text-[#6c757d] dark:text-slate-400">
                  {category.description}
                </p>

                <div className="mt-4 space-y-3">
                  {category.skills.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#212529] dark:text-slate-100">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#868e96]">
                          {skill.tag}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#e9ecef] dark:bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: idx * 0.06 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
