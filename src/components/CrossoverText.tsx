import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/** Two giant lines travelling in opposite directions as you scroll (crossover text) */
export default function CrossoverText({
  top = "Designed to be seen",
  bottom = "Built to be remembered",
}: { top?: string; bottom?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["4%", "-18%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-18%", "4%"]);

  const row = (text: string, outline: boolean) => (
    <span className={`flex items-center whitespace-nowrap ${outline ? "outline-text" : ""}`} aria-hidden="true">
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className="pr-[4vw]">
          {text}
          <span className="ml-[4vw] align-middle text-[0.32em] opacity-60">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <section ref={ref} className="overflow-hidden border-y border-white/10 py-[6vh]" aria-label={`${top} — ${bottom}`}>
      <motion.div style={{ x: x1 }} className="display w-max text-[clamp(3.6rem,11vw,13rem)] leading-[0.95] text-bone">
        {row(top, false)}
      </motion.div>
      <motion.div style={{ x: x2 }} className="display mt-2 w-max text-[clamp(3.6rem,11vw,13rem)] leading-[0.95] text-bone">
        {row(bottom, true)}
      </motion.div>
    </section>
  );
}
