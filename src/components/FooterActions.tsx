import type { LucideIcon } from "lucide-react";

type Action = {
  label: string;
  icon: LucideIcon;
  disabled?: boolean;
  onClick: () => void;
};

export function FooterActions({ primary, secondary }: { primary: Action; secondary: Action }) {
  const PrimaryIcon = primary.icon;
  const SecondaryIcon = secondary.icon;

  return (
    <footer className="flex items-center gap-2 border-t border-white/[0.06] p-3">
      <button
        type="button"
        onClick={secondary.onClick}
        disabled={secondary.disabled}
        className="grid size-10 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.05] text-grade-dim transition duration-200 ease-expo hover:text-grade-mist disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/70"
        aria-label={secondary.label}
        title={secondary.label}
      >
        <SecondaryIcon size={16} />
      </button>
      <button
        type="button"
        onClick={primary.onClick}
        className="flex h-10 flex-1 items-center justify-center gap-2 rounded-2xl bg-grade-accent text-[12px] font-semibold text-grade-ink transition duration-200 ease-expo hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grade-accent/80"
      >
        <PrimaryIcon size={15} />
        {primary.label}
      </button>
    </footer>
  );
}
