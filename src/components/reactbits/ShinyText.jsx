/**
 * React Bits — ShinyText
 * Renders a smooth metallic shimmer sweep across text.
 */
export default function ShinyText({ text, className = '', speed = 4 }) {
  return (
    <span
      className={`inline-block bg-[length:200%_100%] bg-clip-text text-transparent animate-shine ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, currentColor 35%, rgba(199, 80, 10, 0.95) 50%, currentColor 65%)',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}
