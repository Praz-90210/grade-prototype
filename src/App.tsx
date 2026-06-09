import { motion } from "framer-motion";
import {
  Box,
  Crop,
  History,
  Image as ImageIcon,
  Layers3,
  Maximize2,
  MoreVertical,
  PanelLeftClose,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Star,
  Undo2,
  X,
  ZoomIn,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { adjustmentFilter, temperatureOverlay } from "./lib/grade";
import { useGradeStore } from "./store/gradeStore";
import type { GradeAdjustments } from "./types";

const heroImage =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=88";

const navItems = [
  { label: "Edit", icon: SlidersHorizontal, active: true },
  { label: "Presets", icon: Star },
  { label: "LUTs", icon: Box },
  { label: "Crop", icon: Crop },
  { label: "Mask", icon: Layers3 },
  { label: "History", icon: History },
];

const defaultEdit: GradeAdjustments = {
  exposure: 35,
  contrast: 12,
  saturation: 16,
  temperature: 8,
  vibrance: 22,
};

type SliderKey = keyof GradeAdjustments | "highlights" | "shadows" | "whites" | "blacks" | "tint" | "texture" | "clarity" | "dehaze";

type SliderRow = {
  key: SliderKey;
  label: string;
  value: number;
  accent?: string;
};

export function App() {
  const setAdjustment = useGradeStore((state) => state.setAdjustment);

  useEffect(() => {
    (Object.entries(defaultEdit) as Array<[keyof GradeAdjustments, number]>).forEach(([key, value]) => {
      setAdjustment(key, value);
    });
  }, [setAdjustment]);

  return (
    <main className="min-h-screen overflow-hidden bg-grade-ink text-grade-mist">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_0%,oklch(72%_0.13_305_/_0.13),transparent_26%),radial-gradient(circle_at_82%_14%,oklch(60%_0.08_210_/_0.08),transparent_24%)]" />
      <div className="grain fixed inset-0 opacity-[0.12]" />
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative grid bg-grade-ink/78"
        style={{
          height: "100vh",
          minHeight: 720,
          minWidth: 1180,
          gridTemplateRows: "72px minmax(0, 1fr)",
        }}
      >
        <TopBar />
        <div
          className="grid min-h-0 border-t border-white/[0.08]"
          style={{ gridTemplateColumns: "158px minmax(560px, 1fr) 396px" }}
        >
          <LeftRail />
          <main
            className="grid min-h-0 overflow-hidden border-x border-white/[0.08]"
            style={{ gridTemplateRows: "minmax(0, 1fr) 150px" }}
          >
            <EditorCanvas />
            <BottomBar />
          </main>
          <RightPanel />
        </div>
      </motion.section>
    </main>
  );
}

function TopBar() {
  return (
    <header className="flex items-center justify-between px-7">
      <div className="flex items-center gap-3">
        <div className="size-9 rounded-full bg-[conic-gradient(from_220deg,oklch(70%_0.2_304),oklch(64%_0.17_25),oklch(67%_0.15_242),oklch(70%_0.2_304))]" />
        <h1 className="text-[24px] font-semibold tracking-normal text-grade-mist">Grade</h1>
        <span className="rounded-md border border-purple-400/45 bg-purple-500/10 px-2 py-1 text-[13px] font-semibold text-purple-300">
          PRO
        </span>
      </div>
      <div className="flex items-center gap-2 text-grade-mist">
        <IconButton label="Undo" icon={Undo2} />
        <IconButton label="Redo" icon={Redo2} muted />
        <Divider />
        <IconButton label="Compare" icon={PanelLeftClose} />
        <IconButton label="More" icon={MoreVertical} />
        <Divider />
        <IconButton label="Close" icon={X} />
      </div>
    </header>
  );
}

