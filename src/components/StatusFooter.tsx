import { presets } from "../data/presets";
import { useGradeStore } from "../store/gradeStore";

export function StatusFooter() {
  const hasImage = useGradeStore((state) => state.hasImage);
  const selectedPresetId = useGradeStore((state) => state.selectedPresetId);
  const selectedPreset = presets.find((preset) => preset.id === selectedPresetId);
  const currentLook = hasImage ? selectedPreset?.name ?? "Original" : "No image selected";

  return (
    <footer className="border-t border-white/[0.05] px-4 py-3">
      <div className="flex h-8 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] text-[12px] text-grade-dim">
        <span className="text-grade-dim">Current Look:</span>
        <span className="ml-1.5 font-medium text-grade-mist">{currentLook}</span>
      </div>
    </footer>
  );
}
