import type { GradeAdjustments } from "../types";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const baseAdjustments: GradeAdjustments = {
  exposure: 0,
  contrast: 0,
  saturation: 0,
  temperature: 0,
  vibrance: 0,
};

export function adjustmentFilter(adjustments: GradeAdjustments) {
  const brightness = 1 + adjustments.exposure / 220;
  const contrast = 1 + adjustments.contrast / 150;
  const saturate = 1 + (adjustments.saturation + adjustments.vibrance * 0.65) / 170;
  const sepia = Math.max(0, adjustments.temperature) / 220;
  const hue = adjustments.temperature / 9;

  return [
    `brightness(${clamp(brightness, 0.58, 1.62)})`,
    `contrast(${clamp(contrast, 0.55, 1.9)})`,
    `saturate(${clamp(saturate, 0.45, 1.8)})`,
    `sepia(${clamp(sepia, 0, 0.2)})`,
    `hue-rotate(${clamp(hue, -9, 9)}deg)`,
  ].join(" ");
}

export function temperatureOverlay(adjustments: GradeAdjustments) {
  const warm = adjustments.temperature > 0;
  const amount = Math.abs(adjustments.temperature) / 100;
  const color = warm ? "255, 184, 88" : "90, 180, 255";

  return `linear-gradient(135deg, rgba(${color}, ${amount * 0.28}), transparent 58%)`;
}

export function adjustmentScore(adjustments: GradeAdjustments) {
  return Object.values(adjustments).reduce((total, value) => total + Math.abs(value), 0);
}
