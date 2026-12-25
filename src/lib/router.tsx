import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getProject } from "./data";
import { reducedMotion, scrollTopNow, stopScroll, startScroll } from "./lenis";

/* ---------- tiny hash router ---------- */
export const parseHash = () => {
  const h = window.location.hash.replace(/^#/, "");
  const p = h.startsWith("/") ? h : "/" + h;
  return p.length > 1 ? p.replace(/\/$/, "") : "/";
};

export const labelFor = (path: string) => {
  if (path === "/") return "Home";
  if (path === "/work") return "Work";
  if (path.startsWith("/work/")) return getProject(path.split("/")[2])?.name ?? "Work";
  if (path === "/services") return "Services";
  if (path === "/studio") return "Studio";
  if (path === "/contact") return "Contact";
  return "Home";
};

interface Ctx {
  path: string;
  navigate: (to: string, label?: string) => void;
  ready: boolean;
  entered: boolean;
  busy: boolean;
}
const RouterCtx = createContext<Ctx>({ path: "/", navigate: () => {}, ready: false, entered: false, busy: true });
export const useRouter = () => useContext(RouterCtx);

const COLS = 6;

/**
 * One transition for everything: first load, switching pages and opening a project.
 * Black columns rise, the destination name is set in giant type, the page swaps
 * underneath, then the columns lift away.
 */
export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(parseHash);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [busy, setBusy] = useState(true);
  const [label, setLabel] = useState("Obscura");

  const pathRef = useRef(path);
  const busyRef = useRef(true);
  const root = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);

  const setBusyBoth = (v: boolean) => { busyRef.current = v; setBusy(v); };

  const swap = (to: string) => {
    pathRef.current = to;
    if (parseHash() !== to) window.location.hash = to;
    setPath(to);
    scrollTopNow();
  };

  const reveal = (tl: gsap.core.Timeline, instant: boolean) => {
    const cols = root.current!.querySelectorAll(".curtain-col");
    tl.add(() => { setEntered(true); setReady(true); })
      .to(labelRef.current, { yPercent: -115, duration: instant ? 0.01 : 0.55, ease: "expo.in" })
      .set(cols, { transformOrigin: "50% 0%" }, "<")
      .to(cols, { scaleY: 0, duration: 0.85, ease: "expo.inOut", stagger: { each: 0.06, from: "end" } }, "-=0.25")
      .to(".curtain-ui", { opacity: 0, duration: 0.3 }, "<")
      .add(() => {
        gsap.set(root.current, { visibility: "hidden" });
        setBusyBoth(false);
        startScroll();
        ScrollTrigger.refresh();
      });
  };

  /* initial load: curtain already covering, count to 100 then reveal */
  useLayoutEffect(() => {
    const el = root.current!;
    const cols = el.querySelectorAll(".curtain-col");
    gsap.set(el, { visibility: "visible" });
    gsap.set(cols, { scaleY: 1 });
    stopScroll();
    const counter = { v: 0 };
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(labelRef.current, { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "expo.out" })
      .to(counter, {
        v: 100,
        duration: reducedMotion() ? 0.3 : 1.7,
        ease: "power2.inOut",
        onUpdate: () => { if (metaRef.current) metaRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0"); },
      }, 0.1)
      .to({}, { duration: 0.2 });
    reveal(tl, false);
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (to: string, lbl?: string) => {
    if (to === pathRef.current) return;
    if (busyRef.current) return;
    setBusyBoth(true);
    const text = lbl ?? labelFor(to);
    setLabel(text);
    const el = root.current!;
    const cols = el.querySelectorAll(".curtain-col");
    if (reducedMotion()) {
      swap(to);
      setBusyBoth(false);
      return;
    }
    stopScroll();
    if (metaRef.current) metaRef.current.textContent = to === "/" ? "/" : to;
    if (subRef.current) subRef.current.textContent = to.startsWith("/work/") ? "Case study" : "Now entering";
    setEntered(false);
    gsap.set(el, { visibility: "visible" });
    gsap.set(".curtain-ui", { opacity: 1 });
    const tl = gsap.timeline();
    tl.set(cols, { transformOrigin: "50% 100%", scaleY: 0 })
      .set(labelRef.current, { yPercent: 115 })
      .to(cols, { scaleY: 1, duration: 0.8, ease: "expo.inOut", stagger: { each: 0.06, from: "start" } })
      .to(labelRef.current, { yPercent: 0, duration: 0.7, ease: "expo.out" }, "-=0.45")
      .add(() => swap(to))
      .to({}, { duration: 0.45 });
    reveal(tl, false);
  };

  /* browser back / forward */
  useEffect(() => {
    const onHash = () => {
      const p = parseHash();
      if (p === pathRef.current) return;
      if (busyRef.current) { pathRef.current = p; setPath(p); return; }
      window.history.replaceState(null, "", "#" + pathRef.current); // restore, then animate
      navigate(p);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.title = path === "/" ? "OBSCURA — Creative & Digital Design Agency" : `${labelFor(path)} — OBSCURA Studio`;
  }, [path]);

  return (
    <RouterCtx.Provider value={{ path, navigate, ready, entered, busy }}>
      {children}
      <div ref={root} className="invisible fixed inset-0 z-[100]" aria-hidden="true" style={{ pointerEvents: busy ? "auto" : "none" }}>
        <div className="absolute inset-0 flex">
          {Array.from({ length: COLS }).map((_, i) => (
            <div key={i} className="curtain-col h-full flex-1 bg-obsidian" style={{ marginRight: -1, boxShadow: "inset -1px 0 0 #101010", willChange: "transform" }} />
          ))}
        </div>
        <div className="curtain-ui pointer-events-none absolute inset-0 flex flex-col justify-between p-[3vw]">
          <div className="label flex justify-between text-concrete">
            <span>Obscura® Studio</span>
            <span ref={subRef}>Loading experience</span>
          </div>
          <div className="overflow-hidden">
            <div ref={labelRef} className="display text-center text-[17vw] leading-[0.95] text-bone">{label}</div>
          </div>
          <div className="label flex justify-between text-concrete">
            <span>Design · Motion · 3D</span>
            <span ref={metaRef}>000</span>
          </div>
        </div>
      </div>
    </RouterCtx.Provider>
  );
}

/* link helper */
export function Link({
  to, label, children, className, onClick, ...rest
}: { to: string; label?: string; children: ReactNode; className?: string; onClick?: () => void } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { navigate } = useRouter();
  return (
    <a
      href={"#" + to}
      className={className}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        onClick?.();
        navigate(to, label);
      }}
    >
      {children}
    </a>
  );
}
