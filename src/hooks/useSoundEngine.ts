import { useEffect } from "react";
import { Howl, Howler } from "howler";
import { soundConfigs, SoundId, useSoundStore } from "../store/soundStore";

const instances: Partial<Record<SoundId, Howl>> = {};

export function useSoundEngine() {
  const started = useSoundStore((s) => s.started);
  const enabled = useSoundStore((s) => s.enabled);
  const volume = useSoundStore((s) => s.volume);
  const masterMuted = useSoundStore((s) => s.masterMuted);

  useEffect(() => {
    // If user hasn't started the session yet, ensure everything is silent.
    if (!started) {
      Object.values(instances).forEach((howl) => {
        if (howl) {
          howl.fade(howl.volume(), 0, 200);
        }
      });
      return;
    }

    // Try to unlock audio context after an explicit user gesture.
    if (Howler.ctx && Howler.ctx.state === "suspended") {
      Howler.ctx.resume().catch(() => {
        // ignore; browser may still block until another gesture
      });
    }

    soundConfigs.forEach((config) => {
      let howl = instances[config.id];
      if (!howl) {
        howl = new Howl({
          src: [config.file],
          loop: true,
          volume: volume[config.id] ?? 0.7
        });
        instances[config.id] = howl;
      }

      const targetVolume = masterMuted ? 0 : volume[config.id] ?? 0.7;

      if (enabled[config.id] && !masterMuted) {
        if (!howl.playing()) {
          howl.play();
        }
        howl.fade(howl.volume(), targetVolume, 400);
      } else {
        // fade out but keep instance for quick resume
        howl.fade(howl.volume(), 0, 300);
      }
    });
  }, [started, enabled, volume, masterMuted]);
}

