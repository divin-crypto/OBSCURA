import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";
import { Link } from "../lib/router";
import { PROJECTS } from "../lib/data";
import { Arrow, FadeUp, Picture, SectionLabel, Split } from "./ui";
import RotatingBadge from "./RotatingBadge";
import { reducedMotion } from "../lib/lenis";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Infinite draggable slider — lerp/damping, momentum, soft snapping,
 * gentle autoplay drift, velocity skew and horizontal trackpad support.
 */
export function DragCarousel({
  items,
  itemClassName = "w-[74vw] sm:w-[46vw] lg:w-[31vw]",
  ariaLabel = "Draggable carousel",
}: { items: ReactNode[]; itemClassName?: string; ariaLabel?: string }) {
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const v = view.current!;
    const t = track.current!;
    const rm = reducedMotion();
    let raf = 0;
    let x = 0, target = 0, vel = 0, setW = 0, step = 0;
    let hovered = false, down = false;
    let startX = 0, startTarget = 0, lastX = 0, lastT = 0, moved = 0;

    const measure = () => {
      setW = t.scrollWidth / 3;
      const first = t.children[0] as HTMLElement | undefined;
      const second = t.children[1] as HTMLElement | undefined;
      step = first && second ? second.offsetLeft - first.offsetLeft : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);

    const tick = () => {
      if (!down) {
        if (!rm && !hovered) target -= 0.35; // gentle autoplay drift
        target += vel; // momentum
        vel *= 0.94;
        if (Math.abs(vel) < 0.06 && step > 0) {
          const snap = Math.round(target / step) * step; // soft snap to nearest slide
          target = lerp(target, snap, 0.045);
        }
      }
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

    const onDown = (e: PointerEvent) => {
      down = true; moved = 0; setDragging(true);
      startX = e.clientX; startTarget = target; lastX = e.clientX; lastT = performance.now();
      v.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(e.clientX - lastX));
      target = startTarget + dx * 1.15; // drag speed
      const now = performance.now();
      vel = ((e.clientX - lastX) / Math.max(1, now - lastT)) * 16 * 0.9;
      lastX = e.clientX; lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false; setDragging(false);
      try { v.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    };
    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        target -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.9;
      }
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); } // suppress click after drag
    };

    v.addEventListener("pointerdown", onDown);
    v.addEventListener("pointermove", onMove);
    v.addEventListener("pointerup", onUp);
    v.addEventListener("pointercancel", onUp);
    v.addEventListener("pointerenter", onEnter);
    v.addEventListener("pointerleave", onLeave);
    v.addEventListener("wheel", onWheel, { passive: false });
    v.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      v.removeEventListener("pointerdown", onDown);
      v.removeEventListener("pointermove", onMove);
      v.removeEventListener("pointerup", onUp);
      v.removeEventListener("pointercancel", onUp);
      v.removeEventListener("pointerenter", onEnter);
      v.removeEventListener("pointerleave", onLeave);
      v.removeEventListener("wheel", onWheel);
      v.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div
      ref={view}
      role="region"
      aria-label={ariaLabel}
      data-cursor="Drag"
      className={`relative select-none overflow-hidden ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ touchAction: "pan-y" }}
    >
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
          <SectionLabel n="05">In motion — drag the archive</SectionLabel>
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
      <FadeUp className="label mt-[6vh] px-[3vw] text-concrete">
        Drag ↔ or swipe sideways — infinite loop, momentum and snap. Hover to pause.
      </FadeUp>
    </section>
  );
}
