import { AnimatePresence, motion } from "framer-motion";
import { Eye } from "lucide-react";
import { useMemo, useRef, useState, type PointerEvent } from "react";
import { getSampleImage } from "../data/image";
import { presets } from "../data/presets";
import { adjustmentFilter, temperatureOverlay } from "../lib/grade";
import { useGradeStore } from "../store/gradeStore";

export function ImageStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [divider, setDivider] = useState(50);
  const adjustments = useGradeStore((state) => state.adjustments);
  const previewPresetId = useGradeStore((state) => state.previewPresetId);
  const compareEnabled = useGradeStore((state) => state.compareEnabled);
  const toggleCompare = useGradeStore((state) => state.toggleCompare);
  const selectedPresetId = useGradeStore((state) => state.selectedPresetId);
  const sampleImageId = useGradeStore((state) => state.sampleImageId);
  const sampleImage = getSampleImage(sampleImageId);
  const activeAdjustments = useMemo(() => {
    const preset = presets.find((item) => item.id === previewPresetId);
    return preset ? preset.adjustments : adjustments;
  }, [adjustments, previewPresetId]);
  const filter = useMemo(() => adjustmentFilter(activeAdjustments), [activeAdjustments]);
  const overlay = useMemo(() => temperatureOverlay(activeAdjustments), [activeAdjustments]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!compareEnabled || !stageRef.current || event.buttons !== 1) return;

    const rect = stageRef.current.getBoundingClientRect();
    const next = ((event.clientX - rect.left) / rect.width) * 100;
    setDivider(Math.min(92, Math.max(8, next)));
  }

  return (
    <section
      ref={stageRef}
      onPointerMove={handlePointerMove}
      className="relative h-[310px] shrink-0 overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.03] shadow-glass"
    >
      <div className="absolute inset-0 bg-[linear-gradient(145deg,oklch(100%_0_0_/_0.10),transparent_42%)]" />
      <motion.img
        src={sampleImage.url}
        alt={`${sampleImage.name} sample`}
        className="absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)] rounded-[18px] object-cover"
        style={{ filter }}
        animate={{ opacity: previewPresetId || selectedPresetId ? [0.82, 1] : 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="pointer-events-none absolute inset-2.5 rounded-[18px] mix-blend-soft-light"
        style={{ background: overlay }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
      />

      <button
        type="button"
        onClick={toggleCompare}
        className={`absolute bottom-5 right-5 z-20 flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium backdrop-blur-2xl transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 ${
          compareEnabled
            ? "border-white/35 bg-white/18 text-grade-mist shadow-[0_0_22px_oklch(100%_0_0_/_0.16)]"
            : "border-white/16 bg-grade-ink/38 text-grade-mist/78 hover:border-white/28 hover:bg-grade-ink/50 hover:text-grade-mist"
        }`}
      >
        <Eye size={13} />
        Compare
      </button>

      <AnimatePresence>
        {compareEnabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-2.5 overflow-hidden rounded-[18px]"
          >
            <img
              src={sampleImage.url}
              alt="Original comparison"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - divider}% 0 0)` }}
            />
            <div
              className="absolute inset-y-0 w-px bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.65)]"
              style={{ left: `${divider}%` }}
            />
            <button
              type="button"
              aria-label="Drag compare divider"
              title="Drag compare divider"
              onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
              onPointerMove={(event) => {
                if (!stageRef.current) return;
                const rect = stageRef.current.getBoundingClientRect();
                const next = ((event.clientX - rect.left) / rect.width) * 100;
                setDivider(Math.min(92, Math.max(8, next)));
              }}
              className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-grade-ink/70 backdrop-blur-xl"
              style={{ left: `${divider}%` }}
            >
              <span className="h-3 w-px bg-white/70" />
            </button>
            <span className="absolute left-3 top-3 rounded-full bg-grade-ink/70 px-2 py-1 text-[11px] text-grade-mist backdrop-blur-xl">
              Original
            </span>
            <span className="absolute right-3 top-3 rounded-full bg-grade-ink/70 px-2 py-1 text-[11px] text-grade-mist backdrop-blur-xl">
              Edited
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
