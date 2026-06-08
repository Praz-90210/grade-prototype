import { BadgeCheck } from "lucide-react";
import { useGradeStore } from "../store/gradeStore";

export function Header() {
  const hasImage = useGradeStore((state) => state.hasImage);

  return (
    <header className="flex items-center justify-between border-b border-white/[0.045] px-4 py-2">
      <div>
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-lg bg-white/[0.055] text-grade-mist/75">
            <BadgeCheck size={13} />
          </span>
          <h1 className="text-[15px] font-semibold tracking-normal text-grade-mist">Grade</h1>
        </div>
        <p className="text-[10.5px] text-grade-dim">Professional image looks inside Figma</p>
      </div>
      <div className="rounded-full border border-white/[0.055] bg-white/[0.028] px-2.5 py-0.5 text-[10.5px] text-grade-dim">
        {hasImage ? "Image selected" : "No selection"}
      </div>
    </header>
  );
}
