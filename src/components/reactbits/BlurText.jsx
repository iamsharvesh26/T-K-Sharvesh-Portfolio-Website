import { motion } from 'framer-motion';

/**
 * React Bits — BlurText
 * Animates text word-by-word from blurred/offset to crisp focus on mount or scroll.
 */
export default function BlurText({
  text = '',
  delay = 55,
  className = '',
  animateBy = 'words',
}) {
  const elements = animateBy === 'letters' ? text.split('') : text.split(' ');

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ filter: 'blur(8px)', opacity: 0, y: 12 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.45,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-transform"
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}
