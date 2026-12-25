import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO } from "../lib/data";
import { img } from "../lib/assets";
import { Arrow, FadeUp, Magnetic, Split } from "../components/ui";
import { ChromeBlob } from "../three/scenes";
import { BookingCountdown } from "../components/Countdown";
import { DepthStack } from "../components/DepthStack";

const TYPES = ["Brand identity", "Website", "3D & interactive", "Motion & film", "UI/UX", "Campaign", "Creative direction", "Not sure yet"];
const BUDGETS = ["< £10k", "£10–25k", "£25–50k", "£50–100k", "£100k+"];
const TIMES = ["ASAP", "1–3 months", "3–6 months", "Flexible"];

function Chip({ active, onClick, children, type = "button" }: { active: boolean; onClick: () => void; children: ReactNode; type?: "button" }) {
  return (
    <button type={type} aria-pressed={active} onClick={onClick} className={`label rounded-full border px-4 py-2.5 transition-all duration-300 ${active ? "border-bone bg-bone text-obsidian" : "border-white/25 text-bone/70 hover:border-bone hover:text-bone"}`}>
      {children}
    </button>
  );
}

function Field({ n, label, children }: { n: string; label: string; children: ReactNode }) {
  return (
    <FadeUp className="border-t border-white/15 pt-6">
      <div className="label mb-5 flex gap-4 text-concrete"><span className="text-bone">{n}</span><span>{label}</span></div>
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
  const toggle = (t: string) => setTypes((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <main>
      <section className="relative min-h-[80svh] overflow-hidden px-[3vw] pb-[6vh] pt-[22vh]">
        <div className="absolute inset-y-0 right-[-10vw] w-[70vw] opacity-90" data-cursor="Touch">
          <ChromeBlob strong fallback={<img src={img.tex1} alt="" className="bw absolute inset-0 h-full w-full object-cover opacity-50" />} />
        </div>
        <div className="relative">
          <FadeUp delay={0.5} className="label mb-6 text-concrete">( Start a project )</FadeUp>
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
              <FadeUp className="space-y-10">
                <div>
                  <div className="label mb-3 text-concrete">New business</div>
                  <a href={`mailto:${STUDIO.email}`} className="link-underline text-[clamp(1.3rem,2vw,2rem)]">{STUDIO.email}</a>
                </div>
                <div>
                  <div className="label mb-3 text-concrete">Call</div>
                  <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="link-underline text-xl">{STUDIO.phone}</a>
                </div>
                <div>
                  <div className="label mb-3 text-concrete">Studio</div>
                  {STUDIO.address.map((a) => <div key={a} className="text-lg text-bone/80">{a}</div>)}
                </div>
                <div>
                  <div className="label mb-3 text-concrete">Social</div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">{STUDIO.socials.map((s) => <a key={s.label} href={s.href} className="link-underline">{s.label}</a>)}</div>
                </div>
                <div className="label text-concrete">We reply to every enquiry within<br /><span className="text-bone">one working day.</span></div>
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
                <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="space-y-14" aria-label="Project enquiry">
                  <Field n="01" label="About you">
                    <div className="grid gap-8 md:grid-cols-2">
                      <label className="block"><span className="sr-only">Name</span><input required name="name" autoComplete="name" placeholder="Your name *" className={input} /></label>
                      <label className="block"><span className="sr-only">Email</span><input required type="email" name="email" autoComplete="email" placeholder="Email address *" className={input} /></label>
                      <label className="block md:col-span-2"><span className="sr-only">Company</span><input name="company" autoComplete="organization" placeholder="Company / project name" className={input} /></label>
                    </div>
                  </Field>
                  <Field n="02" label="What do you need?">
                    <div className="flex flex-wrap gap-2.5">{TYPES.map((t) => <Chip key={t} active={types.includes(t)} onClick={() => toggle(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="03" label="Budget range">
                    <div className="flex flex-wrap gap-2.5">{BUDGETS.map((t) => <Chip key={t} active={budget === t} onClick={() => setBudget(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="04" label="Timeline">
                    <div className="flex flex-wrap gap-2.5">{TIMES.map((t) => <Chip key={t} active={time === t} onClick={() => setTime(t)}>{t}</Chip>)}</div>
                  </Field>
                  <Field n="05" label="Tell us about it">
                    <label className="block"><span className="sr-only">Project details</span>
                      <textarea required name="message" rows={4} placeholder="What are you building, who is it for, and what should people feel?" className={`${input} resize-none`} />
                    </label>
                  </Field>
                  <FadeUp className="flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
                    <p className="label max-w-xs text-concrete">By sending you agree to be contacted about your enquiry. No spam, ever.</p>
                    <Magnetic>
                      <button type="submit" className="label group flex items-center gap-3 rounded-full bg-bone px-9 py-5 text-obsidian transition-transform duration-300 hover:scale-105">
                        Send enquiry <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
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
