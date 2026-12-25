import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { img } from "../lib/assets";
import { FadeUp, Split } from "./ui";
import { reducedMotion } from "../lib/lenis";

const IMGS = [img.tex2, img.arch5, img.port6, img.studio2, img.arch3, img.tex5, img.port1, img.studio4];
let uid = 0;

/** Move the cursor and images trail behind it, then fade away */
export function ArchiveTrail() {
  const ref = useRef<HTMLElement>(null);
  const last = useRef({ x: -999, y: -999 });
  const n = useRef(0);
  const [items, setItems] = useState<{ id: number; x: number; y: number; src: string; r: number }[]>([]);

  const spawn = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion()) return;
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const dx = x - last.current.x;
    const dy = y - last.current.y;
    if (dx * dx + dy * dy < 80 * 80) return;
    last.current = { x, y };
    const src = IMGS[n.current++ % IMGS.length];
    const item = { id: uid++, x, y, src, r: (Math.random() - 0.5) * 14 };
    setItems((a) => [...a.slice(-7), item]);
    window.setTimeout(() => setItems((a) => a.filter((t) => t.id !== item.id)), 620);
  };

  return (
    <section ref={ref} onMouseMove={spawn} data-cursor="Reveal" className="relative hidden h-[72svh] overflow-hidden border-t border-white/10 md:block">
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[3vw] text-center">
        <div className="label mb-6 text-concrete">( The private archive )</div>
        <Split text="Move to reveal." as="h2" className="display text-[clamp(3rem,9vw,10rem)]" />
        <FadeUp className="label mt-6 max-w-xs leading-relaxed text-concrete">
          Frames from campaigns, trips and late nights — 84 images, mostly unseen.
        </FadeUp>
      </div>
      <AnimatePresence>
        {items.map((t) => (
          <motion.img
            key={t.id}
            src={t.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="bw pointer-events-none absolute w-[15vw] max-w-[240px] object-cover"
            style={{ left: t.x, top: t.y, aspectRatio: "4/5" }}
            initial={{ opacity: 0, scale: 0.4, rotate: t.r * 2, x: "-50%", y: "-50%" }}
            animate={{ opacity: 1, scale: 1, rotate: t.r }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </AnimatePresence>
    </section>
  );
}
