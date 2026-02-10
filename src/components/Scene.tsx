import React, { useState } from "react";
import { motion } from "framer-motion";
import RainGlass from "./RainGlass";

const Scene: React.FC = () => {
  const [mode, setMode] = useState<"night" | "dawn">("night");

  const isNight = mode === "night";

  return (
    <section className="relative h-64 sm:h-80 md:h-full w-full overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 shadow-2xl">
      {/* sky gradient */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: isNight
            ? "radial-gradient(circle at 10% 0%, #0f172a 0%, #020617 45%, #000000 100%)"
            : "radial-gradient(circle at 10% 0%, #22c55e 0%, #0f766e 35%, #020617 100%)"
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* distant mountains */}
      <motion.div
        className="absolute inset-x-[-20%] bottom-16 h-40"
        initial={{ y: 20, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          background:
            "linear-gradient(to top, rgba(15,23,42,1), rgba(30,64,175,0.9), rgba(148,163,184,0))"
        }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* nearer hills */}
      <motion.div
        className="absolute inset-x-[-10%] bottom-8 h-32"
        initial={{ y: 25, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          background: isNight
            ? "linear-gradient(to top, rgba(6,78,59,1), rgba(15,118,110,0.9), rgba(22,163,74,0))"
            : "linear-gradient(to top, rgba(21,128,61,1), rgba(101,163,13,0.9), rgba(190,242,100,0))"
        }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.15 }}
      />

      {/* water strip */}
      <motion.div
        className="absolute inset-x-[-10%] bottom-0 h-16"
        animate={{
          opacity: [0.9, 1, 0.95],
          y: [0, -1, 0],
          background: isNight
            ? "linear-gradient(to top, #0f172a, rgba(56,189,248,0.6), rgba(56,189,248,0.2))"
            : "linear-gradient(to top, #0f766e, rgba(59,130,246,0.7), rgba(125,211,252,0.3))"
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* gentle mist */}
      <motion.div
        className="absolute inset-x-[-10%] bottom-10 h-20 bg-gradient-to-t from-slate-900/0 via-slate-200/10 to-slate-100/0"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* moon / sun */}
      <motion.div
        className="absolute right-10 top-10 h-9 w-9 rounded-full shadow-[0_0_40px_rgba(125,211,252,0.7)] cursor-pointer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setMode(isNight ? "dawn" : "night")}
        animate={{
          y: [0, -4, 0],
          opacity: [0.9, 1, 0.9],
          background: isNight
            ? "radial-gradient(circle at 30% 20%, #e5e7eb 0%, #38bdf8 40%, #0ea5e9 100%)"
            : "radial-gradient(circle at 30% 20%, #facc15 0%, #fb923c 40%, #f97316 100%)"
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* floating fireflies / stars */}
      {[...Array(16)].map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-emerald-300/80"
          style={{
            left: `${10 + (index * 5) % 80}%`,
            top: `${20 + (index * 7) % 50}%`
          }}
          animate={{
            opacity: [0, 1, 0],
            y: [-4, 0, -4]
          }}
          transition={{
            duration: 6 + (index % 5),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2
          }}
        />
      ))}

      {/* perched bird silhouette */}
      <motion.div
        className="absolute left-10 bottom-14 h-8 w-10 origin-bottom-left"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
      >
        <div className="absolute bottom-0 left-0 h-1 w-10 rounded-full bg-slate-900/80" />
        <motion.div
          className="relative h-7 w-8"
          animate={{
            y: [0, -1.5, 0],
            rotate: [-2, 1, -2]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="absolute bottom-0 left-2 h-4 w-3 rounded-full bg-slate-200/90" />
          <div className="absolute bottom-3 left-1 h-3 w-5 rounded-full bg-slate-100/90" />
          <div className="absolute bottom-4 left-4 h-2 w-3 rounded-full bg-slate-100/90" />
        </motion.div>
      </motion.div>

      {/* rain on window glass */}
      <RainGlass />

      {/* top overlay for readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/40" />

      {/* mode label */}
      <div className="absolute left-5 top-5 rounded-full bg-slate-900/70 border border-slate-700/70 px-3 py-1 text-[11px] text-slate-200 backdrop-blur-md">
        {isNight ? "Night forest · rain" : "Dawn forest · light breeze"}
      </div>
    </section>
  );
};

export default Scene;

