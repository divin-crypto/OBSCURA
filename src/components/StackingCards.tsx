import { Link } from "../lib/router";
import { Arrow, FadeUp, Split } from "./ui";

const PLANS = [
  {
    n: "A",
    title: "Sprint",
    tag: "Two weeks · Fixed price",
    text: "A concentrated blast of strategy and design. One idea, explored hard and resolved fast — ideal before a launch or a pitch.",
    points: ["Discovery workshop", "One core concept", "Prototype & playback"],
    tone: "bg-bone text-obsidian",
    rot: "-0.5deg",
  },
  {
    n: "B",
    title: "Project",
    tag: "6–16 weeks · Fixed scope",
    text: "The full arc: strategy, identity, design and build. A dedicated team, one standard, zero hand-offs between disciplines.",
    points: ["Creative direction", "Design & development", "Launch & measurement"],
    tone: "bg-graphite text-bone",
    rot: "0.4deg",
  },
  {
    n: "C",
    title: "Partnership",
    tag: "Ongoing · Retained",
    text: "An embedded creative department for brands that never stand still. Always on, always evolving, first in line.",
    points: ["Monthly cycles", "Priority access", "Continuous evolution"],
    tone: "border border-white/20 bg-obsidian text-bone",
    rot: "-0.3deg",
  },
];

/** Cards that stack on top of each other as you scroll */
export function Engagements() {
  return (
    <section className="relative px-[3vw] pb-[4vh] pt-[12vh]">
      <div className="mb-[8vh] flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="label text-concrete">( Engagements )</div>
          <Split text="Three ways to work together." as="h2" className="display mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,7.5rem)]" />
        </div>
        <FadeUp className="label max-w-[15rem] text-concrete">Scroll — the decks stack. Pick the shape that fits your ambition.</FadeUp>
      </div>
      <div>
        {PLANS.map((p, i) => (
          <div key={p.n} className="sticky mb-[4vh]" style={{ top: `calc(10vh + ${i * 3}vh)`, zIndex: i }}>
            <article
              className={`${p.tone} relative flex min-h-[60vh] flex-col justify-between overflow-hidden p-[3vw] shadow-[0_-24px_70px_rgba(0,0,0,0.5)]`}
              style={{ rotate: p.rot }}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="label opacity-70">({p.n}) — {p.tag}</div>
                <div className="display text-[clamp(3rem,8vw,8rem)] leading-none opacity-20">{p.n}</div>
              </div>
              <div className="mt-[6vh] grid gap-8 md:grid-cols-12">
                <h3 className="display text-[clamp(3.4rem,9vw,10rem)] leading-[0.9] md:col-span-6">{p.title}</h3>
                <div className="md:col-span-4 md:col-start-9">
                  <p className="max-w-sm text-[15px] leading-relaxed opacity-80">{p.text}</p>
                  <ul className="mt-6">
                    {p.points.map((pt) => (
                      <li key={pt} className="label flex items-center gap-3 border-b border-current/20 py-3"><span className="opacity-50">→</span>{pt}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="label link-underline mt-8 inline-flex items-center gap-2">
                    Start here <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
