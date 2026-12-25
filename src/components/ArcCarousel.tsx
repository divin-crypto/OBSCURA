import { useEffect, useRef } from "react";
import { Link } from "../lib/router";
import { PROJECTS } from "../lib/data";
import { FadeUp, SectionLabel, Split } from "./ui";
import { reducedMotion } from "../lib/lenis";

const N = PROJECTS.length;
const STEP = 360 / N;
const norm = (a: number) => ((a % 360) + 540) % 360 - 180; // → [-180, 180)

/** Projects orbiting on an arc — drag, wheel or arrow keys to spin */
export function ArcCarousel() {
  const box = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const org = origin.current!;
    const rm = reducedMotion();
    const cards = Array.from(org.children) as HTMLElement[];
    let raf = 0;
    let angle = 0, target = 0, vel = 0;
    let Rx = 400, Ry = 300;
    let hovered = false, down = false;
    let startX = 0, startTarget = 0, lastX = 0, moved = 0;

    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      Rx = Math.min(w * 0.4, 620);
      Ry = h * 0.78;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const render = () => {
      cards.forEach((c, i) => {
        const a = norm(i * STEP + angle); // degrees from front-center
        const rad = (a * Math.PI) / 180;
        const front = Math.max(0, Math.cos(rad)); // 1 at front, 0 at sides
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
      if (!down) {
        if (!rm && !hovered) target -= 0.045; // idle rotation
        target += vel;
        vel *= 0.93;
        if (Math.abs(vel) < 0.08) {
          const snap = Math.round(target / STEP) * STEP;
          target += (snap - target) * 0.04; // settle on a project
        }
      }
      angle += (target - angle) * (rm ? 1 : 0.11);
      render();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      down = true; moved = 0;
      startX = e.clientX; startTarget = target; lastX = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(e.clientX - lastX));
      target = startTarget + dx * 0.28;
      vel = (e.clientX - lastX) * 0.22;
      lastX = e.clientX;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      try { el.releasePointerCapture(e.pointerId); } catch { /* noop */ }
    };
    const onWheel = (e: WheelEvent) => {
      // only intercept horizontal gestures — vertical page scroll must work as before
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        target -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.12;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") target += STEP;
      if (e.key === "ArrowRight") target -= STEP;
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); } // suppress click after drag
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerenter", () => { hovered = true; });
    el.addEventListener("pointerleave", () => { hovered = false; });
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("keydown", onKey);
    el.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <section className="overflow-hidden border-t border-white/10 py-[12vh]">
      <div className="flex flex-col justify-between gap-6 px-[3vw] md:flex-row md:items-end">
        <div>
          <SectionLabel n="02">The orbit</SectionLabel>
          <Split text="Everything, in the round." as="h2" className="display mt-6 text-[clamp(2.8rem,7vw,8rem)]" />
        </div>
        <FadeUp className="label max-w-[15rem] text-concrete">Drag the wheel ↔ or use ← → keys. Seven projects, one orbit.</FadeUp>
      </div>
      <div
        ref={box}
        tabIndex={0}
        role="region"
        aria-label="Project orbit — drag or use arrow keys to rotate"
        data-cursor="Drag"
        className="relative mt-[6vh] h-[72svh] cursor-grab select-none overflow-hidden outline-none active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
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
