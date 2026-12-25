import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link, useRouter } from "../lib/router";
import { PROJECTS, PROCESS, SERVICES, CLIENTS, type Project } from "../lib/data";
import { img, vid } from "../lib/assets";
import { Arrow, FadeUp, KineticWord, Magnetic, Marquee, Picture, ScrollWords, SectionLabel, Split, Video } from "../components/ui";
import { ChromeBlob, HeroScene } from "../three/scenes";
import { ArchiveCarousel } from "../components/DragCarousel";
import CrossoverText from "../components/CrossoverText";
import { Fragments } from "../components/FocusTiles";
import { WordStream } from "../components/WordStream";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------ HERO ------------------------------ */
function Hero() {
  const { entered } = useRouter();
  const letters = "OBSCURA".split("");
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* oversized agency name */}
      <div className="absolute inset-x-0 bottom-[9vh] flex select-none justify-center overflow-hidden" aria-hidden="true">
        <div className="display flex text-[27.5vw] leading-[0.84] text-bone">
          {letters.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: entered ? "0%" : "105%" }}
                transition={{ duration: 1.3, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </div>
      </div>
      <h1 className="sr-only">Obscura — creative and digital design agency</h1>

      {/* 3D sculpture */}
      <motion.div
        className="absolute inset-0 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1.8, delay: 0.4 }}
        data-cursor="Drag"
      >
        <HeroScene
          fallback={
            <div className="absolute inset-0 flex items-end justify-center">
              <img src={img.port4} alt="" className="bw h-[88%] object-cover opacity-80 [mask-image:linear-gradient(to_top,transparent,black_40%)]" />
            </div>
          }
        />
      </motion.div>

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 z-[11] bg-[radial-gradient(ellipse_at_50%_45%,transparent_50%,rgba(5,5,5,0.5)_100%)]" />

      {/* editorial overlays */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-[3vw] pb-[3vh] pt-[15vh]">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-[24rem]">
            <FadeUp delay={0.9} className="label mb-4 text-concrete">( Creative &amp; digital design agency )</FadeUp>
            <Split
              text="Brands, websites and 3D experiences — designed to be seen, built to be remembered."
              className="text-[clamp(1rem,1.25vw,1.3rem)] font-medium leading-snug text-bone"
              delay={1.0}
              stagger={0.02}
            />
          </div>
          <FadeUp delay={1.2} className="label hidden text-right text-concrete sm:block">
            <div className="text-bone">London / Worldwide</div>
            <div>Est. 2019 — Index 07 projects</div>
          </FadeUp>
        </div>

        <div className="flex items-end justify-between">
          <FadeUp delay={1.4} className="label flex items-center gap-3 text-concrete">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bone opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-bone" /></span>
            Booking Q3 2026
          </FadeUp>
          <FadeUp delay={1.5} className="label hidden flex-col items-center gap-3 text-concrete md:flex">
            Scroll
            <span className="relative block h-12 w-px overflow-hidden bg-white/20">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-bone" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </FadeUp>
          <FadeUp delay={1.6} className="label text-right text-concrete">Drag the sculpture ↔</FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- INTRO ----------------------------- */
function Intro() {
  return (
    <section className="relative px-[3vw] py-[18vh]">
      <SectionLabel n="01">Introduction</SectionLabel>
      <ScrollWords
        className="mt-[6vh] max-w-[92%] text-[clamp(2rem,5.2vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-bone"
        text="We don't just build websites. We create digital experiences — identities, interfaces and 3D worlds designed to be seen, and engineered to be remembered."
      />
      <div className="mt-[10vh] grid gap-12 md:grid-cols-12">
        <FadeUp className="md:col-span-4 md:col-start-5">
          <p className="max-w-md text-[15px] leading-relaxed text-bone/70">
            Obscura is a full creative and digital agency. Strategists, designers, motion artists and creative technologists working in one room — for startups, local
            businesses, luxury houses and artists who refuse to look like everyone else.
          </p>
          <Link to="/studio" className="label link-underline mt-8 inline-flex items-center gap-2 text-bone">Meet the studio <Arrow /></Link>
        </FadeUp>
        <div className="grid grid-cols-3 gap-6 md:col-span-4 md:col-start-9">
          {[["07", "Disciplines"], ["120+", "Projects shipped"], ["14", "Awards"]].map(([v, l], i) => (
            <FadeUp key={l} delay={0.1 * i}>
              <div className="display text-[clamp(2.4rem,4vw,4.5rem)]">{v}</div>
              <div className="label mt-2 text-concrete">{l}</div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- VIDEO INTERLUDE --------------------------- */
function Interlude() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 1.6}% ${v}% ${v * 1.6}%)`);
  const { scrollYProgress: p2 } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(p2, [0, 1], ["8%", "-28%"]);
  return (
    <section ref={ref} className="relative h-[120svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }} data-cursor="Play">
          <Video src={vid.smoke} />
          <div className="absolute inset-0 bg-obsidian/35" />
        </motion.div>
        <motion.div className="display pointer-events-none absolute inset-y-0 left-0 flex w-max items-center whitespace-nowrap text-[26vw] text-bone mix-blend-difference" style={{ x }} aria-hidden="true">
          <span className="pr-[3vw]">Design</span>
          <span className="outline-text pr-[3vw]">Motion</span>
          <span className="pr-[3vw]">3D</span>
          <span className="outline-text pr-[3vw]">Brand</span>
        </motion.div>
        <div className="label absolute bottom-[4vh] left-[3vw] z-10 text-bone mix-blend-difference">Showreel — 2026 / 00:08</div>
      </div>
    </section>
  );
}

/* --------------------------- FEATURED WORK --------------------------- */
function Meta({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`label grid grid-cols-3 gap-4 text-concrete ${className}`}>
      <div><div className="mb-1 text-bone/50">Client</div><div className="text-bone">{p.client}</div></div>
      <div><div className="mb-1 text-bone/50">Year</div><div className="text-bone">{p.year}</div></div>
      <div><div className="mb-1 text-bone/50">Services</div><div className="text-bone">{p.services[0]}</div></div>
    </div>
  );
}

function Feature({ p, i, layout }: { p: Project; i: number; layout: "A" | "B" | "C" | "D" }) {
  const num = String(i + 1).padStart(2, "0");
  const title = (cls: string) => (
    <h3 className={`display ${cls}`} aria-label={p.name}>
      {p.name.split(" ").map((w, k) => <Split key={k} text={w} as="span" className="mr-[0.2em] inline-block" />)}
    </h3>
  );
  const to = `/work/${p.slug}`;

  if (layout === "A")
    return (
      <Link to={to} label={p.name} data-cursor="View" className="group relative block h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0"><Picture src={p.cover} className="h-full w-full" parallax={8} imgClassName="transition-transform duration-[1.4s] group-hover:scale-105" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-obsidian/30" />
        <div className="absolute inset-x-[3vw] bottom-[5vh] flex flex-col gap-6">
          <div className="label flex justify-between text-bone"><span>({num}) Featured</span><span>{p.category}</span></div>
          {title("text-[18vw] text-bone")}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <p className="max-w-md text-[15px] text-bone/80">{p.blurb}</p>
            <Meta p={p} className="md:w-[40%]" />
          </div>
        </div>
      </Link>
    );

  if (layout === "B")
    return (
      <Link to={to} label={p.name} data-cursor="View" className="group relative block px-[3vw] py-[12vh]">
        <div className="relative grid min-h-[100svh] items-center md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Picture src={p.cover} aspect="3/4" className="w-full" parallax={7} />
            <div className="label mt-4 text-concrete">({num}) {p.category} — {p.year}</div>
          </div>
          <div className="relative mt-10 md:col-span-6 md:col-start-7 md:mt-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              {p.video ? <Video src={p.video} className="transition-transform duration-[1.4s] group-hover:scale-105" /> : <Picture src={p.hero} className="h-full w-full" />}
            </div>
            <div className="relative z-10 -ml-[16vw] mt-[-4vw] md:-ml-[24vw]">
              {title("text-[15vw] text-bone mix-blend-difference")}
            </div>
            <p className="mt-6 max-w-md text-[15px] text-bone/70">{p.blurb}</p>
            <Meta p={p} className="mt-8" />
          </div>
        </div>
      </Link>
    );

  if (layout === "C")
    return (
      <Link to={to} label={p.name} data-cursor="View" className="group relative block overflow-hidden bg-bone py-[12vh] text-obsidian">
        <div className="relative mx-auto flex min-h-[100svh] flex-col items-center justify-center px-[3vw]">
          <div className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[16vw] text-obsidian/95" aria-hidden="true">
            {p.name}
          </div>
          <div className="relative z-10 w-[min(70vw,34rem)] transition-transform duration-700 group-hover:-translate-y-3">
            <Picture src={p.cover} aspect="4/5" className="w-full shadow-2xl" parallax={6} />
          </div>
          <div className="relative z-10 mt-8 flex w-full flex-col justify-between gap-6 text-obsidian md:flex-row md:items-end">
            <div className="label">({num}) {p.category}<br />{p.client}</div>
            <p className="max-w-sm text-[15px] text-obsidian/75">{p.blurb}</p>
            <div className="label flex items-center gap-2">View case study <Arrow /></div>
          </div>
        </div>
      </Link>
    );

  return (
    <Link to={to} label={p.name} data-cursor="View" className="group relative block px-[3vw] py-[10vh]">
      <div className="mb-6 flex items-end justify-between">
        {title("text-[12vw] text-bone")}
        <div className="label hidden text-right text-concrete md:block">({num})<br />{p.category}</div>
      </div>
      <div className="relative h-[85svh] overflow-hidden">
        {p.video ? <Video src={p.video} className="transition-transform duration-[1.4s] group-hover:scale-105" /> : <Picture src={p.cover} className="h-full w-full" />}
        <div className="absolute inset-0 bg-obsidian/20" />
      </div>
      <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <p className="max-w-md text-[15px] text-bone/70">{p.blurb}</p>
        <Meta p={p} className="md:w-[45%]" />
      </div>
    </Link>
  );
}

function FeaturedWork() {
  const picks: [string, "A" | "B" | "C" | "D"][] = [["monolith", "A"], ["nocturne", "B"], ["atlas-chrome", "C"], ["ember-sky", "D"]];
  return (
    <section>
      <div className="flex flex-col justify-between gap-6 px-[3vw] pb-[8vh] pt-[14vh] md:flex-row md:items-end">
        <div>
          <SectionLabel n="02">Selected work</SectionLabel>
          <Split text="Proof, not promises." as="h2" className="display mt-6 text-[clamp(3rem,9vw,10rem)]" />
        </div>
        <FadeUp>
          <Link to="/work" className="label link-underline inline-flex items-center gap-2" data-cursor="All">All projects (07) <Arrow /></Link>
        </FadeUp>
      </div>
      {picks.map(([slug, layout], i) => {
        const p = PROJECTS.find((x) => x.slug === slug)!;
        return <Feature key={slug} p={p} i={i} layout={layout} />;
      })}
    </section>
  );
}

/* ----------------------------- CHROME ----------------------------- */
function Chrome() {
  return (
    <section className="relative h-[110svh] overflow-hidden">
      <div className="absolute inset-0" data-cursor="Touch">
        <ChromeBlob fallback={<div className="absolute inset-0 grid place-items-center"><img src={img.tex1} alt="" className="bw h-[70%] rounded-full object-cover" /></div>} />
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-bone mix-blend-difference">
        <div className="label mb-6">( Interlude — touch the metal )</div>
        <KineticWord text="REMEMBERED" className="display flex text-[17.5vw]" />
        <div className="label mt-8 max-w-xs text-center normal-case tracking-normal text-[13px] leading-relaxed">Attention is easy to borrow. Memory has to be earned.</div>
      </div>
    </section>
  );
}

/* ----------------------------- SERVICES ----------------------------- */
function ServicesPreview() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20 });
  const sy = useSpring(y, { stiffness: 160, damping: 20 });
  return (
    <section
      className="relative px-[3vw] py-[16vh]"
      onMouseMove={(e) => { x.set(e.clientX + 30); y.set(e.clientY - 120); }}
      onMouseLeave={() => setActive(null)}
    >
      <div className="mb-[8vh] flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel n="03">Capabilities</SectionLabel>
          <Split text="What you can hire us to do." as="h2" className="display mt-6 max-w-5xl text-[clamp(2.8rem,7.5vw,8.5rem)]" />
        </div>
        <FadeUp><Link to="/services" className="label link-underline inline-flex items-center gap-2">All services <Arrow /></Link></FadeUp>
      </div>
      <ul className="border-t border-white/15">
        {SERVICES.map((s, i) => (
          <li key={s.n} className="border-b border-white/15" onMouseEnter={() => setActive(i)}>
            <Link to="/services" className="group flex items-baseline justify-between gap-6 py-[2.4vh] transition-all duration-500 hover:px-[1.5vw] md:py-[3vh]" data-cursor="Explore">
              <span className="label w-10 text-concrete">{s.n}</span>
              <span className={`display flex-1 text-[clamp(1.9rem,5vw,5.5rem)] transition-colors duration-300 ${active !== null && active !== i ? "text-bone/25" : "text-bone"}`}>{s.title}</span>
              <span className="label hidden max-w-[16rem] text-right text-concrete lg:block">{s.items.slice(0, 2).join(" · ")}</span>
              <Arrow className="shrink-0 text-2xl opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block" style={{ visibility: active === null ? "hidden" : "visible" }}>
        <motion.div style={{ x: sx, y: sy }} className="h-[34vh] w-[24vw] min-w-[220px] max-w-[360px] overflow-hidden">
          <AnimatePresence mode="popLayout">
            {active !== null && (
              <motion.img
                key={active}
                src={SERVICES[active].image}
                alt=""
                className="bw absolute inset-0 h-full w-full object-cover"
                initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.2 }}
                animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- PROCESS ----------------------------- */
function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const getDist = () => (track.current!.scrollWidth - window.innerWidth);
        gsap.to(track.current, {
          x: () => -getDist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + getDist(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
          },
        });
      });
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-obsidian lg:h-[100svh]">
      <div className="absolute inset-x-[3vw] top-[11vh] z-10 hidden items-end justify-between lg:flex">
        <SectionLabel n="04">Method</SectionLabel>
        <div className="label text-concrete">Scroll → five stages from idea to impact</div>
      </div>
      <div ref={track} className="flex flex-col gap-16 px-[3vw] py-[14vh] lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:py-0 lg:pl-[3vw] lg:pr-[10vw]">
        <div className="shrink-0 lg:w-[46vw] lg:pr-[4vw]">
          <Split text="How an idea becomes an experience." as="h2" className="display text-[clamp(3rem,7.5vw,9rem)]" />
        </div>
        {PROCESS.map((s) => (
          <article key={s.n} className="group relative shrink-0 lg:flex lg:w-[62vw] lg:items-center lg:gap-[3vw] lg:pr-[6vw]">
            <div className="relative aspect-[4/5] w-full overflow-hidden lg:h-[56vh] lg:w-auto">
              <img src={s.image} alt="" loading="lazy" className="bw h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
              <div className="display outline-text absolute bottom-2 left-4 text-[9rem] leading-none text-bone/90 lg:text-[11rem]">{s.n}</div>
            </div>
            <div className="mt-6 max-w-sm lg:mt-0">
              <div className="label mb-4 text-concrete">Stage {s.n} / 05</div>
              <h3 className="display text-[clamp(3rem,5.5vw,6rem)]">{s.title}</h3>
              <p className="mt-5 text-[15px] leading-relaxed text-bone/70">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="absolute inset-x-[3vw] bottom-[6vh] hidden h-px bg-white/15 lg:block"><div ref={bar} className="h-px origin-left scale-x-0 bg-bone" /></div>
    </section>
  );
}

/* ----------------------------- CLIENTS ----------------------------- */
function Clients() {
  return (
    <section className="border-y border-white/10 py-[7vh]" aria-label="Clients">
      <div className="label mb-6 px-[3vw] text-concrete">Trusted by brands, founders and artists</div>
      <Marquee items={CLIENTS} className="display text-[clamp(3rem,8vw,9rem)] text-bone" itemClass="outline-text" speed={60} />
      <Marquee items={[...CLIENTS].reverse()} className="display mt-2 text-[clamp(3rem,8vw,9rem)] text-bone" reverse speed={70} />
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Interlude />
      <FeaturedWork />
      <CrossoverText />
      <Chrome />
      <ServicesPreview />
      <Process />
      <ArchiveCarousel />
      <Clients />
      <Fragments />
      <WordStream />
      <div className="px-[3vw] pt-[10vh] text-center">
        <Magnetic><Link to="/work" className="label inline-flex rounded-full border border-white/40 px-8 py-4 transition-colors hover:bg-bone hover:text-obsidian">Explore all work →</Link></Magnetic>
      </div>
    </main>
  );
}
