import { useState } from "react";
import { motion } from "motion/react";
import { img } from "../lib/assets";
import { FadeUp, SectionLabel, Split } from "./ui";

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
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="px-[3vw] py-[14vh]" onMouseLeave={() => setActive(null)}>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel n="06">Fragments</SectionLabel>
          <Split text="Studies from the archive." as="h2" className="display mt-6 text-[clamp(2.8rem,7.5vw,8.5rem)]" />
        </div>
        <FadeUp className="label max-w-[16rem] text-concrete">
          Hover to focus one — the rest step back. Material experiments, light tests and happy accidents.
        </FadeUp>
      </div>
      <div className="mt-[8vh] grid grid-cols-2 gap-[2vw] md:grid-cols-3">
        {TILES.map((t, i) => {
          const dim = active !== null && active !== i;
          return (
            <FadeUp key={t.cap} delay={i * 0.06}>
              <motion.figure
                onMouseEnter={() => setActive(i)}
                data-cursor="Look"
                className="relative overflow-hidden"
                animate={{
                  rotate: active === i ? 0 : ROTS[i % ROTS.length] * (dim ? 1.5 : 1),
                  scale: active === i ? 1.03 : dim ? 0.96 : 1,
                  opacity: dim ? 0.35 : 1,
                  filter: dim ? "blur(3px)" : "blur(0px)",
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <img src={t.src} alt={t.cap} loading="lazy" draggable={false} className="bw aspect-[4/5] w-full object-cover" />
                <figcaption className="label absolute bottom-3 left-3 text-bone mix-blend-difference">{t.cap}</figcaption>
              </motion.figure>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
