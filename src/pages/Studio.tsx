import { useState } from "react";
import { Link } from "../lib/router";
import { TEAM, STUDIO } from "../lib/data";
import { img, models } from "../lib/assets";
import { Arrow, FadeUp, KineticWord, Marquee, Picture, ScrollWords, SectionLabel, Split } from "../components/ui";
import { ModelStage, type Variant } from "../three/scenes";
import { NumbersBand } from "../components/Odometer";

const SCULPTURES: { id: keyof typeof models; name: string; note: string; variant: Variant }[] = [
  { id: "bust", name: "The Bust", note: "Study in reflection", variant: "chrome" },
  { id: "nefertiti", name: "Nefertiti", note: "Study in light", variant: "ceramic" },
  { id: "head", name: "The Head", note: "Study in shadow", variant: "obsidian" },
  { id: "horse", name: "The Horse", note: "Study in motion", variant: "chrome" },
];
const VARIANTS: Variant[] = ["chrome", "obsidian", "ceramic", "wire"];

const PRINCIPLES = [
  { n: "01", t: "Be unmistakable", d: "If it could belong to anyone, it belongs to no one. We chase the detail that makes work recognisable at a glance." },
  { n: "02", t: "Subtract until it hurts", d: "Contrast is the quickest route to emotion. Black, white, space and a single idea, performed perfectly." },
  { n: "03", t: "Make it felt", d: "Motion, sound, depth and tactility. The best interfaces behave like objects — and objects are remembered." },
  { n: "04", t: "Craft over noise", d: "Fast, accessible and robust underneath. Beautiful things deserve to work for everyone." },
];

