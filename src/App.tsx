import { AnimatePresence, motion } from "framer-motion";
import { Clock3, ImagePlus, Settings, SlidersHorizontal } from "lucide-react";
import { EmptyState } from "./components/EmptyState";
import { DeveloperMode } from "./components/DeveloperMode";
import { Header } from "./components/Header";
import { HistoryPanel } from "./components/HistoryPanel";
import { ImageStage } from "./components/ImageStage";
import { RefineControls } from "./components/RefineControls";
import { SegmentedNavigation } from "./components/SegmentedNavigation";
import { SettingsPanel } from "./components/SettingsPanel";
import { StatusFooter } from "./components/StatusFooter";
import { SuggestedLooks } from "./components/SuggestedLooks";
import { useGradeStore } from "./store/gradeStore";

export function App() {
  const screen = useGradeStore((state) => state.screen);
  const hasImage = useGradeStore((state) => state.hasImage);
  const selectMockImage = useGradeStore((state) => state.selectMockImage);

  return (
    <main className="min-h-screen overflow-hidden bg-grade-ink text-grade-mist">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_12%,oklch(88%_0.008_250_/_0.12),transparent_30%),radial-gradient(circle_at_82%_72%,oklch(78%_0.08_58_/_0.11),transparent_34%)]" />
      <div className="grain fixed inset-0 opacity-[0.18]" />
      <div className="relative grid min-h-screen place-items-center px-4 py-0 sm:px-8">
        <motion.section
          initial={{ opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="glass-shell flex h-[min(720px,100vh)] w-full max-w-[420px] flex-col overflow-hidden rounded-[24px] border border-white/[0.08] shadow-glass"
        >
          <Header />
          <SegmentedNavigation
            items={[
              { id: "workspace", label: "Workspace", icon: SlidersHorizontal },
              { id: "history", label: "History", icon: Clock3 },
              { id: "settings", label: "Settings", icon: Settings },
            ]}
          />

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              {screen === "workspace" && (
                <motion.div
                  key="workspace"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="scrollbar-none flex h-full flex-col overflow-y-auto px-3.5 pb-2.5 pt-2.5"
                >
                  {!hasImage ? (
                    <EmptyState
                      icon={ImagePlus}
                      title="Select an image in Figma to begin grading."
                      actionLabel="Refresh"
                      onAction={selectMockImage}
                    />
                  ) : (
                    <>
                      <ImageStage />
                      <SuggestedLooks />
                      <DeveloperMode />
                      <RefineControls />
                    </>
                  )}
                </motion.div>
              )}

              {screen === "history" && <HistoryPanel key="history" />}
              {screen === "settings" && <SettingsPanel key="settings" />}
            </AnimatePresence>
          </div>

          <StatusFooter />
        </motion.section>
      </div>
    </main>
  );
}
