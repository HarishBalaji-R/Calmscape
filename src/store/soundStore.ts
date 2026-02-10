import { create } from "zustand";

export type SoundId = "rain" | "birds" | "wind" | "water";

export interface SoundConfig {
  id: SoundId;
  label: string;
  description: string;
  file: string;
}

export const soundConfigs: SoundConfig[] = [
  {
    id: "rain",
    label: "Rain",
    description: "Soft night rain on leaves",
    file: "/audio/rain.mp3"
  },
  {
    id: "birds",
    label: "Birds",
    description: "Morning birds in the forest",
    file: "/audio/birds.mp3"
  },
  {
    id: "wind",
    label: "Wind",
    description: "Gentle mountain wind",
    file: "/audio/wind.mp3"
  },
  {
    id: "water",
    label: "Water",
    description: "Calm river flowing nearby",
    file: "/audio/water.mp3"
  }
];

interface SoundState {
  // has the user explicitly started the session?
  started: boolean;
  enabled: Record<SoundId, boolean>;
  volume: Record<SoundId, number>;
  masterMuted: boolean;
  toggle: (id: SoundId) => void;
  setVolume: (id: SoundId, volume: number) => void;
  toggleMasterMuted: () => void;
  setStarted: (value: boolean) => void;
  applyPreset: (config: {
    enabled?: Partial<Record<SoundId, boolean>>;
    volume?: Partial<Record<SoundId, number>>;
  }) => void;
}

export const useSoundStore = create<SoundState>((set) => ({
  started: false,
  enabled: {
    rain: true,
    birds: true,
    wind: false,
    water: true
  },
  volume: {
    rain: 0.7,
    birds: 0.7,
    wind: 0.4,
    water: 0.6
  },
  masterMuted: false,
  toggle: (id) =>
    set((state) => ({
      enabled: {
        ...state.enabled,
        [id]: !state.enabled[id]
      }
    })),
  setVolume: (id, volume) =>
    set((state) => ({
      volume: {
        ...state.volume,
        [id]: volume
      }
    })),
  toggleMasterMuted: () =>
    set((state) => ({
      masterMuted: !state.masterMuted
    })),
  setStarted: (value: boolean) =>
    set(() => ({
      started: value
    })),
  applyPreset: (config) =>
    set((state) => ({
      enabled: {
        ...state.enabled,
        ...(config.enabled ?? {})
      },
      volume: {
        ...state.volume,
        ...(config.volume ?? {})
      }
    }))
}));

