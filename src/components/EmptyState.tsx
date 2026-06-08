import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  actionLabel: string;
  onAction: () => void;
};

export function EmptyState({ icon: Icon, title, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="grid h-full place-items-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-w-[280px] flex-col items-center text-center"
      >
        <div className="mb-5 grid size-16 place-items-center rounded-[24px] border border-white/[0.08] bg-white/[0.05] shadow-glow backdrop-blur-2xl">
          <Icon size={24} className="text-grade-accent" />
        </div>
        <h2 className="text-[18px] font-semibold leading-6 text-grade-mist">{title}</h2>
        <button
          type="button"
          onClick={onAction}
          className="mt-6 h-10 rounded-2xl bg-grade-accent px-5 text-[12px] font-semibold text-grade-ink transition duration-200 ease-expo hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/80"
        >
          {actionLabel}
        </button>
      </motion.div>
    </div>
  );
}
