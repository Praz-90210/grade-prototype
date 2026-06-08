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
  const brightness = 1 + adjustments.exposure / 58;
  const contrast = 1 + adjustments.contrast / 38;
  const saturate = 1 + (adjustments.saturation + adjustments.vibrance) / 30;
  const sepia = Math.max(0, adjustments.temperature) / 62;
  const hue = adjustments.temperature / 3.2;

  return [
    `brightness(${clamp(brightness, 0.32, 2.25)})`,
    `contrast(${clamp(contrast, 0.28, 2.9)})`,
    `saturate(${clamp(saturate, 0.08, 3.05)})`,
    `sepia(${clamp(sepia, 0, 0.46)})`,
    `hue-rotate(${clamp(hue, -22, 22)}deg)`,
  ].join(" ");
}

export function temperatureOverlay(adjustments: GradeAdjustments) {
  const warm = adjustments.temperature > 0;
  const amount = Math.abs(adjustments.temperature) / 100;
  const color = warm ? "255, 184, 88" : "90, 180, 255";

  return `linear-gradient(135deg, rgba(${color}, ${amount * 0.82}), transparent 58%)`;
}

export function adjustmentScore(adjustments: GradeAdjustments) {
  return Object.values(adjustments).reduce((total, value) => total + Math.abs(value), 0);
}
