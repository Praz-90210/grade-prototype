import { motion } from "framer-motion";
import { Clock3, RotateCcw } from "lucide-react";
import { adjustmentScore } from "../lib/grade";
import { useGradeStore } from "../store/gradeStore";
import { EmptyState } from "./EmptyState";

export function HistoryPanel() {
  const history = useGradeStore((state) => state.history);
  const hasImage = useGradeStore((state) => state.hasImage);
  const selectMockImage = useGradeStore((state) => state.selectMockImage);
  const restoreHistory = useGradeStore((state) => state.restoreHistory);

  if (!hasImage) {
    return (
      <motion.div
        key="history-empty"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-full px-4 py-3"
      >
        <EmptyState icon={Clock3} title="Select an image in Figma to begin grading." actionLabel="Refresh" onAction={selectMockImage} />
      </motion.div>
    );
  }

  return (
    <motion.div
      key="history"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="h-full overflow-y-auto px-4 py-3"
    >
      <div className="mb-3">
        <h2 className="text-[14px] font-semibold text-grade-mist">History</h2>
        <p className="mt-1 text-[12px] text-grade-dim">Restore any snapshot from this session.</p>
      </div>
      <div className="space-y-2">
        {[...history].reverse().map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => restoreHistory(entry.id)}
            className="group flex w-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.05] p-3 text-left transition duration-200 ease-expo hover:bg-white/[0.075] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/70"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-grade-dim group-hover:text-grade-mist">
              <RotateCcw size={15} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold text-grade-mist">{entry.label}</span>
              <span className="block truncate text-[11px] text-grade-dim">{entry.meta}</span>
            </span>
            <span className="text-[11px] tabular-nums text-grade-dim">{adjustmentScore(entry.adjustments)}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
