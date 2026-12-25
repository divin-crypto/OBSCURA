import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Link, useRouter } from "../lib/router";
import { NAV, STUDIO } from "../lib/data";
import { img } from "../lib/assets";
import { startScroll, stopScroll } from "../lib/lenis";
import { toggleSound } from "../lib/sound";
import { Arrow, Magnetic } from "./ui";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 1.5a14.5 14.5 0 0 1 0 29z" fill="currentColor" />
    </svg>
  );
}

const PREVIEW: Record<string, string> = {
  "/": img.arch5,
  "/work": img.arch1,
  "/services": img.tex1,
  "/studio": img.studio1,
  "/contact": img.port4,
};

function useClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/London" }).format(new Date()));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function Menu({ open, close }: { open: boolean; close: () => void }) {
  const { path, navigate } = useRouter();
  const [hover, setHover] = useState<string | null>(null);
  const clock = useClock();
  const go = (to: string) => {
    if (to === path) { close(); return; }
    navigate(to);
    setTimeout(close, 950);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu"
          role="dialog"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] overflow-hidden bg-obsidian"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.18, 1] }}
        >
          {/* preview image */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42vw] lg:block">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={hover ?? "none"}
                src={PREVIEW[hover ?? path] ?? img.arch5}
                alt=""
                className="absolute inset-0 h-full w-full object-cover bw"
                initial={{ opacity: 0, scale: 1.12, clipPath: "inset(0 0 0 100%)" }}
                animate={{ opacity: 0.55, scale: 1, clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent" />
          </div>

          <div className="relative flex h-full flex-col justify-between px-[3vw] pb-[3vw] pt-[16vh]">
            <nav aria-label="Primary" className="flex flex-col">
              {NAV.map((l, i) => (
                <div key={l.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0, transition: { delay: 0.35 + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ y: "110%", transition: { duration: 0.3 } }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => go(l.to)}
                      onMouseEnter={() => setHover(l.to)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(l.to)}
                      onBlur={() => setHover(null)}
                      data-cursor="Enter"
                      className={`group flex items-baseline gap-[2vw] py-[0.5vh] ${path === l.to ? "text-bone" : "text-bone/40 hover:text-bone"} transition-colors duration-300`}
                    >
                      <span className="label w-8 text-concrete">{l.n}</span>
                      <span className={`display text-[clamp(3.4rem,11.5vh,10rem)] transition-transform duration-500 group-hover:translate-x-[1.2vw] ${path === l.to ? "outline-text" : ""}`}>{l.label}</span>
                      {path === l.to && <span className="label text-concrete">● you are here</span>}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.8 } }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-y-6 text-sm text-bone/70 md:grid-cols-4"
            >
              <div>
                <div className="label mb-2 text-concrete">Say hello</div>
                <a href={`mailto:${STUDIO.email}`} className="link-underline text-bone">{STUDIO.email}</a>
              </div>
              <div>
                <div className="label mb-2 text-concrete">Studio</div>
                {STUDIO.address.map((a) => <div key={a}>{a}</div>)}
              </div>
              <div>
                <div className="label mb-2 text-concrete">Follow</div>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {STUDIO.socials.slice(0, 3).map((s) => <a key={s.label} href={s.href} className="link-underline">{s.label}</a>)}
                </div>
              </div>
              <div>
                <div className="label mb-2 text-concrete">London</div>
                <div className="font-mono text-bone">{clock} GMT</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Nav() {
  const { path, navigate, ready } = useRouter();
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (open) stopScroll(); else startScroll();
  }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const section = "/" + (path.split("/")[1] ?? "");
  const hero = path === "/"; // home desktop: trimmed header
  const links = NAV.filter((n) => ["/work", "/services", "/studio"].includes(n.to));

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[65] flex items-center justify-between px-[3vw] pb-[3.5vh] pt-[2.4vh] text-white bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: ready ? 0 : -60, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link to="/" label="Home" className={`flex items-center gap-3${hero ? " md:hidden" : ""}`} aria-label="Obscura — home" onClick={() => setOpen(false)} data-cursor="Home">
          <Logo />
          <span className="display hidden pt-0.5 text-xl tracking-wide sm:block">OBSCURA</span>
        </Link>

        <nav aria-label="Main" className={`absolute left-1/2 hidden -translate-x-1/2 gap-10 md:flex${hero ? " md:translate-y-3" : ""}`}>
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="link-underline label" data-active={section === l.to}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            onClick={() => setSound(toggleSound())}
            aria-pressed={sound}
            aria-label={sound ? "Turn ambient sound off" : "Turn ambient sound on"}
            className={`label hidden items-center gap-2 sm:flex${hero ? " md:hidden" : ""}`}
          >
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <motion.span key={i} className="w-[2px] bg-white" animate={{ height: sound ? [3, 12, 5, 10, 3] : 2 }} transition={{ duration: 1.1 + i * 0.15, repeat: Infinity }} />
              ))}
            </span>
            Sound {sound ? "on" : "off"}
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="label hidden items-center gap-1.5 rounded-full border border-white/70 px-4 py-2 transition-colors hover:bg-white hover:text-black sm:flex"
          >
            Start a project <span className={hero ? "md:hidden" : undefined}><Arrow /></span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`label flex items-center gap-3${hero ? " md:hidden" : ""}`}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3 w-7" aria-hidden="true">
              <span className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px bg-white transition-all duration-500 ${open ? "top-1/2 w-full -rotate-45" : "top-full w-2/3"}`} />
            </span>
          </button>
        </div>
      </motion.header>
      <Menu open={open} close={() => setOpen(false)} />
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div className="fixed inset-x-0 top-0 z-[66] h-[2px] origin-left bg-white mix-blend-difference" style={{ scaleX }} aria-hidden="true" />;
}

export function Footer() {
  const { path } = useRouter();
  const clock = useClock();
  return (
    <footer className="relative overflow-hidden bg-obsidian px-[3vw] pt-[14vh] text-bone">
      {path !== "/contact" && (
        <div className="mb-[12vh] flex flex-col items-start justify-between gap-10 border-b border-white/15 pb-[10vh] lg:flex-row lg:items-end">
          <div>
            <div className="label mb-6 text-concrete">( Let's collaborate )</div>
            <Link to="/contact" data-cursor="Start" className="display block text-[clamp(3.5rem,11vw,12rem)] transition-opacity hover:opacity-70">
              Start a<br />project <Arrow className="inline text-[0.55em]" />
            </Link>
          </div>
          <Magnetic>
            <Link to="/contact" className="label grid h-36 w-36 place-items-center rounded-full bg-bone text-obsidian transition-transform duration-300 hover:scale-105 sm:h-44 sm:w-44">
              Say hello
            </Link>
          </Magnetic>
        </div>
      )}

      <div className="grid gap-10 text-sm md:grid-cols-4">
        <div>
          <div className="label mb-4 text-concrete">Studio</div>
          {STUDIO.address.map((a) => <div key={a} className="text-bone/80">{a}</div>)}
          <div className="mt-3 font-mono text-xs text-concrete">{clock} GMT</div>
        </div>
        <div>
          <div className="label mb-4 text-concrete">Pages</div>
          <ul className="space-y-1.5">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="link-underline text-bone/80 hover:text-bone" data-active={path === n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="label mb-4 text-concrete">Social</div>
          <ul className="space-y-1.5">
            {STUDIO.socials.map((s) => <li key={s.label}><a href={s.href} className="link-underline text-bone/80 hover:text-bone">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="label mb-4 text-concrete">Contact</div>
          <a href={`mailto:${STUDIO.email}`} className="link-underline block text-bone/80 hover:text-bone">{STUDIO.email}</a>
          <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="link-underline mt-1.5 block text-bone/80 hover:text-bone">{STUDIO.phone}</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="label mt-6 flex items-center gap-2 text-concrete hover:text-bone">
            Back to top ↑
          </button>
        </div>
      </div>

      <div className="display mt-[8vh] select-none whitespace-nowrap text-center text-[25.5vw] leading-[0.78] text-graphite" aria-hidden="true">
        OBSCURA
      </div>
      <div className="label flex flex-col justify-between gap-2 border-t border-white/10 py-5 text-concrete sm:flex-row">
        <span>© 2026 Obscura Studio Ltd.</span>
        <span>Designed to be seen. Built to be remembered.</span>
      </div>
    </footer>
  );
}
