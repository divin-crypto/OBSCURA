import { useEffect, useState } from "react";
import { FadeUp, Split } from "./ui";

function nextWindow() {
  const now = new Date();
  const starts = [0, 3, 6, 9]; // Jan / Apr / Jul / Oct
  let y = now.getFullYear();
  let m = starts.find((s) => new Date(y, s, 1) > now);
  if (m === undefined) { y += 1; m = 0; }
  return { date: new Date(y, m, 1), label: `Q${m / 3 + 1} ${y}` };
}

/** Live countdown to the next quarterly project-booking window */
export function BookingCountdown() {
  const [{ date, label }] = useState(nextWindow);
  const [t, setT] = useState(() => date.getTime() - Date.now());

  useEffect(() => {
    const id = setInterval(() => setT(date.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [date]);

  const s = Math.max(0, Math.floor(t / 1000));
  const parts = [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hours" },
    { v: Math.floor((s % 3600) / 60), l: "Minutes" },
    { v: s % 60, l: "Seconds" },
  ];

  return (
    <section className="border-t border-white/15 px-[3vw] py-[12vh]">
      <FadeUp className="label text-concrete">( Availability — next project window )</FadeUp>
      <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <Split text={`${label} opens in`} as="h2" className="display text-[clamp(2.6rem,7vw,8rem)]" />
        <div className="grid grid-cols-4 gap-[2vw]" role="timer" aria-label={`Countdown to the ${label} project window`}>
          {parts.map((p) => (
            <div key={p.l} className="min-w-[16vw] border-t border-white/25 pt-4 lg:min-w-[7.5vw]">
              <div className="display text-[clamp(2.4rem,5.5vw,6rem)] tabular-nums text-bone">{String(p.v).padStart(2, "0")}</div>
              <div className="label mt-2 text-concrete">{p.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
