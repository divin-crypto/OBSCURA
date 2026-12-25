import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Animated 12-column layout grid, toggled with the G key or the edge button */
export default function GridOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "g") setOn((o) => !o);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <AnimatePresence>
        {on && (
          <motion.div
            key="grid"
            className="pointer-events-none fixed inset-0 z-[90] px-[3vw]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            aria-hidden="true"
          >
            <div className="flex h-full">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-full flex-1 border-l border-bone/15 bg-bone/[0.03] last:border-r"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.035, ease: [0.76, 0, 0.18, 1] }}
                  style={{ transformOrigin: "top" }}
                />
              ))}
            </div>
            <div className="label absolute bottom-4 left-1/2 -translate-x-1/2 text-bone/70">12-column grid — press G to hide</div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOn((o) => !o)}
        aria-pressed={on}
        aria-label="Toggle layout grid (keyboard shortcut G)"
        title="Toggle layout grid — G"
        className="label fixed left-[1.1vw] top-1/2 z-[85] hidden -translate-y-1/2 text-concrete transition-colors [writing-mode:vertical-rl] hover:text-bone md:block"
      >
        Grid — G
      </button>
    </>
  );
}
