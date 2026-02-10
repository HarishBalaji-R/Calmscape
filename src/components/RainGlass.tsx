import React from "react";

const DROPS = 40;

const RainGlass: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* subtle glass sheen */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/4 via-white/2 to-white/6 backdrop-blur-[2px] mix-blend-screen" />

      {/* soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/60" />

      {/* falling streaks */}
      {Array.from({ length: DROPS }).map((_, i) => {
        const delay = (i * 0.35) % 8;
        const left = 5 + ((i * 17) % 90);
        const duration = 4 + (i % 5);

        return (
          <span
            key={i}
            className="rain-drop"
            style={
              {
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
};

export default RainGlass;

