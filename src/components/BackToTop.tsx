import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { getLenis } from "../lib/lenis";

/** Floating back-to-top with a circular scroll-progress ring */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const go = () => {
    const l = getLenis();
    if (l) l.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key="btt"
          onClick={go}
          aria-label="Back to top"
          data-cursor="Top"
          className="fixed bottom-6 right-[3vw] z-[85] grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-obsidian/70 text-bone backdrop-blur"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
            <motion.circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" pathLength={1} style={{ pathLength: prog }} />
          </svg>
          <span aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
