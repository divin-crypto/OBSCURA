import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Project } from "../lib/data";
import { SectionLabel } from "./ui";

function Card({ src, cap, i, n, progress }: { src: string; cap: string; i: number; n: number; progress: MotionValue<number> }) {
  const dir = i % 2 === 0 ? -1 : 1;
  const start = i / n;
  const end = (i + 1) / n;
  const x = useTransform(progress, [start, end], ["0%", `${dir * 70}vw`]);
  const y = useTransform(progress, [start, end], ["0%", "-8%"]);
  const rot = useTransform(progress, [start, end], [(i % 3) - 1, dir * 16]);
  const op = useTransform(progress, [start, end - 0.02], [1, 0]);
  return (
    <motion.figure
      style={{ x, y, rotate: rot, opacity: op, zIndex: n - i }}
      className="absolute left-1/2 top-1/2 w-[min(70vw,24rem)] -translate-x-1/2 -translate-y-1/2 bg-bone p-3 shadow-2xl"
    >
      <img src={src} alt={cap} loading="lazy" draggable={false} className="bw aspect-[4/5] w-full object-cover" />
      <figcaption className="label flex items-baseline justify-between pt-2 text-obsidian">
        <span>{cap}</span>
        <span className="opacity-50">0{i + 1}</span>
      </figcaption>
    </motion.figure>
  );
}

/** The project gallery as a deck of prints that shuffles away on scroll */
export function PhotoStack({ p }: { p: Project }) {
  const images = [p.hero, ...p.gallery];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} className="relative" style={{ height: `${images.length * 65}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute left-[3vw] top-[10vh] z-10">
          <SectionLabel n="—">Gallery in motion</SectionLabel>
        </div>
        <div className="label absolute bottom-[6vh] right-[3vw] z-10 text-concrete">Scroll to shuffle — {p.name}</div>
        <div className="absolute inset-0">
          {images.map((src, i) => (
            <Card key={src + i} src={src} cap={`${p.name} — print`} i={i} n={images.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
