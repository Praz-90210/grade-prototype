export type Screen = "workspace" | "history" | "settings";

export type GradeAdjustments = {
  exposure: number;
  contrast: number;
  saturation: number;
  temperature: number;
  vibrance: number;
};

export type PresetFamily = "Product" | "Editorial" | "Lifestyle" | "Film";

export type Preset = {
  id: string;
  name: string;
  family: PresetFamily;
  description: string;
  adjustments: GradeAdjustments;
  tint: string;
};

export type SampleImage = {
  id: string;
  name: string;
  url: string;
};

export type HistoryEntry = {
  id: string;
  label: string;
  meta: string;
  adjustments: GradeAdjustments;
  presetId: string | null;
  createdAt: number;
};
