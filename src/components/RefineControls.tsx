import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useGradeStore } from "../store/gradeStore";
import type { GradeAdjustments } from "../types";

const controls: Array<{ key: keyof GradeAdjustments; label: string }> = [
  { key: "exposure", label: "Exposure" },
  { key: "contrast", label: "Contrast" },
  { key: "temperature", label: "Temperature" },
  { key: "vibrance", label: "Vibrance" },
];

export function RefineControls() {
  const [expanded, setExpanded] = useState(false);
  const adjustments = useGradeStore((state) => state.adjustments);
  const setAdjustment = useGradeStore((state) => state.setAdjustment);
  const commitAdjustment = useGradeStore((state) => state.commitAdjustment);

  return (
    <section className="mt-2 rounded-[18px] border border-white/[0.065] bg-white/[0.03] backdrop-blur-2xl">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="flex h-9 w-full items-center justify-between px-3 text-left transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
      >
        <span>
          <span className="block text-[13px] font-semibold text-grade-mist">Refine</span>
          <span className="block text-[11px] text-grade-dim">Optional adjustments</span>
        </span>
        <ChevronDown
          size={16}
          className={`text-grade-dim transition duration-200 ease-expo ${
            expanded ? "rotate-180 text-grade-mist" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-1.5 border-t border-white/[0.06] px-3 py-3">
              {controls.map((control) => (
                <label key={control.key} className="grid gap-1">
                  <span className="flex items-center justify-between text-[12px]">
                    <span className="text-grade-dim">{control.label}</span>
                    <span className="tabular-nums text-grade-mist">{signed(adjustments[control.key])}</span>
                  </span>
                  <input
                    type="range"
                    min={-100}
                    max={100}
                    value={adjustments[control.key]}
                    onChange={(event) => setAdjustment(control.key, Number(event.target.value))}
                    onPointerUp={() => commitAdjustment(control.key)}
                    onKeyUp={() => commitAdjustment(control.key)}
                    className="grade-slider"
                    style={{
                      background: `linear-gradient(90deg, oklch(92% 0.006 255 / 0.82) ${((adjustments[control.key] + 100) / 200) * 100}%, oklch(100% 0 0 / 0.12) 0)`,
                    }}
                  />
                </label>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function signed(value: number) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}
