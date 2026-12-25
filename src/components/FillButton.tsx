import { useState, type ReactNode, type MouseEvent } from "react";
import { Link } from "../lib/router";
import { Arrow } from "./ui";

/** Button whose fill pours in from the exact point the cursor entered */
export default function FillButton({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const onEnter = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return (
    <Link
      to={to}
      onMouseEnter={onEnter}
      data-cursor="Go"
      className={`label group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-bone/60 px-8 py-4 text-bone ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 scale-0 rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.18,1)] group-hover:scale-[2.6]"
        style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
      />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-obsidian">{children}</span>
      <Arrow className="relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-obsidian" />
    </Link>
  );
}
