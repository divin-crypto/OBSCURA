import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initLenis() {
  if (instance) return instance;
  if (reducedMotion()) return null;
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  instance = lenis;
  return lenis;
}

export const getLenis = () => instance;

export function scrollTopNow() {
  instance?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

export function stopScroll() { instance?.stop(); }
export function startScroll() { instance?.start(); }
