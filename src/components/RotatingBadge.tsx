import { useId } from "react";
import { motion } from "motion/react";
import { reducedMotion } from "../lib/lenis";

/** Circular rotating text badge (radial marquee deco) */
export default function RotatingBadge({
  text = "OBSCURA · DESIGNED TO BE SEEN · BUILT TO BE REMEMBERED · ",
  size = 132,
  className = "",
}: { text?: string; size?: number; className?: string }) {
  const id = useId();
  const rm = reducedMotion();
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full text-bone"
        animate={rm ? undefined : { rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fill="currentColor" style={{ fontFamily: "var(--font-mono)", fontSize: "8.4px", letterSpacing: "1.7px" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 grid place-items-center text-lg text-bone">✦</div>
    </div>
  );
}
