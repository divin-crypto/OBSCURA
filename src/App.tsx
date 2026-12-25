import { useEffect } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { initLenis } from "./lib/lenis";
import { Footer, Nav, ScrollProgress } from "./components/Layout";
import Cursor from "./components/Cursor";
import GridOverlay from "./components/GridOverlay";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Project from "./pages/Project";
import Services from "./pages/Services";
import Studio from "./pages/Studio";
import Contact from "./pages/Contact";

function Pages() {
  const { path, ready } = useRouter();
  if (!ready) return null;
  let page;
  if (path === "/work") page = <Work />;
  else if (path.startsWith("/work/")) page = <Project slug={path.split("/")[2]} />;
  else if (path === "/services") page = <Services />;
  else if (path === "/studio") page = <Studio />;
  else if (path === "/contact") page = <Contact />;
  else page = <Home />;
  return (
    <div key={path}>
      {page}
      <Footer />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initLenis();
  }, []);
  return (
    <RouterProvider>
      <div className="grain">
        <a href="#/" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bone focus:px-4 focus:py-2 focus:text-obsidian">Skip to content</a>
        <Nav />
        <ScrollProgress />
        <div id="main" tabIndex={-1} className="outline-none"><Pages /></div>
        <Cursor />
        <GridOverlay />
        <BackToTop />
      </div>
    </RouterProvider>
  );
}
