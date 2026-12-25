import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import FillButton from "./FillButton";
import { FadeUp } from "./ui";

const WORDS = ["question", "conversation", "sketch", "prototype", "crazy idea"];

/** Statement whose key word streams vertically through a list */
export function WordStream() {
  const [i, setI] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2300);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { prev.current = i; }, [i]);

  return (
    <section className="overflow-hidden border-t border-white/10 px-[3vw] py-[14vh] text-center">
      <FadeUp className="label text-concrete">( Every project starts somewhere )</FadeUp>
      <div className="mx-auto mt-8 max-w-5xl text-[clamp(2rem,6vw,6.8rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-bone">
        <span className="sr-only">Your next project starts with a question.</span>
        <span aria-hidden="true">
          Your next project starts with a{" "}
          <span className="relative inline-grid h-[1.25em] overflow-hidden align-bottom">
            {WORDS.map((w) => (
              <span key={`sizer-${w}`} className="invisible col-start-1 row-start-1 pr-2 font-serif italic">{w}.</span>
            ))}
            {WORDS.map((w, k) => (
              <motion.span
                key={w}
                className="col-start-1 row-start-1 whitespace-nowrap pr-2 font-serif italic"
                initial={{ y: k === 0 ? "0%" : "110%" }}
                animate={{ y: k === i ? "0%" : k === prev.current ? "-110%" : "110%" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}.
              </motion.span>
            ))}
          </span>
        </span>
      </div>
      <FadeUp delay={0.2} className="mt-12 flex justify-center">
        <FillButton to="/contact">Start yours</FillButton>
      </FadeUp>
    </section>
  );
}
