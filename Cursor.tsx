import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || navigator.maxTouchPoints > 0 && window.matchMedia("(pointer: coarse)").matches) return;
    gsap.set([ring.current, dot.current], { autoAlpha: 1 });
    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    gsap.set(disc.current, { scale: 0.14 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });

    const move = (e: MouseEvent) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const labelEl = t?.closest?.("[data-cursor]") as HTMLElement | null;
      const link = t?.closest?.("a,button,input,textarea,select,label");
      const label = labelEl?.dataset.cursor;
      if (label) {
        text.current!.textContent = label;
        gsap.to(disc.current, { scale: 1, duration: 0.5, ease: "expo.out" });
        gsap.to(text.current, { opacity: 1, duration: 0.3, delay: 0.05 });
        gsap.to(dot.current, { opacity: 0, duration: 0.15 });
        ring.current!.style.mixBlendMode = "normal";
      } else if (link) {
        gsap.to(disc.current, { scale: 0.45, duration: 0.4, ease: "expo.out" });
        gsap.to(text.current, { opacity: 0, duration: 0.1 });
        gsap.to(dot.current, { opacity: 0, duration: 0.15 });
        ring.current!.style.mixBlendMode = "difference";
      } else {
        gsap.to(disc.current, { scale: 0.14, duration: 0.4, ease: "expo.out" });
        gsap.to(text.current, { opacity: 0, duration: 0.1 });
        gsap.to(dot.current, { opacity: 1, duration: 0.15 });
        ring.current!.style.mixBlendMode = "difference";
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[120] h-[96px] w-[96px]" style={{ mixBlendMode: "difference", visibility: "hidden" }} aria-hidden="true">
        <div ref={disc} className="absolute inset-0 rounded-full bg-bone" />
        <span ref={text} className="label absolute inset-0 grid place-items-center text-[10px] font-medium text-obsidian opacity-0" />
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[120] h-[5px] w-[5px] rounded-full bg-white" style={{ mixBlendMode: "difference", visibility: "hidden" }} aria-hidden="true" />
    </>
  );
}
