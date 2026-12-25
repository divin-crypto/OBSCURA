import { useEffect, useRef, type ReactNode } from "react";
import { useInView } from "motion/react";
import { Link } from "../lib/router";
import { PROJECTS } from "../lib/data";
import { Arrow,  Picture, Split } from "./ui";
import RotatingBadge from "./RotatingBadge";
import { reducedMotion } from "../lib/lenis";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Infinite slider driven by scroll — the track travels with the page,
 * with lerp damping and seamless looping. No pointer input needed.
 */
export function DragCarousel({
  items,
  itemClassName = "w-[74vw] sm:w-[46vw] lg:w-[31vw]",
  ariaLabel = "Scroll-driven carousel",
}: { items: ReactNode[]; itemClassName?: string; ariaLabel?: string }) {
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = track.current!;
    const rm = reducedMotion();
    let raf = 0;
    let x = 0, target = 0, setW = 0, lastY = window.scrollY;

    const measure = () => { setW = t.scrollWidth / 3; };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);

    const tick = () => {
      const y = window.scrollY;
      if (!rm) target -= (y - lastY) * 0.9; // scrolling drives the slide
      lastY = y;
      x = lerp(x, target, 0.12);
      if (setW > 0) {
        while (x < -setW) { x += setW; target += setW; } // infinite loop wrap
        while (x > 0) { x -= setW; target -= setW; }
      }
      const skew = Math.max(-5, Math.min(5, (target - x) * 0.06));
      t.style.transform = `translate3d(${x}px,0,0) skewX(${rm ? 0 : skew}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={view} role="region" aria-label={ariaLabel} className="relative select-none overflow-hidden">
      <div ref={track} className="flex w-max items-stretch gap-[2vw] will-change-transform">
        {[0, 1, 2].map((copy) =>
          items.map((c, i) => (
            <div key={`${copy}-${i}`} aria-hidden={copy !== 0} className={`shrink-0 ${itemClassName}`}>
              {c}
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/** Home section — infinite drag archive of every project */
export function ArchiveCarousel() {
  const wrap = useRef<HTMLDivElement>(null);
  // Reveal images from this static wrapper — the moving track's transform
  // prevents per-image in-view detection from ever firing.
  const inView = useInView(wrap, { once: true, margin: "0px 0px -8% 0px" as never });
  return (
    <section className="relative overflow-hidden border-y border-white/10 py-[12vh]">
      <div className="mb-[7vh] flex items-end justify-between gap-6 px-[3vw]">
        <div>
          
          <Split text="Keep moving." as="h2" className="display mt-6 text-[clamp(3rem,8vw,9rem)]" />
        </div>
        <div className="hidden md:block">
          <RotatingBadge />
        </div>
      </div>
      <div ref={wrap}>
      <DragCarousel items={PROJECTS.map((p, i) => (
        <Link key={p.slug} to={`/work/${p.slug}`} label={p.name} data-cursor="View" className="group block" draggable={false}>
          <div className="relative overflow-hidden">
            <Picture src={p.cover} alt={p.name} aspect="4/5" className="w-full" parallax={4} visible={inView} imgClassName="transition-transform duration-[1.2s] group-hover:scale-105" />
            <div className="label absolute left-4 top-4 text-bone mix-blend-difference">
              {String(i + 1).padStart(2, "0")} / {p.category}
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="display text-[clamp(1.8rem,3vw,3.4rem)]">{p.name}</h3>
            <span className="label text-concrete">{p.year} <Arrow className="inline" /></span>
          </div>
        </Link>
      ))} />
      </div>

    </section>
  );
}
