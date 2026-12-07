import { motion } from 'framer-motion';

/**
 * React Bits — Aurora
 * Subtle animated ambient gradient backdrop tuned for both editorial light and dark modes.
 */
export default function Aurora() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] overflow-hidden opacity-45 dark:opacity-55"
      aria-hidden="true"
    >
      <motion.div
        animate={{ x: ['-10%', '8%', '-10%'], scale: [1, 1.08, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-80 w-[620px] rounded-full bg-gradient-to-r from-[#005a9e]/20 via-[#0d3b6e]/15 to-[#c7500a]/15 blur-[95px] dark:from-cyan-500/25 dark:via-indigo-500/20 dark:to-amber-500/15"
      />
      <motion.div
        animate={{ x: ['12%', '-10%', '12%'], scale: [1.05, 0.95, 1.05] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 right-1/4 h-72 w-[520px] rounded-full bg-gradient-to-r from-[#c7500a]/15 via-[#2e7d32]/10 to-[#005a9e]/20 blur-[90px] dark:from-amber-500/15 dark:via-emerald-500/15 dark:to-cyan-500/25"
      />
    </div>
  );
}