function LeftRail() {
  return (
    <aside className="flex min-h-0 flex-col justify-between px-4 py-7">
      <nav className="space-y-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className={`flex h-[60px] w-full items-center gap-4 rounded-md px-4 text-[16px] font-semibold transition duration-200 ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 ${
                item.active
                  ? "border border-purple-400/18 bg-purple-500/16 text-purple-300"
                  : "text-grade-mist hover:bg-white/[0.045]"
              }`}
            >
              <Icon size={24} strokeWidth={1.8} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <section className="rounded-lg border border-white/[0.1] bg-white/[0.035] p-3">
        <div className="mb-4 grid size-10 place-items-center rounded-md bg-purple-500/14 text-purple-300">
          <Sparkles size={24} />
        </div>
        <h2 className="text-[16px] font-semibold text-grade-mist">Unlock All Features</h2>
        <p className="mt-3 text-[12px] leading-5 text-grade-dim">Upgrade to Pro to access Curves, HSL, LUTs and more.</p>
        <button
          type="button"
          className="mt-5 h-10 w-full rounded-md bg-purple-500 text-[14px] font-semibold text-white transition duration-200 ease-expo hover:bg-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        >
          Upgrade
        </button>
      </section>
    </aside>
  );
}

function EditorCanvas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [divider, setDivider] = useState(50);
  const adjustments = useGradeStore((state) => state.adjustments);
  const filter = useMemo(() => adjustmentFilter(adjustments), [adjustments]);
  const overlay = useMemo(() => temperatureOverlay(adjustments), [adjustments]);

  function updateDivider(event: PointerEvent<HTMLElement>) {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const next = ((event.clientX - rect.left) / rect.width) * 100;
    setDivider(Math.min(92, Math.max(8, next)));
  }

  return (
    <section className="min-h-0 overflow-hidden px-5 py-5">
      <div
        ref={stageRef}
        className="relative mx-auto h-full min-h-0 overflow-hidden rounded-md bg-white/[0.035] shadow-glass"
        onPointerMove={(event) => {
          if (event.buttons === 1) updateDivider(event);
        }}
      >
        <img src={heroImage} alt="Mountain Hero edit preview" className="absolute inset-0 h-full w-full object-cover" style={{ filter }} />
        <div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: overlay }} />
        <img
          src={heroImage}
          alt="Mountain Hero before preview"
          className="absolute inset-0 h-full w-full object-cover grayscale-[0.25] brightness-[0.78] saturate-[0.7]"
          style={{ clipPath: `inset(0 ${100 - divider}% 0 0)` }}
        />
        <div className="absolute inset-y-0 w-px bg-white/85 shadow-[0_0_18px_oklch(100%_0_0_/_0.65)]" style={{ left: `${divider}%` }} />
        <button
          type="button"
          aria-label="Drag before and after divider"
          title="Drag before and after divider"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            updateDivider(event);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 1) updateDivider(event);
          }}
          className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-grade-mist text-grade-ink shadow-[0_12px_28px_oklch(8%_0.02_260_/_0.42)]"
          style={{ left: `${divider}%` }}
        >
          <span className="text-[22px] font-semibold leading-none">‹›</span>
        </button>
        <StageLabel position="left">Before</StageLabel>
        <StageLabel position="right">After</StageLabel>
        <div className="absolute bottom-5 left-5 flex h-12 items-center gap-3 rounded-md bg-grade-ink/70 px-4 text-grade-mist backdrop-blur-xl">
          <IconButton label="Pan" icon={ImageIcon} compact />
          <IconButton label="Fit" icon={Maximize2} compact />
          <span className="text-[16px] font-semibold">100%</span>
          <ZoomIn size={18} />
        </div>
        <div className="absolute bottom-5 right-5 flex h-12 items-center gap-3 rounded-md bg-grade-ink/70 px-4 text-grade-mist backdrop-blur-xl">
          <PanelLeftClose size={22} />
          <Maximize2 size={22} />
        </div>
      </div>
    </section>
  );
}

function RightPanel() {
  const adjustments = useGradeStore((state) => state.adjustments);
  const setAdjustment = useGradeStore((state) => state.setAdjustment);

  const basicRows: SliderRow[] = [
    { key: "exposure", label: "Exposure", value: adjustments.exposure },
    { key: "contrast", label: "Contrast", value: adjustments.contrast },
    { key: "highlights", label: "Highlights", value: -28 },
    { key: "shadows", label: "Shadows", value: 32 },
    { key: "whites", label: "Whites", value: 14 },
    { key: "blacks", label: "Blacks", value: -18 },
  ];
  const colorRows: SliderRow[] = [
    { key: "temperature", label: "Temperature", value: adjustments.temperature, accent: "temperature" },
    { key: "tint", label: "Tint", value: -4, accent: "tint" },
    { key: "saturation", label: "Saturation", value: adjustments.saturation, accent: "saturation" },
    { key: "vibrance", label: "Vibrance", value: adjustments.vibrance, accent: "temperature" },
  ];
  const presenceRows: SliderRow[] = [
    { key: "texture", label: "Texture", value: 10 },
    { key: "clarity", label: "Clarity", value: 12 },
    { key: "dehaze", label: "Dehaze", value: 5 },
  ];

  function handleSlider(row: SliderRow, value: number) {
    if (["exposure", "contrast", "saturation", "temperature", "vibrance"].includes(row.key)) {
      setAdjustment(row.key as keyof GradeAdjustments, value);
    }
  }

  return (
    <aside className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] px-9 py-6">
      <div className="mb-6 grid grid-cols-3 border-b border-white/[0.08]">
        {["Adjust", "Effects", "Detail"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`h-10 text-[15px] font-semibold transition duration-200 ease-expo ${
              tab === "Adjust"
                ? "border-b-2 border-purple-400 text-purple-300"
                : "text-grade-mist hover:text-purple-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="min-h-0 overflow-y-auto pr-1">
        <PanelSection title="Basic" rows={basicRows} onChange={handleSlider} />
        <PanelSection title="Color" rows={colorRows} onChange={handleSlider} />
        <CollapsedSection title="Tone Curve" />
        <CollapsedSection title="HSL" />
        <CollapsedSection title="Color Wheels" />
        <CollapsedSection title="Split Toning" />
        <PanelSection title="Presence" rows={presenceRows} onChange={handleSlider} />
      </div>
      <button
        type="button"
        className="mt-5 h-12 w-full rounded-md bg-purple-500 text-[16px] font-semibold text-white shadow-[0_-18px_38px_oklch(13.5%_0.018_260_/_0.92)] transition duration-200 ease-expo hover:bg-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
      >
        Apply to Image
      </button>
    </aside>
  );
}

