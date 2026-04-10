import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),_transparent_28%),radial-gradient(circle_at_80%_18%,_rgba(167,139,250,0.2),_transparent_24%),linear-gradient(180deg,_#050816_0%,_#040915_50%,_#02040d_100%)]" />
      <div className="ambient-grid absolute inset-x-0 top-0 h-[70%] opacity-70" />

      <motion.div
        animate={{ scale: [1, 1.08, 1], x: [0, 56, 0], y: [0, -32, 0] }}
        className="orb-float absolute -left-28 top-24 h-72 w-72 rounded-full bg-sky-400/20 blur-[120px]"
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        animate={{ scale: [1.04, 1, 1.04], x: [0, -36, 0], y: [0, 28, 0] }}
        className="absolute right-[-5rem] top-12 h-80 w-80 rounded-full bg-violet-500/20 blur-[130px]"
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], x: [0, 26, 0], y: [0, -20, 0] }}
        className="absolute bottom-[-7rem] left-1/3 h-72 w-72 rounded-full bg-cyan-300/10 blur-[110px]"
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0)_0%,rgba(5,8,22,0.2)_35%,rgba(5,8,22,0.95)_100%)]" />
    </div>
  );
}
