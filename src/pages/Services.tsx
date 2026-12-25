import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "../lib/router";
import { SERVICES } from "../lib/data";
import { vid } from "../lib/assets";
import { Arrow, FadeUp, Marquee, Picture, SectionLabel, Split, Video } from "../components/ui";
import { Engagements } from "../components/StackingCards";

const CLIENT_TYPES = [
  { t: "Startups & scale-ups", d: "Launch identity, product site and pitch visuals in weeks — then grow the system with you.", n: "A" },
  { t: "Local businesses", d: "Distinctive, affordable brand and web presence that makes your neighbourhood take notice.", n: "B" },
  { t: "Luxury & international brands", d: "Cinematic, high-craft digital worlds for houses that cannot afford to look ordinary.", n: "C" },
  { t: "Artists & creatives", d: "Portfolios, releases and exhibitions that feel like the work itself — not a template.", n: "D" },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <main>
      <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden px-[3vw] pb-[7vh] pt-[22vh]">
        <div className="absolute inset-0 opacity-45"><Video src={vid.ink} /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/70" />
        <div className="relative">
          <FadeUp delay={0.5} className="label mb-6 text-concrete">( Services — 07 disciplines, one studio )</FadeUp>
          <h1 className="display text-[clamp(4.5rem,20vw,24rem)] leading-[0.82]">
            <Split text="Services" as="span" className="block" delay={0.4} stagger={0.1} />
          </h1>
          <FadeUp delay={1} className="mt-8 max-w-xl text-[clamp(1rem,1.4vw,1.35rem)] leading-snug text-bone/80">
            Strategy, design, motion, 3D and code under one roof — so the idea never gets lost between departments.
          </FadeUp>
        </div>
      </section>

      <section className="px-[3vw] py-[12vh]">
        <SectionLabel n="01">What we do</SectionLabel>
        <div className="mt-[6vh] border-t border-white/15">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.n} className="border-b border-white/15">
                <h2>
                  <button
                    className="group flex w-full items-baseline gap-6 py-[3vh] text-left"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    data-cursor={isOpen ? "Close" : "Open"}
                  >
                    <span className="label w-10 text-concrete">{s.n}</span>
                    <span className={`display flex-1 text-[clamp(2rem,6vw,7rem)] transition-all duration-500 ${isOpen ? "translate-x-[1vw] text-bone" : "text-bone/40 group-hover:text-bone"}`}>{s.title}</span>
                    <span className={`text-3xl transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">+</span>
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`svc-${i}`}
                      key="c"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.75, ease: [0.76, 0, 0.18, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-[6vh] md:grid-cols-12">
                        <div className="md:col-span-4 md:col-start-2">
                          <p className="text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed text-bone/75">{s.text}</p>
                          <Link to="/contact" className="label link-underline mt-8 inline-flex items-center gap-2">Start this with us <Arrow /></Link>
                        </div>
                        <ul className="md:col-span-3">
                          {s.items.map((it) => (
                            <li key={it} className="label flex items-center gap-3 border-b border-white/10 py-3 text-bone"><span className="text-concrete">→</span>{it}</li>
                          ))}
                        </ul>
                        <div className="md:col-span-3 md:col-start-9">
                          <div className="relative aspect-[4/5] overflow-hidden">
                            <motion.img src={s.image} alt="" className="bw h-full w-full object-cover" initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-bone px-[3vw] py-[14vh] text-obsidian">
        <SectionLabel n="02">Who we work with</SectionLabel>
        <Split text="Every kind of ambition." as="h2" className="display mt-6 text-[clamp(3rem,9vw,10rem)]" />
        <div className="mt-[8vh] grid border-l border-t border-obsidian/20 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_TYPES.map((c) => (
            <div key={c.t} className="group relative min-h-[40vh] border-b border-r border-obsidian/20 p-6 transition-colors duration-500 hover:bg-obsidian hover:text-bone">
              <div className="label mb-16 opacity-60">({c.n})</div>
              <h3 className="display text-[clamp(1.8rem,2.8vw,3.2rem)]">{c.t}</h3>
              <p className="mt-4 text-[14px] leading-relaxed opacity-70">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Engagements />

      <section className="py-[10vh]">
        <div className="label mb-6 px-[3vw] text-concrete">Our toolbox</div>
        <Marquee items={["Figma", "Three.js", "GSAP", "React", "Blender", "After Effects", "Houdini", "Webflow", "Shopify", "Unreal", "Cinema 4D", "Next.js"]} className="display text-[clamp(3rem,8vw,9rem)]" itemClass="outline-text" speed={55} />
      </section>

      <section className="grid gap-[3vw] px-[3vw] pb-[14vh] md:grid-cols-12">
        <Picture src={SERVICES[3].image} aspect="4/5" className="md:col-span-4" />
        <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <SectionLabel n="03">Engagement</SectionLabel>
          <Split text="Project, sprint or long-term partnership." as="h2" className="display mt-6 text-[clamp(2.4rem,5.6vw,6.4rem)]" />
          <FadeUp className="mt-6 max-w-md text-[15px] leading-relaxed text-bone/70">
            Fixed-scope projects, two-week design sprints or an embedded retainer — we shape the model around your goals, timeline and budget.
          </FadeUp>
          <Link to="/contact" className="label link-underline mt-8 inline-flex items-center gap-2 self-start">Discuss your project <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
