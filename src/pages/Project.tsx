import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link, useRouter } from "../lib/router";
import { PROJECTS, getProject } from "../lib/data";
import { Arrow, FadeUp, KineticWord, Marquee, Picture, ScrollWords, SectionLabel, Split, Video } from "../components/ui";
import { PhotoStack } from "../components/PhotoStack";

export default function Project({ slug }: { slug: string }) {
  const p = getProject(slug);
  const { entered } = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const op = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const ty = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  if (!p)
    return (
      <main className="grid min-h-[100svh] place-items-center px-[3vw]">
        <div className="text-center">
          <div className="display text-[16vw]">404</div>
          <Link to="/work" className="label link-underline">Back to work</Link>
        </div>
      </main>
    );

  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const [g1, g2, g3, g4] = p.gallery;

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[620px] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale, opacity: op, y: ty }}>
          <motion.img
            src={p.hero}
            alt={`${p.name} — ${p.client}`}
            className="bw h-full w-full object-cover"
            initial={{ scale: 1.25 }}
            animate={{ scale: entered ? 1 : 1.25 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/50" />
        <div className="absolute inset-x-[3vw] bottom-[4vh] top-[15vh] flex flex-col justify-between">
          <div className="label flex justify-between text-bone">
            <FadeUp delay={0.6}>Case study — {String(idx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</FadeUp>
            <FadeUp delay={0.7}>{p.category} · {p.year}</FadeUp>
          </div>
          <div>
            <h1 className="display text-[clamp(4.5rem,21vw,26rem)] leading-[0.84]" aria-label={p.name}>
              <Split text={p.name} as="span" className="block" delay={0.35} stagger={0.1} />
            </h1>
            <FadeUp delay={0.9} className="mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.4rem)] leading-snug text-bone/85">{p.blurb}</FadeUp>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="px-[3vw] py-[12vh]">
        <div className="grid gap-10 border-y border-white/15 py-8 md:grid-cols-4">
          {[
            ["Client", [p.client]],
            ["Year", [p.year]],
            ["Role", [p.role]],
            ["Services", p.services],
          ].map(([k, v]) => (
            <FadeUp key={k as string}>
              <div className="label mb-3 text-concrete">{k as string}</div>
              {(v as string[]).map((s) => <div key={s} className="text-[15px] text-bone">{s}</div>)}
            </FadeUp>
          ))}
        </div>

        <div className="mt-[12vh] grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3"><SectionLabel n="01">Objective</SectionLabel></div>
          <ScrollWords text={p.objective} className="text-[clamp(1.5rem,3vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] md:col-span-9" />
        </div>
        <div className="mt-[14vh] grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3"><SectionLabel n="02">Approach</SectionLabel></div>
          <FadeUp className="max-w-2xl text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed text-bone/75 md:col-span-6 md:col-start-5">{p.approach}</FadeUp>
        </div>
      </section>

      {/* VIDEO */}
      {p.video && (
        <section className="px-[3vw] pb-[8vh]">
          <div className="relative aspect-video w-full overflow-hidden" data-cursor="Play">
            <Video src={p.video} />
            <div className="label absolute bottom-4 left-4 text-bone mix-blend-difference">Motion study — {p.name}</div>
          </div>
        </section>
      )}

      {/* IMAGE SEQUENCE */}
      <section className="space-y-[3vw] px-[3vw] py-[4vh]">
        <Picture src={g1} aspect="16/8" className="w-full" parallax={9} />
        <div className="grid items-start gap-[3vw] md:grid-cols-12">
          <Picture src={g2} aspect="4/5" className="md:col-span-5" parallax={6} />
          <div className="md:col-span-6 md:col-start-7 md:mt-[22vh]">
            <Picture src={g3} aspect="1/1" className="w-full" parallax={6} />
            <p className="label mt-4 max-w-xs text-concrete">Fig. 02 — Detail study. Light, material and rhythm explored before any screen was designed.</p>
          </div>
        </div>
        <Picture src={g4} aspect="21/9" className="w-full" parallax={10} />
      </section>

      <Marquee items={[p.name, p.client, p.year, p.category]} className="display my-[8vh] text-[clamp(3rem,9vw,10rem)]" itemClass="outline-text" speed={45} />

      <PhotoStack p={p} />

      {/* RESULTS — inverted editorial section */}
      <section className="bg-bone px-[3vw] py-[14vh] text-obsidian">
        <SectionLabel n="03">Impact</SectionLabel>
        <div className="mt-[8vh] grid gap-10 md:grid-cols-3">
          {p.results.map((r, i) => (
            <FadeUp key={r.label} delay={i * 0.1} className="border-t border-obsidian/30 pt-6">
              <div className="display text-[clamp(4rem,10vw,11rem)]">{r.value}</div>
              <div className="label mt-3 text-obsidian/60">{r.label}</div>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="mt-[14vh] max-w-5xl">
          <p className="font-serif text-[clamp(2rem,4.6vw,5rem)] italic leading-[1.05]">“{p.quote.text}”</p>
          <div className="label mt-6 text-obsidian/60">— {p.quote.by}</div>
        </FadeUp>
      </section>

      {/* CREDITS */}
      <section className="px-[3vw] py-[12vh]">
        <SectionLabel n="04">Credits</SectionLabel>
        <ul className="mt-8 border-t border-white/15">
          {p.credits.map((c) => (
            <li key={c.role} className="flex items-baseline justify-between border-b border-white/15 py-5">
              <span className="label text-concrete">{c.role}</span>
              <span className="display text-[clamp(1.6rem,3.6vw,3.8rem)]">{c.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* NEXT */}
      <Link to={`/work/${next.slug}`} label={next.name} data-cursor="Next" className="group relative block h-[85svh] overflow-hidden">
        <img src={next.cover} alt="" loading="lazy" className="bw absolute inset-0 h-full w-full object-cover opacity-50 transition-all duration-[1.4s] group-hover:scale-105 group-hover:opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian" />
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <div className="label mb-4 text-bone">Next project — {String(((idx + 1) % PROJECTS.length) + 1).padStart(2, "0")}</div>
          <KineticWord text={next.name} className="display flex flex-wrap justify-center text-[clamp(4rem,16vw,20rem)]" amp={90} />
          <div className="label mt-8 flex items-center gap-2 text-bone">{next.client} <Arrow /></div>
        </div>
      </Link>
    </main>
  );
}
