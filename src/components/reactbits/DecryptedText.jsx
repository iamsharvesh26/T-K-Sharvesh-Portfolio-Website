import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

/**
 * React Bits — DecryptedText
 * Scrambles characters briefly before settling on the target text (runs on mount or hover).
 */
export default function DecryptedText({
  text = '',
  speed = 32,
  className = '',
  animateOnHover = true,
}) {
  const [displayText, setDisplayText] = useState(text);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        setDisplayText(text);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, trigger]);

  return (
    <span
      onMouseEnter={() => animateOnHover && setTrigger((t) => t + 1)}
      className={className}
    >
      {displayText}
    </span>
  );
}
