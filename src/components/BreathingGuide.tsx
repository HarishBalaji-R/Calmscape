import React from "react";
import { motion } from "framer-motion";

const BreathingGuide: React.FC = () => {
  return (
    <section className="rounded-3xl bg-slate-900/70 border border-slate-800/80 p-4 sm:p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center">
      <h2 className="mb-3 text-sm font-semibold tracking-wide text-emerald-300 uppercase">
        Breathing cycle
      </h2>
      <p className="mb-5 text-xs text-slate-400 text-center max-w-xs">
        Follow the circle. Inhale as it grows, hold at the top, exhale as it
        returns.
      </p>

      <div className="relative flex items-center justify-center">
        <motion.div
          className="h-40 w-40 sm:h-48 sm:w-48 rounded-full bg-gradient-to-tr from-emerald-500/30 via-sky-500/40 to-cyan-400/40 blur-xl"
          animate={{
            scale: [1, 1.15, 1.2, 1.15, 1],
            opacity: [0.4, 0.75, 0.9, 0.75, 0.4]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border border-emerald-400/70 shadow-lg shadow-emerald-500/25 flex items-center justify-center"
          animate={{
            scale: [1, 1.1, 1.15, 1.05, 1],
            borderColor: [
              "rgba(52,211,153,0.4)",
              "rgba(14,165,233,0.7)",
              "rgba(56,189,248,0.8)",
              "rgba(14,165,233,0.7)",
              "rgba(52,211,153,0.4)"
            ]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <motion.span
            className="text-xs font-medium tracking-wide text-emerald-100"
            animate={{
              opacity: [1, 1, 1, 0.8, 0.9],
              scale: [1, 1.05, 1.08, 1, 1]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Inhale · Hold · Exhale
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default BreathingGuide;

