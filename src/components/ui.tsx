import { useRef, type ReactNode, type ElementType, type CSSProperties } from "react";
import { motion, useInView, useScroll, useTransform, useMotionValue, useSpring, type MotionValue } from "motion/react";
import { useRouter } from "../lib/router";
import { reducedMotion } from "../lib/lenis";

const EASE = [0.76, 0, 0.18, 1] as const;
const OUT = [0.16, 1, 0.3, 1] as const;

function useShow(margin = "0px 0px -8% 0px") {
  const ref = useRef<HTMLElement | null>(null);
  const { entered } = useRouter();
  const inView = useInView(ref, { once: true, margin: margin as never });
  return { ref, show: entered && inView };
}

/** Masked, line-by-line word reveal */
export function Split({
  text, as = "div", className = "", delay = 0, stagger = 0.045, style,
}: { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number; style?: CSSProperties }) {
  const { ref, show } = useShow();
  const Tag = as as ElementType;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} style={style} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true" style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: show ? "0%" : "115%" }}
            transition={{ duration: 0.9, ease: OUT, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({
  children, className = "", delay = 0, y = 28, as = "div", style,
}: { children: ReactNode; className?: string; delay?: number; y?: number; as?: ElementType; style?: CSSProperties }) {
  const { ref, show } = useShow();
  void as;
  const Tag = motion.div;
  return (
    <Tag
      ref={ref as never}
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : y }}
      transition={{ duration: 0.9, ease: OUT, delay }}
    >
      {children}
    </Tag>
  );
}

/** Image revealed through a mask with inner parallax */
export function Picture({
  src, alt = "", className = "", imgClassName = "", parallax = 10, delay = 0, cursor, aspect, style, visible,
}: { src: string; alt?: string; className?: string; imgClassName?: string; parallax?: number; delay?: number; cursor?: string; aspect?: string; style?: CSSProperties; visible?: boolean }) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const { entered } = useRouter();
  const inView = useInView(wrap, { once: true, margin: "0px 0px -6% 0px" as never });
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`]);
  // `visible` lets a parent (e.g. a carousel container) trigger the reveal
  // from outside — useful inside transformed tracks where in-view detection never fires.
  const show = entered && (visible ?? inView);
  return (
    <motion.div
      ref={wrap}
      data-cursor={cursor}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: aspect, ...style }}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: show ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
      transition={{ duration: 1.15, ease: EASE, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`absolute left-0 top-[-12%] h-[124%] w-full object-cover bw ${imgClassName}`}
        style={{ y: reducedMotion() ? 0 : y }}
        initial={{ scale: 1.35 }}
        animate={{ scale: show ? 1 : 1.35 }}
        transition={{ duration: 1.6, ease: OUT, delay }}
      />
    </motion.div>
  );
}

export function Video({ src, className = "", cursor }: { src: string; className?: string; cursor?: string }) {
  return (
    <video
      src={src}
      className={`bw h-full w-full object-cover ${className}`}
      data-cursor={cursor}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

export function Marquee({
  items, className = "", sep = "✦", reverse = false, speed = 40, itemClass = "",
}: { items: string[]; className?: string; sep?: string; reverse?: boolean; speed?: number; itemClass?: string }) {
  const row = (k: number) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className={`px-[2.2vw] ${itemClass}`}>{it}</span>
          <span className="text-[0.5em] opacity-60">{sep}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`} style={{ ["--dur" as string]: `${speed}s` }}>
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}

/** Pulls its children towards the pointer */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{word}</motion.span>;
}

/** Statement whose words light up with scroll */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} />
      ))}
    </p>
  );
}

function Letter({ ch, i, n, progress, amp }: { ch: string; i: number; n: number; progress: MotionValue<number>; amp: number }) {
  const dir = i % 2 === 0 ? 1 : -1;
  const y = useTransform(progress, [0, 0.5], [dir * amp, 0]);
  const rot = useTransform(progress, [0, 0.5], [dir * 40, 0]);
  const op = useTransform(progress, [0, 0.35], [0, 1]);
  const sc = useTransform(progress, [0, 0.5], [1.4 + (i / n) * 0.5, 1]);
  return (
    <motion.span style={{ y, rotateX: rot, opacity: op, scaleY: sc, transformOrigin: "50% 100%" }} className="inline-block">
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
}

/** Kinetic typography: letters extrude and settle as the visitor scrolls */
export function KineticWord({ text, className = "", amp = 160 }: { text: string; className?: string; amp?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  return (
    <div ref={ref} className={className} style={{ perspective: 900 }} aria-label={text}>
      {text.split("").map((c, i, a) => (
        <Letter key={i} ch={c} i={i} n={a.length} progress={scrollYProgress} amp={amp} />
      ))}
    </div>
  );
}

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="label flex items-center gap-4 text-concrete">
      <span className="text-current">{n}</span>
      <span className="h-px w-10 bg-concrete/60" />
      <span>{children}</span>
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}
