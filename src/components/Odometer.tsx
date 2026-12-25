import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { FadeUp } from "./ui";

function Digit({ d, go, i }: { d: number; go: boolean; i: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom" style={{ height: "1em" }} aria-hidden="true">
      <motion.span
        className="flex flex-col"
        initial={{ y: "0%" }}
        animate={{ y: go ? `${-d * 10}%` : "0%" }}
        transition={{ duration: 1.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }).map((_, n) => (
          <span key={n} style={{ height: "1em", lineHeight: "1em" }}>{n}</span>
        ))}
      </motion.span>
    </span>
  );
}

/** Number that rolls up like an odometer when it enters the viewport */
export function Odometer({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" as never });
  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <Digit key={i} d={Number(ch)} go={inView} i={i} />
        ) : (
          <span key={i} aria-hidden="true">{ch}</span>
        ),
      )}
    </span>
  );
}

const STATS = [
  { v: "12", l: "Makers in the studio" },
  { v: "07", l: "Disciplines under one roof" },
  { v: "120+", l: "Projects delivered" },
  { v: "14", l: "International awards" },
  { v: "06", l: "Years independent" },
];

/** Studio section — by the numbers, rolling digits */
export function NumbersBand() {
  return (
    <section className="border-y border-white/10 px-[3vw] py-[10vh]">
      <FadeUp className="label mb-[6vh] text-concrete">( Studio in numbers — counted live )</FadeUp>
      <div className="grid grid-cols-2 gap-y-12 md:grid-cols-5">
        {STATS.map((s, i) => (
          <FadeUp key={s.l} delay={i * 0.08} className={i > 0 ? "md:border-l md:border-white/10 md:pl-[2vw]" : ""}>
            <Odometer value={s.v} className="display text-[clamp(3.4rem,7vw,8rem)] leading-none text-bone" />
            <div className="label mt-3 max-w-[10rem] text-concrete">{s.l}</div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
