import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * React Bits — Dock
 * macOS-inspired interactive floating dock with spring icon magnification.
 */
export default function Dock({ items = [], className = '' }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const dockRef = useRef(null);

  return (
    <div
      ref={dockRef}
      onMouseLeave={() => setHoveredIdx(null)}
      className={`inline-flex items-end gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 ${className}`}
    >
      {items.map((item, idx) => {
        const distance = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const scale = distance === 0 ? 1.32 : distance === 1 ? 1.15 : 1;

        return (
          <motion.a
            key={item.label}
            href={item.href}
            onClick={item.onClick}
            onMouseEnter={() => setHoveredIdx(idx)}
            animate={{ scale, y: distance === 0 ? -6 : distance === 1 ? -2 : 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            title={item.label}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#005a9e] hover:bg-[#e7f1fb] hover:text-[#0d3b6e] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            {item.icon}
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0d3b6e] px-2 py-0.5 font-mono text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
              {item.label}
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
