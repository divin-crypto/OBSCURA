import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { img } from "../lib/assets";
import { FadeUp, Split } from "./ui";
import { reducedMotion } from "../lib/lenis";

/** Layered photo composition that shifts depth with the cursor */
export function DepthStack() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const hx = useSpring(mx, { stiffness: 110, damping: 18, mass: 0.6 });
  const hy = useSpring(my, { stiffness: 110, damping: 18, mass: 0.6 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion()) return;
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const layer = (depth: number, rotate = 0) => ({
    x: useTransform(hx, [-0.5, 0.5], [-depth, depth]),
    y: useTransform(hy, [-0.5, 0.5], [-depth * 0.7, depth * 0.7]),
    rotate: useTransform(hx, [-0.5, 0.5], [rotate - depth * 0.06, rotate + depth * 0.06]),
  });

  const l1 = layer(14);
  const l2 = layer(30, 2);
  const l3 = layer(52, -3);
  const l4 = layer(70);

  return (
    <section className="overflow-hidden px-[3vw] py-[12vh]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <FadeUp className="label text-concrete">( Studio life )</FadeUp>
          <Split text="Layers of the everyday." as="h2" className="display mt-6 text-[clamp(2.6rem,6.5vw,7.5rem)]" />
        </div>
        <FadeUp className="label max-w-[14rem] text-concrete">Move your cursor — the studio shifts in depth.</FadeUp>
      </div>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-cursor="Depth"
        className="relative mx-auto mt-[8vh] aspect-[16/10] w-full max-w-4xl"
        style={{ perspective: 900 }}
      >
        <motion.div style={l1} className="absolute inset-0 overflow-hidden">
          <img src={img.studio2} alt="The studio — open floor" loading="lazy" draggable={false} className="bw h-full w-full object-cover" />
        </motion.div>
        <motion.div style={l2} className="absolute -right-[4%] top-[6%] hidden w-[34%] overflow-hidden border-[6px] border-bone shadow-2xl sm:block">
          <img src={img.studio1} alt="The studio — working wall" loading="lazy" draggable={false} className="bw aspect-[4/3] w-full object-cover" />
        </motion.div>
        <motion.figure style={l3} className="absolute -bottom-[6%] -left-[3%] hidden w-[30%] bg-bone p-3 shadow-2xl sm:block">
          <img src={img.studio3} alt="The studio — detail" loading="lazy" draggable={false} className="bw aspect-[4/5] w-full object-cover" />
          <figcaption className="label pt-2 text-obsidian">London — 2026</figcaption>
        </motion.figure>
        <motion.div style={l4} className="label absolute left-[6%] top-[8%] border border-bone/40 bg-obsidian/60 px-4 py-2 text-bone backdrop-blur">
          51.5265° N · 0.0786° W
        </motion.div>
      </div>
    </section>
  );
}
