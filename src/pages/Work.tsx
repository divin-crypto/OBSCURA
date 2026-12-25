import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "../lib/router";
import { CATEGORIES, PROJECTS, type Category, type Project } from "../lib/data";
import { Arrow, FadeUp, Marquee, Picture, Split } from "../components/ui";
import { ArchiveTrail } from "../components/ImageTrail";
import { ArcCarousel } from "../components/ArcCarousel";

const SPANS = [
  "md:col-span-7",
  "md:col-span-5 md:mt-[14vh]",
  "md:col-span-5",
  "md:col-span-7 md:mt-[10vh]",
  "md:col-span-8 md:col-start-3",
  "md:col-span-6",
  "md:col-span-6 md:mt-[12vh]",
];
const ASPECTS = ["16/11", "4/5", "4/5", "16/11", "16/9", "1/1", "4/5"];

function Card({ p, i }: { p: Project; i: number }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`${SPANS[i % SPANS.length]}`}
    >
      <Link to={`/work/${p.slug}`} label={p.name} data-cursor="View" className="group block" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="relative overflow-hidden">
          <Picture src={p.cover} aspect={ASPECTS[i % ASPECTS.length]} className="w-full" parallax={6} imgClassName="transition-transform duration-[1.2s] group-hover:scale-[1.06]" />
          {p.video && (
            <video src={p.video} muted loop playsInline autoPlay preload="metadata" className={`bw absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hover ? "opacity-100" : "opacity-0"}`} />
          )}
          <div className="label absolute left-4 top-4 flex gap-2 text-bone mix-blend-difference"><span>{String(i + 1).padStart(2, "0")}</span><span>/ {p.category}</span></div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="display text-[clamp(2.2rem,4.4vw,5rem)] transition-transform duration-500 group-hover:translate-x-3">{p.name}</h3>
            <div className="label mt-2 text-concrete">{p.client}</div>
          </div>
          <div className="label shrink-0 pt-2 text-right text-concrete">{p.year}<br /><span className="hidden sm:inline">{p.services[0]}</span></div>
        </div>
      </Link>
    </motion.article>
  );
}

function Row({ p, i, setActive }: { p: Project; i: number; setActive: (p: Project | null) => void }) {
  return (
    <li className="border-b border-white/15" onMouseEnter={() => setActive(p)} onMouseLeave={() => setActive(null)}>
      <Link to={`/work/${p.slug}`} label={p.name} data-cursor="View" className="group flex items-baseline gap-6 py-[2.6vh] transition-all duration-500 hover:px-[1.5vw]">
        <span className="label w-8 text-concrete">{String(i + 1).padStart(2, "0")}</span>
        <span className="display flex-1 text-[clamp(2rem,6vw,6.5rem)]">{p.name}</span>
        <span className="label hidden w-48 text-concrete md:block">{p.client}</span>
        <span className="label hidden w-40 text-concrete lg:block">{p.category}</span>
        <span className="label w-12 text-right text-concrete">{p.year}</span>
      </Link>
    </li>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [active, setActive] = useState<Project | null>(null);
  const items = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <main>
      <section className="relative px-[3vw] pb-[6vh] pt-[22vh]">
        <FadeUp delay={0.5} className="label mb-6 flex justify-between text-concrete"><span>( Index — {String(PROJECTS.length).padStart(2, "0")} projects )</span><span>2024 — 2026</span></FadeUp>
        <h1 className="display text-[clamp(5rem,23vw,28rem)] leading-[0.82]">
          <Split text="Work" as="span" className="inline-block" delay={0.4} />
          <span className="outline-text ml-[2vw] inline-block"><Split text={`(${String(PROJECTS.length).padStart(2, "0")})`} as="span" delay={0.55} /></span>
        </h1>
        <div className="mt-[7vh] flex flex-col justify-between gap-6 border-t border-white/15 pt-5 lg:flex-row lg:items-center">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`label rounded-full border px-4 py-2 transition-colors duration-300 ${filter === c ? "border-bone bg-bone text-obsidian" : "border-white/25 text-bone/70 hover:border-bone hover:text-bone"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="label flex items-center gap-4 text-concrete">
            <span>View</span>
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`link-underline ${view === v ? "text-bone" : ""}`} data-active={view === v}>{v}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[3vw] pb-[16vh]">
        {view === "grid" ? (
          <motion.div layout className="grid grid-cols-1 gap-x-[2.5vw] gap-y-[9vh] md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => <Card key={p.slug + filter} p={p} i={i} />)}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="relative">
            <ul className="border-t border-white/15">{items.map((p, i) => <Row key={p.slug} p={p} i={i} setActive={setActive} />)}</ul>
            <AnimatePresence>
              {active && (
                <motion.div
                  key={active.slug}
                  className="pointer-events-none fixed right-[5vw] top-1/2 z-30 hidden h-[52vh] w-[26vw] -translate-y-1/2 overflow-hidden md:block"
                  initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={active.cover} alt="" className="bw h-full w-full object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
        {items.length === 0 && <div className="label py-24 text-center text-concrete">No projects in this category yet.</div>}
      </section>

      <ArcCarousel />

      <section className="border-y border-white/10 py-[5vh]">
        <Marquee items={["Web", "Brand", "3D & Interactive", "Motion", "Campaign", "UI/UX"]} className="display text-[clamp(3rem,9vw,10rem)]" itemClass="outline-text" speed={50} />
      </section>
      <ArchiveTrail />
      <div className="px-[3vw] py-[10vh] text-center">
        <p className="mx-auto max-w-lg text-[15px] text-bone/60">Selected projects only. Many more live behind NDAs — ask us for the private reel.</p>
        <Link to="/contact" className="label link-underline mt-6 inline-flex items-center gap-2">Request the private reel <Arrow /></Link>
      </div>
    </main>
  );
}