function Installation() {
  const [i, setI] = useState(0);
  const [variant, setVariant] = useState<Variant | null>(null);
  const s = SCULPTURES[i];
  const v = variant ?? s.variant;
  return (
    <section className="relative h-[100svh] min-h-[680px] overflow-hidden border-y border-white/10 bg-[radial-gradient(ellipse_at_50%_55%,#161616,#050505_70%)]">
      <div className="absolute inset-0" data-cursor="Drag">
        <ModelStage id={s.id} variant={v} fallback={<img src={img.tex3} alt="" className="bw absolute inset-0 h-full w-full object-cover opacity-40" />} />
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-[3vw] pt-[12vh]">
        <div className="flex items-start justify-between">
          <div>
            <SectionLabel n="02">The installation</SectionLabel>
            <h2 className="display mt-4 text-[clamp(2.6rem,6vw,7rem)]">Walk around<br />the idea.</h2>
          </div>
          <div className="label hidden text-right text-concrete md:block">Drag to orbit<br />Select a sculpture</div>
        </div>
        <div className="pointer-events-auto flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div role="tablist" aria-label="Sculptures" className="flex flex-wrap gap-x-6 gap-y-1 md:flex-col md:gap-0">
            {SCULPTURES.map((m, k) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={i === k}
                onClick={() => { setI(k); setVariant(null); }}
                className={`group flex items-baseline gap-3 text-left transition-colors ${i === k ? "text-bone" : "text-bone/35 hover:text-bone/80"}`}
              >
                <span className="label">0{k + 1}</span>
                <span className="display text-[clamp(1.6rem,3vw,3.2rem)]">{m.name}</span>
                <span className="label hidden text-concrete lg:inline">{i === k ? m.note : ""}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="label text-concrete">Material</div>
            <div className="flex flex-wrap gap-2">
              {VARIANTS.map((m) => (
                <button key={m} onClick={() => setVariant(m)} aria-pressed={v === m} className={`label rounded-full border px-4 py-2 transition-colors ${v === m ? "border-bone bg-bone text-obsidian" : "border-white/25 text-bone/70 hover:border-bone"}`}>{m}</button>
              ))}
            </div>
            <div className="label max-w-xs text-[9px] normal-case tracking-normal text-concrete md:text-right">
              Models: three.js examples — Tennyson bust, Nefertiti (Neues Museum), Lee Perry-Smith head scan (CC-BY 3.0), Horse (mirada.com).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Studio() {
  return (
    <main>
      <section className="relative px-[3vw] pb-[8vh] pt-[22vh]">
        <FadeUp delay={0.5} className="label mb-6 flex justify-between text-concrete"><span>( The studio )</span><span>London — Est. 2019</span></FadeUp>
        <h1 className="display text-[clamp(5rem,26vw,30rem)] leading-[0.82]">
          <Split text="Studio" as="span" className="block" delay={0.4} stagger={0.1} />
        </h1>
        <div className="mt-[6vh] grid items-end gap-[3vw] md:grid-cols-12">
          <Picture src={img.studio1} aspect="16/10" className="md:col-span-8" parallax={9} delay={0.6} />
          <FadeUp delay={1} className="md:col-span-4">
            <p className="text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed text-bone/75">
              Obscura is an independent creative and digital agency of twelve designers, directors, 3D artists and engineers. We make brands, websites and experiences for people who want to be remembered.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="px-[3vw] py-[16vh]">
        <SectionLabel n="01">Philosophy</SectionLabel>
        <ScrollWords
          className="mt-[6vh] text-[clamp(2rem,5.6vw,6.8rem)] font-semibold leading-[1] tracking-[-0.04em]"
          text="Typography attracts attention. Photography creates emotion. 3D creates discovery. Together, they create memory."
        />
      </section>

      <Installation />

      <NumbersBand />

      <section className="bg-bone px-[3vw] py-[14vh] text-obsidian">
        <SectionLabel n="03">Principles</SectionLabel>
        <div className="mt-[8vh] grid gap-x-[3vw] gap-y-14 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <FadeUp key={p.n} delay={(i % 2) * 0.1} className="border-t border-obsidian/30 pt-6">
              <div className="flex items-baseline gap-6">
                <span className="label opacity-60">{p.n}</span>
                <h3 className="display text-[clamp(2.4rem,5vw,5.5rem)]">{p.t}</h3>
              </div>
              <p className="mt-5 max-w-md pl-12 text-[15px] leading-relaxed text-obsidian/70">{p.d}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="px-[3vw] py-[14vh]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel n="04">People</SectionLabel>
            <Split text="The team." as="h2" className="display mt-6 text-[clamp(3.5rem,10vw,11rem)]" />
          </div>
          <FadeUp className="max-w-sm text-[15px] leading-relaxed text-bone/70">Six of twelve. Strategists, directors and makers who care more about the last 5% than the first 95%.</FadeUp>
        </div>
        <div className="mt-[8vh] grid grid-cols-2 gap-x-[2vw] gap-y-[6vh] md:grid-cols-3">
          {TEAM.map((m, i) => (
            <div key={m.name} className={i % 3 === 1 ? "md:mt-[8vh]" : i % 3 === 2 ? "md:mt-[16vh]" : ""}>
              <div className="group relative overflow-hidden" data-cursor={m.name.split(" ")[0]}>
                <Picture src={m.image} aspect="4/5" className="w-full" parallax={5} imgClassName="transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="display text-[clamp(1.5rem,2.8vw,3rem)]">{m.name}</h3>
                <span className="label text-right text-concrete">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="label mt-1 text-concrete">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[3vw] pb-[10vh]">
        <div className="grid gap-[2vw] md:grid-cols-12">
          <Picture src={img.studio2} aspect="3/2" className="md:col-span-7" parallax={8} />
          <Picture src={img.studio3} aspect="4/5" className="md:col-span-5 md:mt-[10vh]" parallax={8} />
          <Picture src={img.studio4} aspect="16/9" className="md:col-span-12" parallax={10} />
        </div>
      </section>

      <section className="overflow-hidden border-t border-white/10 px-[3vw] py-[14vh]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel n="05">Find us</SectionLabel>
            <address className="mt-8 not-italic text-[clamp(1.2rem,1.8vw,1.8rem)] leading-snug">
              {STUDIO.address.map((a) => <div key={a}>{a}</div>)}
              <a href={`mailto:${STUDIO.email}`} className="link-underline mt-6 block text-bone/70">{STUDIO.email}</a>
            </address>
            <Link to="/contact" className="label link-underline mt-10 inline-flex items-center gap-2">Book a studio visit <Arrow /></Link>
          </div>
          <div className="md:col-span-8">
            <KineticWord text="LONDON" className="display flex justify-end text-[clamp(5rem,20vw,24rem)] leading-[0.84]" amp={120} />
            <div className="label mt-4 flex justify-end gap-8 text-concrete"><span>51.5265° N</span><span>0.0786° W</span></div>
          </div>
        </div>
      </section>
      <Marquee items={["Design", "Motion", "3D", "Brand", "Code", "Campaign"]} className="display border-y border-white/10 py-6 text-[clamp(2rem,5vw,6rem)]" speed={40} />
    </main>
  );
}
