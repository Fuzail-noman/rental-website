import { motion } from "framer-motion";

// The signature element: a house drawn like an architectural blueprint,
// tracing itself in on load. Reused (smaller, static-ish) as a motif
// elsewhere so the brand has one consistent visual signature.
export default function BlueprintHouse({ className = "", animate = true }) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i = 1) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: i * 0.15, duration: 1.4, ease: "easeInOut" },
        opacity: { delay: i * 0.15, duration: 0.3 },
      },
    }),
  };

  const Path = motion.path;
  const initial = animate ? "hidden" : "visible";

  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* dimension ticks */}
      <Path
        d="M40 300 L440 300"
        stroke="#C9A15A"
        strokeWidth="1"
        strokeDasharray="4 4"
        custom={0}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* roof */}
      <Path
        d="M60 170 L240 60 L420 170"
        stroke="#E4C688"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        custom={1}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* walls */}
      <Path
        d="M100 170 L100 290 L380 290 L380 170"
        stroke="#E4C688"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        custom={1.6}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* door */}
      <Path
        d="M215 290 L215 220 L265 220 L265 290"
        stroke="#C9A15A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        custom={2.2}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* left window */}
      <Path
        d="M135 200 L175 200 L175 240 L135 240 Z"
        stroke="#C9A15A"
        strokeWidth="1.5"
        custom={2.4}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* right window */}
      <Path
        d="M305 200 L345 200 L345 240 L305 240 Z"
        stroke="#C9A15A"
        strokeWidth="1.5"
        custom={2.5}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      {/* center ridge marker */}
      <Path
        d="M240 60 L240 40"
        stroke="#C9A15A"
        strokeWidth="1.5"
        custom={2.8}
        initial={initial}
        animate="visible"
        variants={draw}
      />
      <motion.circle
        cx="240"
        cy="34"
        r="4"
        fill="#C9A15A"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 0.4 }}
      />
    </svg>
  );
}
