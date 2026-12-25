import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { img } from "../lib/assets";
import { FadeUp, Picture, Split } from "./ui";

const TILES = [
  { src: img.tex1, cap: "Study 01 — Chrome" },
  { src: img.arch4, cap: "Study 02 — Concrete" },
  { src: img.port5, cap: "Study 03 — Shadow" },
  { src: img.studio3, cap: "Study 04 — Space" },
  { src: img.arch7, cap: "Study 05 — Skyline" },
  { src: img.tex4, cap: "Study 06 — Material" },
];
const ROTS = [-2.2, 1.6, -1.2, 2.0, -1.7, 1.3];

/** Collage where the hovered tile pulls focus and the rest step back */
export function Fragments() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(0);
  useEffect(() => {
    const update = () => {
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // focus steps through the tiles as the section scrolls past the viewport centre
      const p = Math.min(0.999, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
      setActive(Math.floor(p * TILES.length));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section ref={root} className="px-[3vw] py-[14vh]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          
          <Split text="Studies from the archive." as="h2" className="display mt-6 text-[clamp(2.8rem,7.5vw,8.5rem)]" />
        </div>
      </div>
      <div className="mt-[8vh] grid grid-cols-2 gap-[2vw] md:grid-cols-3">
        {TILES.map((t, i) => {
          const dim = active !== null && active !== i;
          return (
            <FadeUp key={t.cap} delay={i * 0.06}>
              <motion.figure
                className="relative overflow-hidden"
                animate={{
                  rotate: active === i ? 0 : ROTS[i % ROTS.length] * (dim ? 1.5 : 1),
                  scale: active === i ? 1.03 : dim ? 0.96 : 1,
                  opacity: dim ? 0.35 : 1,
                  filter: dim ? "blur(3px)" : "blur(0px)",
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Picture src={t.src} alt={t.cap} aspect="4/5" className="w-full" parallax={5} />
                
              </motion.figure>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
