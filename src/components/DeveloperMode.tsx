import { sampleImages } from "../data/image";
import { presets } from "../data/presets";
import { useGradeStore } from "../store/gradeStore";
import type { GradeAdjustments } from "../types";

const rows: Array<{ key: keyof Pick<GradeAdjustments, "exposure" | "contrast" | "temperature" | "vibrance">; label: string }> = [
  { key: "exposure", label: "Exposure" },
  { key: "contrast", label: "Contrast" },
  { key: "temperature", label: "Temperature" },
  { key: "vibrance", label: "Vibrance" },
];

export function DeveloperMode() {
  const selectedPresetId = useGradeStore((state) => state.selectedPresetId);
  const previewPresetId = useGradeStore((state) => state.previewPresetId);
  const sampleImageId = useGradeStore((state) => state.sampleImageId);
  const adjustments = useGradeStore((state) => state.adjustments);
  const setSampleImage = useGradeStore((state) => state.setSampleImage);
  const previewPreset = presets.find((preset) => preset.id === previewPresetId);
  const selectedPreset = presets.find((preset) => preset.id === selectedPresetId);
  const activePreset = previewPreset ?? selectedPreset;
  const activeAdjustments = activePreset?.adjustments ?? adjustments;
  const activePresetLabel = activePreset ? activePreset.name : "Original";
  const hoveredPresetLabel = previewPreset?.name ?? "None";
  const imageSource = previewPreset ? "Hovered preview" : selectedPreset ? "Applied preset" : "Original image";

  return (
    <section className="mt-2 rounded-[18px] border border-white/[0.08] bg-white/[0.045] p-2 backdrop-blur-2xl">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-[0.04em] text-grade-dim">
          Preset Debug Panel
        </span>
        <span className="rounded-full border border-white/[0.1] bg-white/[0.045] px-2 py-0.5 text-[10.5px] text-grade-mist">
          {imageSource}
        </span>
      </div>
      <div className="mb-1 grid grid-cols-3 gap-1">
        {sampleImages.map((sample) => {
          const active = sampleImageId === sample.id;

          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => setSampleImage(sample.id)}
              className={`h-6 rounded-xl border px-2 text-[10.5px] font-medium transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 ${
                active
                  ? "border-white/38 bg-white/[0.085] text-grade-mist shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.12)]"
                  : "border-white/[0.07] bg-white/[0.025] text-grade-dim hover:border-white/[0.16] hover:text-grade-mist"
              }`}
            >
              {sample.name}
            </button>
          );
        })}
      </div>
      <div className="mb-1 grid grid-cols-2 gap-1">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.035] px-2 py-1">
          <span className="block text-[10.5px] text-grade-dim">Active preset</span>
          <span className="block truncate text-[12px] font-semibold text-grade-mist">{activePresetLabel}</span>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.035] px-2 py-1">
          <span className="block text-[10.5px] text-grade-dim">Hovered preset</span>
          <span className="block truncate text-[12px] font-semibold text-grade-mist">{hoveredPresetLabel}</span>
        </div>
      </div>
      <div className="mb-1 flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-1">
        <span className="text-[10.5px] text-grade-dim">Current image using</span>
        <span className="text-[12px] font-semibold text-grade-mist">{imageSource}</span>
      </div>
      <div className="grid grid-cols-2 gap-1">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex h-7 items-center justify-between rounded-xl border border-white/[0.065] bg-white/[0.028] px-2"
          >
            <span className="text-[10.5px] text-grade-dim">{row.label}</span>
            <span className="text-[12px] font-semibold tabular-nums text-grade-mist">
              {signed(activeAdjustments[row.key])}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function signed(value: number) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}
