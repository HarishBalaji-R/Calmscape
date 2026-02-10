import React from "react";
import { motion } from "framer-motion";
import { useSoundStore, soundConfigs, SoundId } from "../store/soundStore";

const sliderClass =
  "w-full h-1.5 rounded-full appearance-none bg-slate-700 accent-sky-400 cursor-pointer";

interface Props {
  className?: string;
}

const SoundMixer: React.FC<Props> = ({ className }) => {
  const enabled = useSoundStore((s) => s.enabled);
  const volume = useSoundStore((s) => s.volume);
  const masterMuted = useSoundStore((s) => s.masterMuted);
  const toggle = useSoundStore((s) => s.toggle);
  const setVolume = useSoundStore((s) => s.setVolume);
  const toggleMasterMuted = useSoundStore((s) => s.toggleMasterMuted);
  const applyPreset = useSoundStore((s) => s.applyPreset);

  const handleVolumeChange = (id: SoundId, value: string) => {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) {
      setVolume(id, parsed);
    }
  };

  const handlePresetClick = (preset: "deep-focus" | "rainy-night" | "forest-morning") => {
    if (preset === "deep-focus") {
      applyPreset({
        enabled: { rain: true, birds: false, wind: true, water: true },
        volume: { rain: 0.6, wind: 0.5, water: 0.4, birds: 0.0 }
      });
    } else if (preset === "rainy-night") {
      applyPreset({
        enabled: { rain: true, birds: false, wind: false, water: true },
        volume: { rain: 0.85, water: 0.35, birds: 0.0, wind: 0.0 }
      });
    } else if (preset === "forest-morning") {
      applyPreset({
        enabled: { rain: false, birds: true, wind: true, water: true },
        volume: { birds: 0.9, wind: 0.3, water: 0.45, rain: 0.0 }
      });
    }
  };

  return (
    <motion.section
      className={`rounded-3xl bg-slate-900/70 border border-slate-800/80 p-4 sm:p-6 backdrop-blur-xl shadow-xl ${className ?? ""}`}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      whileHover={{ translateY: -2 }}
    >
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-sky-300 uppercase">
            Soundscape
          </h2>
          <p className="text-xs text-slate-400">
            Mix your perfect ambient background.
          </p>
        </div>
        <button
          type="button"
          onClick={toggleMasterMuted}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition
            ${
              masterMuted
                ? "bg-slate-800 text-slate-300 border border-slate-600"
                : "bg-sky-500/90 text-slate-950 shadow-lg shadow-sky-500/30"
            }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              masterMuted ? "bg-slate-500" : "bg-emerald-400"
            }`}
          />
          {masterMuted ? "Muted" : "Playing"}
        </button>
      </header>

      <div className="mb-3 flex flex-wrap gap-2 text-[11px]">
        <span className="text-slate-500">Presets:</span>
        <button
          type="button"
          onClick={() => handlePresetClick("deep-focus")}
          className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-slate-200 hover:border-emerald-400/80 hover:text-emerald-100 hover:bg-emerald-500/10 transition text-[11px]"
        >
          Deep focus
        </button>
        <button
          type="button"
          onClick={() => handlePresetClick("rainy-night")}
          className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-slate-200 hover:border-sky-400/80 hover:text-sky-100 hover:bg-sky-500/10 transition text-[11px]"
        >
          Rainy night
        </button>
        <button
          type="button"
          onClick={() => handlePresetClick("forest-morning")}
          className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-slate-200 hover:border-lime-400/80 hover:text-lime-100 hover:bg-lime-500/10 transition text-[11px]"
        >
          Forest morning
        </button>
      </div>

      <div className="space-y-3">
        {soundConfigs.map((config) => (
          <button
            key={config.id}
            type="button"
            onClick={() => toggle(config.id)}
            className={`group flex w-full flex-col gap-1.5 rounded-2xl border px-3 py-2.5 text-left transition ${
              enabled[config.id]
                ? "border-sky-500/60 bg-sky-500/10"
                : "border-slate-700/80 bg-slate-900/80"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-50">
                  {config.label}
                </p>
                <p className="text-[11px] text-slate-400">
                  {config.description}
                </p>
              </div>
              <div
                className={`h-6 w-11 rounded-full border flex items-center px-0.5 transition ${
                  enabled[config.id]
                    ? "border-sky-400 bg-sky-500/80 justify-end"
                    : "border-slate-600 bg-slate-800 justify-start"
                }`}
              >
                <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
              </div>
            </div>

            <div className="mt-1 flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume[config.id] ?? 0.7}
                onChange={(e) => handleVolumeChange(config.id, e.target.value)}
                className={sliderClass}
              />
              <span className="w-10 text-right text-[10px] text-slate-400 tabular-nums">
                {Math.round((volume[config.id] ?? 0.7) * 100)}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </motion.section>
  );
};

export default SoundMixer;

