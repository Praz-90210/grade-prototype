import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useGradeStore } from "../store/gradeStore";

export function SettingsPanel() {
  const resetApp = useGradeStore((state) => state.resetApp);

  return (
    <motion.div
      key="settings"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="h-full px-4 py-3"
    >
      <div className="mb-3">
        <h2 className="text-[14px] font-semibold text-grade-mist">Settings</h2>
        <p className="mt-1 text-[12px] text-grade-dim">Only the essentials for v1.</p>
      </div>
      <div className="space-y-2">
        <SettingRow label="Theme" value="Dark Only" />
        <SettingRow label="Preview Quality" value="Balanced" />
        <SettingRow label="Version" value="1.0 Prototype" />
      </div>
      <button
        type="button"
        onClick={resetApp}
        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.05] text-[12px] font-semibold text-grade-mist transition duration-200 ease-expo hover:bg-white/[0.075] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/70"
      >
        <RotateCcw size={15} />
        Reset Application
      </button>
    </motion.div>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-12 items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.05] px-3">
      <span className="text-[12px] text-grade-dim">{label}</span>
      <span className="text-[12px] font-medium text-grade-mist">{value}</span>
    </div>
  );
}
