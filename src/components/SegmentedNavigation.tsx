import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import type { Screen } from "../types";
import { useGradeStore } from "../store/gradeStore";

type Item = {
  id: Screen;
  label: string;
  icon: LucideIcon;
};

export function SegmentedNavigation({ items }: { items: Item[] }) {
  const screen = useGradeStore((state) => state.screen);
  const setScreen = useGradeStore((state) => state.setScreen);

  return (
    <nav className="px-3.5 pt-2">
      <div className="grid grid-cols-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreen(item.id)}
              className="relative flex h-7 items-center justify-center gap-1.5 rounded-xl text-[11px] font-medium text-grade-dim outline-none transition-colors duration-200 ease-expo hover:text-grade-mist focus-visible:ring-2 focus-visible:ring-white/20"
            >
              {active && (
                <motion.span
                  layoutId="active-nav"
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-xl border border-white/[0.07] bg-white/[0.055]"
                />
              )}
              <Icon className="relative" size={14} />
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
