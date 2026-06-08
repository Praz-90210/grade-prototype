import { Eye, MousePointer2 } from "lucide-react";
import { useGradeStore } from "../store/gradeStore";

export function QuickActions() {
  const compareEnabled = useGradeStore((state) => state.compareEnabled);
  const toggleCompare = useGradeStore((state) => state.toggleCompare);

  return (
    <div className="mt-2 flex items-center gap-2">
      <button
        type="button"
        onClick={toggleCompare}
        className={`flex h-8 flex-1 items-center justify-center gap-2 rounded-2xl border text-[12px] font-medium transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/50 ${
          compareEnabled
            ? "border-white/30 bg-white/[0.08] text-grade-mist"
            : "border-white/[0.07] bg-white/[0.035] text-grade-dim hover:text-grade-mist"
        }`}
      >
        <Eye size={15} />
        Compare
      </button>
      <div className="flex h-8 items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3 text-[11px] text-grade-dim">
        <MousePointer2 size={13} />
        Hover a look
      </div>
    </div>
  );
}
