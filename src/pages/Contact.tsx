import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { img } from "../lib/assets";
import { Arrow, FadeUp, Magnetic, Split } from "../components/ui";
import { motion as m } from "motion/react";
import { ChromeBlob, FigureStage } from "../three/scenes";
import { BookingCountdown } from "../components/Countdown";
import { DepthStack } from "../components/DepthStack";

const TYPES = ["Brand identity", "Website", "3D & interactive", "Motion & film", "UI/UX", "Campaign", "Creative direction", "Not sure yet"];
const BUDGETS = ["< £10k", "£10–25k", "£25–50k", "£50–100k", "£100k+"];
const TIMES = ["ASAP", "1–3 months", "3–6 months", "Flexible"];

function Chip({ active, onClick, children, type = "button" }: { active: boolean; onClick: () => void; children: ReactNode; type?: "button" }) {
  return (
    <button type={type} aria-pressed={active} onClick={onClick} className={`label rounded-full border px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:-skew-x-6 active:scale-95 ${active ? "border-bone bg-bone text-obsidian" : "border-white/25 text-bone/70 hover:border-bone hover:text-bone"}`}>
      {children}
    </button>
  );
}

/* Bent arrow: the path draws itself in when the section comes into view */
function BentArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" aria-hidden="true" className={className}>
      <m.path d="M4 8 C 58 -6, 98 12, 88 46" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
      <m.path d="M78 38 L88 48 L100 40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, duration: 0.4 }} />
    </svg>
  );
}

function Field({ n, label, children, done = false }: { n: string; label: string; children: ReactNode; done?: boolean }) {
  return (
    <FadeUp className="relative border-t border-white/15 pt-6">
      {done && <BentArrow className="pointer-events-none absolute -top-7 right-2 h-12 w-24 text-bone/70" />}
      <div className="label mb-5 flex gap-4 text-concrete"><span className={done ? "text-bone" : "text-bone"}>{done ? "✓" : n}</span><span>{label}</span></div>
      {children}
    </FadeUp>
  );
}

const input = "w-full border-b border-white/25 bg-transparent py-3 text-[clamp(1.1rem,1.6vw,1.6rem)] text-bone placeholder:text-bone/25 transition-colors focus:border-bone";

export default function Contact() {
  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [time, setTime] = useState("");
  const [sent, setSent] = useState(false);
  const [about, setAbout] = useState(false);
  const [msg, setMsg] = useState(false);
  const steps = [about, types.length > 0, budget !== "", time !== "", msg];
  const doneCount = steps.filter(Boolean).length;
  const pct = Math.round((doneCount / steps.length) * 100);
  const readInputs = (f: HTMLFormElement) => {
    const has = (k: string) => ((f.elements.namedItem(k) as HTMLInputElement | HTMLTextAreaElement | null)?.value ?? "").trim() !== "";
    setAbout(has("name") && has("email"));
    setMsg(has("message"));
  };
  const toggle = (t: string) => setTypes((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <main>
      <section className="relative min-h-[80svh] overflow-hidden px-[3vw] pb-[6vh] pt-[22vh]">
        <div className="absolute inset-y-0 right-[-10vw] w-[70vw] opacity-90" data-cursor="Touch">
          <ChromeBlob strong fallback={<img src={img.tex1} alt="" className="bw absolute inset-0 h-full w-full object-cover opacity-50" />} />
        </div>
        <div className="relative">
          
          <h1 className="display text-[clamp(4.2rem,16.5vw,20rem)] leading-[0.84] mix-blend-difference">
            <Split text="Let's make" as="span" className="block" delay={0.4} stagger={0.08} />
            <Split text="something" as="span" className="block outline-text" delay={0.55} stagger={0.08} />
            <Split text="unforgettable." as="span" className="block" delay={0.7} stagger={0.08} />
          </h1>
        </div>
      </section>

      <section className="px-[3vw] pb-[14vh] pt-[6vh]">
        <div className="grid gap-[6vw] lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[14vh]">
              <FadeUp className="relative aspect-[4/5] w-full">
                <FigureStage fallback={<img src={img.port4} alt="" className="bw absolute inset-0 h-full w-full object-cover opacity-60" />} />
              </FadeUp>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="flex min-h-[60vh] flex-col justify-center border-t border-white/15 pt-10">
                  <div className="label mb-6 text-concrete">( Message received )</div>
                  <div className="display text-[clamp(3.5rem,9vw,10rem)]">Thank you.</div>
                  <p className="mt-6 max-w-md text-[15px] leading-relaxed text-bone/70">Your brief is with the studio. Expect a personal reply within one working day — and maybe a few questions of our own.</p>
                  <button onClick={() => { setSent(false); setTypes([]); setBudget(""); setTime(""); }} className="label link-underline mt-10 self-start">Send another brief</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="space-y-14" aria-label="Project enquiry" onChange={(e) => readInputs(e.currentTarget)}>
                  <div className="flex items-center gap-5">
                    <span className="label shrink-0 text-concrete">Brief {String(doneCount).padStart(2, "0")} / 0{steps.length}</span>
                    <div className="h-px flex-1 overflow-hidden bg-white/15"><motion.div className="h-px bg-bone" animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} /></div>
                  </div>
                  <Field n="01" label="About you" done={about}>
                    <div className="grid gap-8 md:grid-cols-2">
                      <label className="block"><span className="sr-only">Name</span><input required name="name" autoComplete="name" placeholder="Your name *" className={input} /></label>
                      <label className="block"><span className="sr-only">Email</span><input required type="email" name="email" autoComplete="email" placeholder="Email address *" className={input} /></label>
                      <label className="block md:col-span-2"><span className="sr-only">Company</span><input name="company" autoComplete="organization" placeholder="Company / project name" className={input} /></label>
                    </div>
                  </Field>
                  <Field n="02" label="What do you need?" done={types.length > 0}>
                    <div className="flex flex-wrap gap-2.5">{TYPES.map((t) => <Chip key={t} active={types.includes(t)} onClick={() => toggle(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="03" label="Budget range" done={budget !== ""}>
                    <div className="flex flex-wrap gap-2.5">{BUDGETS.map((t) => <Chip key={t} active={budget === t} onClick={() => setBudget(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="04" label="Timeline" done={time !== ""}>
                    <div className="flex flex-wrap gap-2.5">{TIMES.map((t) => <Chip key={t} active={time === t} onClick={() => setTime(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="05" label="Tell us about it" done={msg}>
                    <label className="block"><span className="sr-only">Project details</span>
                      <textarea required name="message" rows={4} placeholder="What are you building, who is it for, and what should people feel?" className={`${input} resize-none`} />
                    </label>
                  </Field>
                  <FadeUp className="flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
                    <p className="label max-w-xs text-concrete">By sending you agree to be contacted about your enquiry. No spam, ever.</p>
                    <Magnetic>
                      <button type="submit" className="label group flex items-center gap-3 rounded-full bg-bone px-9 py-5 text-obsidian transition-transform duration-300 hover:scale-105">
                        Send enquiry <m.span className="inline-flex" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}><Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></m.span>
                      </button>
                    </Magnetic>
                  </FadeUp>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <DepthStack />

      <BookingCountdown />
    </main>
  );
}