function BottomBar() {
  const resetApp = useGradeStore((state) => state.resetApp);

  return (
    <footer className="border-t border-white/[0.08] px-4 py-4">
      <div className="grid h-full grid-cols-[1.2fr_1fr_auto] items-center rounded-md border border-white/[0.06] bg-white/[0.035] px-5">
        <div className="flex items-center gap-4 border-r border-white/[0.08]">
          <div className="grid size-16 place-items-center rounded-md bg-white/[0.045] text-grade-mist">
            <ImageIcon size={30} />
          </div>
          <div>
            <p className="text-[13px] text-grade-dim">Selected Image</p>
            <h2 className="mt-1 text-[17px] font-semibold text-grade-mist">Mountain Hero.jpg</h2>
            <p className="mt-1 text-[13px] text-grade-dim">1920 x 1280 <span className="mx-2">•</span> 2.4 MB <span className="mx-2">•</span> JPG</p>
          </div>
        </div>
        <div className="flex items-center gap-4 pl-9">
          <div>
            <p className="text-[13px] text-grade-dim">Current Look</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="size-4 rounded-full bg-[conic-gradient(from_220deg,oklch(70%_0.2_304),oklch(74%_0.16_55),oklch(65%_0.15_230))]" />
              <span className="text-[18px] font-semibold text-grade-mist">Mountain Hero</span>
              <button className="rounded-md border border-purple-400/45 px-3 py-1 text-[13px] font-semibold text-purple-300" type="button">
                Edit
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={resetApp}
          className="flex h-12 items-center gap-3 rounded-md bg-white/[0.07] px-5 text-[15px] font-semibold text-grade-mist transition duration-200 ease-expo hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
        >
          <RotateCcw size={20} />
          Reset All
        </button>
      </div>
    </footer>
  );
}

