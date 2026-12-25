import { useEffect, useRef } from "react";
import { Link } from "../lib/router";
import { PROJECTS } from "../lib/data";
import { Split } from "./ui";
import { reducedMotion } from "../lib/lenis";

const N = PROJECTS.length;
const STEP = 360 / N;
const norm = (a: number) => ((a % 360) + 540) % 360 - 180; // → [-180, 180)

/** Projects orbiting on an arc — the ring turns as you scroll through the section */
export function ArcCarousel() {
  const section = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current!;
    const el = box.current!;
    const org = origin.current!;
    const rm = reducedMotion();
    const cards = Array.from(org.children) as HTMLElement[];
    let raf = 0;
    let angle = 0;
    let Rx = 400, Ry = 300;

    const measure = () => {
      Rx = Math.min(el.clientWidth * 0.4, 620);
      Ry = el.clientHeight * 0.78;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const render = () => {
      cards.forEach((c, i) => {
        const a = norm(i * STEP + angle); // degrees from front-center
        const rad = (a * Math.PI) / 180;
        const front = Math.max(0, Math.cos(rad));
        const x = Math.sin(rad) * Rx;
        const y = Math.cos(rad) * Ry;
        const s = 0.62 + 0.38 * front;
        const op = Math.pow(front, 1.6);
        c.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${s})`;
        c.style.opacity = String(Math.min(1, op * 1.4));
        c.style.zIndex = String(Math.round(front * 100));
        c.style.pointerEvents = op < 0.05 ? "none" : "auto";
      });
    };

    const tick = () => {
      // progress 0 → 1 as the section travels through the viewport
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const target = rm ? 0 : p * 540; // one and a half turns per scroll
      angle += (target - angle) * 0.12;
      render();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={section} className="overflow-hidden border-t border-white/10 py-[12vh]">
      <div className="flex flex-col justify-between gap-6 px-[3vw] md:flex-row md:items-end">
        <div>
          <Split text="Everything, in the round." as="h2" className="display mt-6 text-[clamp(2.8rem,7vw,8rem)]" />
        </div>
      </div>
      <div
        ref={box}
        role="region"
        aria-label="Project orbit — turns as you scroll"
        className="relative mt-[6vh] h-[72svh] select-none overflow-hidden"
      >
        <div ref={origin} className="absolute left-1/2 top-[6%]">
          {PROJECTS.map((p, i) => (
            <Link
              key={p.slug}
              to={`/work/${p.slug}`}
              label={p.name}
              data-cursor="View"
              draggable={false}
              className="group absolute left-0 top-0 block w-[clamp(150px,17vw,260px)] will-change-transform"
            >
              <div className="relative overflow-hidden">
                <img src={p.cover} alt={p.name} draggable={false} loading="lazy" className="bw aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="label absolute left-3 top-3 text-bone mix-blend-difference">{String(i + 1).padStart(2, "0")}</div>
              </div>
              <div className="label mt-3 flex items-baseline justify-between gap-3 text-bone">
                <span className="display text-[clamp(1.1rem,1.6vw,1.7rem)]">{p.name}</span>
                <span className="text-concrete">{p.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
