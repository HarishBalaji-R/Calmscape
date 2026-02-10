import React from "react";
import Scene from "./components/Scene";
import SoundMixer from "./components/SoundMixer";
import BreathingGuide from "./components/BreathingGuide";
import { useSoundEngine } from "./hooks/useSoundEngine";
import { useSoundStore } from "./store/soundStore";

const App: React.FC = () => {
  useSoundEngine();
  const started = useSoundStore((s) => s.started);
  const setStarted = useSoundStore((s) => s.setStarted);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 text-slate-50 flex items-center justify-center px-4 py-5">
      <div className="w-full max-w-6xl space-y-4 sm:space-y-6">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400">
              Calmscape Studio
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
              A gentle, interactive nature space.
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-xl">
              Layer ambient sounds, watch the scene breathe, and take a few
              quiet minutes for yourself.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live mix
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Guided breathe
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStarted(!started)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
                started
                  ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-100"
                  : "border-sky-400/70 bg-sky-500/10 text-sky-100"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  started ? "bg-emerald-400" : "bg-sky-400"
                }`}
              />
              {started ? "Pause soundscape" : "Begin soundscape"}
            </button>
          </div>
        </header>

        <main className="grid h-[calc(100vh-5.5rem)] gap-4 sm:gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-4 sm:gap-5">
            <Scene />
            <SoundMixer />
          </div>
          <BreathingGuide />
        </main>
      </div>
    </div>
  );
};

export default App;