function PanelSection({
  title,
  rows,
  onChange,
}: {
  title: string;
  rows: SliderRow[];
  onChange: (row: SliderRow, value: number) => void;
}) {
  return (
    <section className="border-b border-white/[0.08] pb-5">
      <h2 className="mb-4 flex items-center justify-between text-[16px] font-semibold text-grade-mist">
        {title}
        <span className="text-grade-dim">⌃</span>
      </h2>
      <div className="space-y-4">
        {rows.map((row) => (
          <AdjustmentSlider key={row.key} row={row} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}

function AdjustmentSlider({ row, onChange }: { row: SliderRow; onChange: (row: SliderRow, value: number) => void }) {
  const percentage = ((row.value + 100) / 200) * 100;
  const background =
    row.accent === "temperature"
      ? "linear-gradient(90deg, oklch(75% 0.11 220), oklch(82% 0.16 80), oklch(72% 0.16 42))"
      : row.accent === "tint"
        ? "linear-gradient(90deg, oklch(72% 0.14 142), oklch(75% 0.15 330))"
        : row.accent === "saturation"
          ? "linear-gradient(90deg, oklch(62% 0.12 306), oklch(76% 0.15 175), oklch(74% 0.15 45))"
          : `linear-gradient(90deg, oklch(70% 0.18 284) ${percentage}%, oklch(100% 0 0 / 0.13) 0)`;

  return (
    <label className="grid gap-2">
      <span className="flex items-center justify-between">
        <span className="text-[15px] font-semibold text-grade-mist">{row.label}</span>
        <span className="grid h-7 min-w-12 place-items-center rounded-md border border-white/[0.1] bg-white/[0.025] px-2 text-[13px] tabular-nums text-grade-mist">
          {displayValue(row)}
        </span>
      </span>
      <input
        type="range"
        min={-100}
        max={100}
        value={row.value}
        onChange={(event) => onChange(row, Number(event.target.value))}
        className="grade-slider"
        style={{ background }}
      />
    </label>
  );
}

function CollapsedSection({ title }: { title: string }) {
  return (
    <button
      type="button"
      className="flex h-10 w-full items-center justify-between border-b border-white/[0.08] text-[15px] font-semibold text-grade-mist transition duration-200 ease-expo hover:text-purple-200"
    >
      {title}
      <span className="text-grade-dim">⌄</span>
    </button>
  );
}

function StageLabel({ children, position }: { children: string; position: "left" | "right" }) {
  return (
    <span
      className={`absolute top-5 rounded-md bg-grade-ink/78 px-4 py-2 text-[14px] font-semibold text-grade-mist backdrop-blur-xl ${
        position === "left" ? "left-5" : "right-5"
      }`}
    >
      {children}
    </span>
  );
}

function IconButton({
  label,
  icon: Icon,
  muted = false,
  compact = false,
}: {
  label: string;
  icon: typeof Undo2;
  muted?: boolean;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid place-items-center rounded-md transition duration-200 ease-expo hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 ${
        compact ? "size-8" : "size-11"
      } ${muted ? "text-grade-dim" : "text-grade-mist"}`}
    >
      <Icon size={compact ? 18 : 22} />
    </button>
  );
}

function Divider() {
  return <span className="mx-2 h-10 w-px bg-white/[0.08]" />;
}

function displayValue(row: SliderRow) {
  if (row.key === "exposure") return (row.value / 100).toFixed(2);
  return row.value > 0 ? `${row.value}` : `${row.value}`;
}
