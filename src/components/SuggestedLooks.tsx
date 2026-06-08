import { motion } from "framer-motion";
import { getSampleImage } from "../data/image";
import { presets } from "../data/presets";
import { adjustmentFilter, temperatureOverlay } from "../lib/grade";
import { useGradeStore } from "../store/gradeStore";

export function SuggestedLooks() {
  const selectedPresetId = useGradeStore((state) => state.selectedPresetId);
  const sampleImageId = useGradeStore((state) => state.sampleImageId);
  const previewPreset = useGradeStore((state) => state.previewPreset);
  const applyPreset = useGradeStore((state) => state.applyPreset);
  const sampleImage = getSampleImage(sampleImageId);

  return (
    <section className="mt-2">
      <div className="mb-1.5 flex items-center justify-between px-0.5">
        <h2 className="text-[13px] font-semibold text-grade-mist">Suggested Looks</h2>
      </div>
      <div className="-mx-3.5 flex snap-x gap-1.5 overflow-x-auto px-3.5 pb-0.5 scrollbar-none">
        {presets.map((preset) => {
          const active = selectedPresetId === preset.id;
          const filter = adjustmentFilter(preset.adjustments);
          const overlay = temperatureOverlay(preset.adjustments);

          return (
            <motion.button
              key={preset.id}
              type="button"
              whileTap={{ scale: 0.985 }}
              onMouseEnter={() => previewPreset(preset.id)}
              onMouseLeave={() => previewPreset(null)}
              onPointerEnter={() => previewPreset(preset.id)}
              onPointerLeave={() => previewPreset(null)}
              onPointerMove={() => previewPreset(preset.id)}
              onMouseMove={() => previewPreset(preset.id)}
              onFocus={() => previewPreset(preset.id)}
              onBlur={() => previewPreset(null)}
              onClick={() => applyPreset(preset.id)}
              className={`w-[104px] shrink-0 snap-start overflow-hidden rounded-2xl border text-left transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/22 ${
                active
                  ? "border-white/42 bg-white/[0.075] shadow-[0_0_22px_oklch(100%_0_0_/_0.12),inset_0_1px_0_oklch(100%_0_0_/_0.12)]"
                  : "border-white/[0.075] bg-white/[0.03] hover:border-white/[0.18] hover:bg-white/[0.05]"
              }`}
            >
              <span className="relative block h-[46px] overflow-hidden">
                <img
                  src={sampleImage.url}
                  alt=""
                  className="h-full w-full object-cover transition duration-200 ease-expo"
                  style={{ filter }}
                />
                <span
                  className="absolute inset-0 mix-blend-soft-light"
                  style={{ background: overlay }}
                />
                <span className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-grade-ink/78 to-transparent" />
              </span>
              <span className="block min-h-[34px] px-2 py-1.5 text-[11.5px] font-semibold leading-4 text-grade-mist">
                {preset.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
