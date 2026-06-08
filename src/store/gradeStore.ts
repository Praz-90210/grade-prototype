import { create } from "zustand";
import { defaultSampleImageId } from "../data/image";
import { baseAdjustments } from "../lib/grade";
import { presets } from "../data/presets";
import type { GradeAdjustments, HistoryEntry, Screen } from "../types";

type GradeState = {
  screen: Screen;
  hasImage: boolean;
  selectedPresetId: string | null;
  previewPresetId: string | null;
  sampleImageId: string;
  adjustments: GradeAdjustments;
  compareEnabled: boolean;
  history: HistoryEntry[];
  setScreen: (screen: Screen) => void;
  selectMockImage: () => void;
  clearImage: () => void;
  previewPreset: (presetId: string | null) => void;
  setSampleImage: (sampleImageId: string) => void;
  applyPreset: (presetId: string) => void;
  setAdjustment: (key: keyof GradeAdjustments, value: number) => void;
  commitAdjustment: (key: keyof GradeAdjustments) => void;
  toggleCompare: () => void;
  restoreHistory: (id: string) => void;
  resetApp: () => void;
};

const now = () => Date.now();

const originalEntry = (): HistoryEntry => ({
  id: "original",
  label: "Original",
  meta: "Imported from Figma selection",
  adjustments: baseAdjustments,
  presetId: null,
  createdAt: now(),
});

const createSnapshot = (
  label: string,
  meta: string,
  adjustments: GradeAdjustments,
  presetId: string | null,
): HistoryEntry => ({
  id: `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${now()}`,
  label,
  meta,
  adjustments: { ...adjustments },
  presetId,
  createdAt: now(),
});

export const useGradeStore = create<GradeState>((set, get) => ({
  screen: "workspace",
  hasImage: false,
  selectedPresetId: null,
  previewPresetId: null,
  sampleImageId: defaultSampleImageId,
  adjustments: baseAdjustments,
  compareEnabled: false,
  history: [],
  setScreen: (screen) => set({ screen }),
  selectMockImage: () =>
    set({
      hasImage: true,
      selectedPresetId: null,
      previewPresetId: null,
      sampleImageId: defaultSampleImageId,
      adjustments: baseAdjustments,
      compareEnabled: false,
      history: [originalEntry()],
      screen: "workspace",
    }),
  clearImage: () =>
    set({
      hasImage: false,
      selectedPresetId: null,
      previewPresetId: null,
      sampleImageId: defaultSampleImageId,
      adjustments: baseAdjustments,
      compareEnabled: false,
      history: [],
      screen: "workspace",
    }),
  previewPreset: (presetId) => set({ previewPresetId: presetId }),
  setSampleImage: (sampleImageId) =>
    set({
      sampleImageId,
      compareEnabled: false,
    }),
  applyPreset: (presetId) => {
    const preset = presets.find((item) => item.id === presetId);
    if (!preset) return;

    set((state) => ({
      selectedPresetId: presetId,
      previewPresetId: null,
      adjustments: { ...preset.adjustments },
      history: [
        ...state.history,
        createSnapshot("Applied Preset", preset.name, preset.adjustments, presetId),
      ],
    }));
  },
  setAdjustment: (key, value) =>
    set((state) => ({
      adjustments: { ...state.adjustments, [key]: value },
      previewPresetId: null,
    })),
  commitAdjustment: (key) => {
    const { adjustments, history } = get();
    const last = history[history.length - 1];
    const sameAsLast =
      last &&
      Object.entries(adjustments).every(
        ([adjustmentKey, value]) => last.adjustments[adjustmentKey as keyof GradeAdjustments] === value,
      );

    if (sameAsLast) return;

    set({
      history: [
        ...history,
        createSnapshot(
          "Refined Version",
          `${key[0].toUpperCase()}${key.slice(1)} adjusted`,
          adjustments,
          get().selectedPresetId,
        ),
      ],
    });
  },
  toggleCompare: () => set((state) => ({ compareEnabled: !state.compareEnabled })),
  restoreHistory: (id) => {
    const entry = get().history.find((item) => item.id === id);
    if (!entry) return;

    set({
      adjustments: { ...entry.adjustments },
      selectedPresetId: entry.presetId,
      previewPresetId: null,
      screen: "workspace",
    });
  },
  resetApp: () =>
    set({
      screen: "workspace",
      hasImage: false,
      selectedPresetId: null,
      previewPresetId: null,
      sampleImageId: defaultSampleImageId,
      adjustments: baseAdjustments,
      compareEnabled: false,
      history: [],
    }),
}));
