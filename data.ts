import { img, vid } from "./assets";

export const STUDIO = {
  name: "OBSCURA",
  full: "Obscura Studio",
  tagline: "Digital design agency",
  email: "hello@obscura.studio",
  phone: "+44 20 7946 0183",
  address: ["14 Foundry Yard", "Shoreditch, London E2 7DJ"],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "Dribbble", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Vimeo", href: "#" },
  ],
};

export type Category = "Web" | "Brand" | "3D & Interactive" | "Motion" | "Campaign" | "UI/UX";
export const CATEGORIES: ("All" | Category)[] = ["All", "Web", "Brand", "3D & Interactive", "Motion", "Campaign", "UI/UX"];

export interface Project {
  slug: string;
  name: string;
  client: string;
  year: string;
  category: Category;
  services: string[];
  role: string;
  cover: string;
  hero: string;
  video?: string;
  blurb: string;
  objective: string;
  approach: string;
  results: { value: string; label: string }[];
  gallery: string[];
  credits: { role: string; name: string }[];
  quote: { text: string; by: string };
}

export const PROJECTS: Project[] = [
  {
    slug: "monolith",
    name: "Monolith",
    client: "Brut Architecture Biennale",
    year: "2026",
    category: "3D & Interactive",
    services: ["Creative Direction", "Web Design & Development", "3D Experience"],
    role: "Lead digital partner",
    cover: img.arch1,
    hero: img.arch1,
    blurb: "A virtual concrete gallery where visitors walk through the biennale's installations — before the doors ever open.",
    objective:
      "The Biennale wanted to extend a physical exhibition about brutalist architecture into a digital space that felt as heavy, tactile and monumental as the buildings it celebrated.",
    approach:
      "We scanned the exhibition floor plan, rebuilt it as a navigable WebGL gallery and lit every piece like a museum installation. Typography was set at architectural scale; sound and scroll were choreographed together so the visit had a pace, not just a path.",
    results: [
      { value: "412K", label: "Virtual visitors" },
      { value: "6m 48s", label: "Average session" },
      { value: "+38%", label: "Ticket pre-sales" },
    ],
    gallery: [img.arch2, img.arch5, img.arch8, img.tex2],
    credits: [
      { role: "Creative direction", name: "Ines Varga" },
      { role: "Design lead", name: "Tomás Rey" },
      { role: "WebGL", name: "Kaito Mori" },
      { role: "Sound", name: "Aurelia North" },
    ],
    quote: { text: "It felt like walking into a building that didn't exist yet — and never wanting to leave.", by: "Director, Brut Biennale" },
  },
  {
    slug: "nocturne",
    name: "Nocturne",
    client: "Lumen Records",
    year: "2025",
    category: "Motion",
    services: ["Art Direction", "Motion Graphics", "Visual Identity"],
    role: "Art direction & motion",
    cover: img.port4,
    hero: img.port4,
    video: vid.swirl,
    blurb: "A label identity that moves like sound — liquid grayscale, slow light and a typeface that breathes.",
    objective:
      "Lumen Records needed an identity that could live on vinyl sleeves, stage screens and social feeds without ever feeling like three different brands.",
    approach:
      "We designed a system around a single gesture: a slow tide of light across black. Every release inherits the gesture, then responds to its own audio — producing hundreds of unique loops from one rulebook.",
    results: [
      { value: "240+", label: "Motion assets" },
      { value: "3.1M", label: "Organic views" },
      { value: "12", label: "Release campaigns" },
    ],
    gallery: [img.port2, img.port1, img.tex3, img.port6],
    credits: [
      { role: "Art direction", name: "Ines Varga" },
      { role: "Motion", name: "Dara Okafor" },
      { role: "Type design", name: "Leo Brandt" },
    ],
    quote: { text: "Our artists finally look like they belong to the same universe.", by: "Founder, Lumen Records" },
  },
  {
    slug: "atlas-chrome",
    name: "Atlas Chrome",
    client: "Atlas Watch Co.",
    year: "2026",
    category: "3D & Interactive",
    services: ["Product Visualisation", "3D Experience", "Web Development"],
    role: "3D & web experience",
    cover: img.tex3,
    hero: img.tex5,
    video: vid.ink,
    blurb: "A configurator where light itself is the interface — rotate, polish, and watch metal remember your touch.",
    objective:
      "Launch a limited-edition timepiece with a digital product experience that communicated craftsmanship through detail rather than specification sheets.",
    approach:
      "Every surface was modelled from macro photography and rendered in real time. We built a custom lighting rig that follows the cursor, so each visitor sees a slightly different reflection — and a slightly different watch.",
    results: [
      { value: "11 days", label: "Edition sold out" },
      { value: "9.2x", label: "Return on ad spend" },
      { value: "71%", label: "Interacted with 3D" },
    ],
    gallery: [img.tex1, img.tex4, img.arch3, img.port3],
    credits: [
      { role: "Creative direction", name: "Tomás Rey" },
      { role: "3D artist", name: "Mina Sol" },
      { role: "Development", name: "Kaito Mori" },
    ],
    quote: { text: "The page behaves like the object: precise, quiet, and impossible to forget.", by: "CMO, Atlas Watch Co." },
  },
  {
    slug: "silent-house",
    name: "Silent House",
    client: "Silent House Hotels",
    year: "2025",
    category: "Brand",
    services: ["Brand Identity", "Graphic Design", "Website"],
    role: "Brand & digital",
    cover: img.arch2,
    hero: img.arch2,
    blurb: "A hotel brand built on absence: no logos on towels, no noise on screens — only space, shadow and stone.",
    objective:
      "Create an identity for a collection of concrete retreats that rejects luxury clichés and sells something rarer: quiet.",
    approach:
      "We removed. The logotype is a single cut in a block; the colour palette is whatever light does to concrete; the website is almost entirely photography at full width with just enough type to book a room.",
    results: [
      { value: "94%", label: "Occupancy in year one" },
      { value: "4", label: "Design awards" },
      { value: "0", label: "Pop-ups, ever" },
    ],
    gallery: [img.arch4, img.arch7, img.studio1, img.arch6],
    credits: [
      { role: "Brand strategy", name: "Dara Okafor" },
      { role: "Identity", name: "Leo Brandt" },
      { role: "Photography", name: "Studio Collective" },
    ],
    quote: { text: "Everyone else sold luxury. Obscura sold silence — and we became the benchmark.", by: "CEO, Silent House Hotels" },
  },
  {
    slug: "vesper",
    name: "Vesper",
    client: "Vesper Atelier",
    year: "2025",
    category: "Campaign",
    services: ["Campaign Concept", "Photography Direction", "Digital Marketing"],
    role: "Campaign & content",
    cover: img.port1,
    hero: img.port5,
    blurb: "A fashion campaign shot entirely in shadow — a launch where what you couldn't see made you look twice.",
    objective: "Introduce a new atelier in a saturated fashion market with a campaign that earned attention without shouting.",
    approach:
      "One light, one lens, one rule: show less. We art-directed the shoot, built the lookbook as a scroll-driven reveal, and rolled the idea across out-of-home, social and email in a single, restrained system.",
    results: [
      { value: "5.4M", label: "Campaign reach" },
      { value: "+212%", label: "Brand search" },
      { value: "18%", label: "Email conversion" },
    ],
    gallery: [img.port7, img.port2, img.port6, img.studio4],
    credits: [
      { role: "Art direction", name: "Ines Varga" },
      { role: "Campaign strategy", name: "Noor Haddad" },
      { role: "Retouching", name: "Mina Sol" },
    ],
    quote: { text: "We launched with a whisper and it echoed across the whole industry.", by: "Creative Director, Vesper" },
  },
  {
    slug: "form-alloy",
    name: "Form / Alloy",
    client: "Alloy Mobility",
    year: "2024",
    category: "UI/UX",
    services: ["UI/UX Design", "Design System", "Product Strategy"],
    role: "Product design",
    cover: img.arch6,
    hero: img.arch6,
    blurb: "An electric-mobility app with the calm of a cockpit: a design system engineered like a machine.",
    objective: "Redesign a mobility app used daily by 600,000 people so that complex vehicle data felt obvious, calm and beautiful.",
    approach:
      "We audited 140 screens, reduced them to 38 and built a token-based design system shared by iOS, Android and the dashboard. Motion explains state changes; typography carries the hierarchy.",
    results: [
      { value: "-46%", label: "Support tickets" },
      { value: "4.8★", label: "App Store rating" },
      { value: "38", label: "Core screens" },
    ],
    gallery: [img.arch3, img.tex2, img.studio2, img.arch7],
    credits: [
      { role: "Product design", name: "Noor Haddad" },
      { role: "Design systems", name: "Tomás Rey" },
      { role: "Research", name: "Dara Okafor" },
    ],
    quote: { text: "They treated our interface like engineering and our engineering like art.", by: "Head of Product, Alloy" },
  },
  {
    slug: "ember-sky",
    name: "Ember Sky",
    client: "Ember Festival",
    year: "2026",
    category: "Web",
    services: ["Website", "Motion Design", "Digital Campaign"],
    role: "Digital launch",
    cover: img.arch7,
    hero: img.arch4,
    video: vid.city,
    blurb: "A festival site that behaves like the night itself — a skyline that wakes up as you scroll.",
    objective: "Sell out a three-day music festival in under two weeks with a launch site that felt like an event on its own.",
    approach:
      "A scroll-driven timelapse of the festival city drives the entire narrative. Line-ups appear as the skyline lights up; tickets are the final scene. Built to load in under two seconds on mobile.",
    results: [
      { value: "9 days", label: "To sell out" },
      { value: "1.9s", label: "Mobile load time" },
      { value: "63%", label: "Direct traffic" },
    ],
    gallery: [img.arch5, img.arch8, img.studio3, img.tex4],
    credits: [
      { role: "Creative direction", name: "Tomás Rey" },
      { role: "Development", name: "Kaito Mori" },
      { role: "Motion", name: "Dara Okafor" },
    ],
    quote: { text: "The site was the headline act before a single artist stepped on stage.", by: "Producer, Ember Festival" },
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const SERVICES = [
  {
    n: "01",
    title: "Creative Direction",
    text: "The idea before the pixels. We define the narrative, tone and visual language that every other discipline will follow.",
    items: ["Brand strategy", "Art direction", "Concept development", "Campaign platforms"],
    image: img.port3,
  },
  {
    n: "02",
    title: "Brand Identity & Graphic Design",
    text: "Identities with a point of view — logotypes, systems, typography and print that look unmistakable at any scale.",
    items: ["Logo & visual identity", "Typography", "Packaging & print", "Brand guidelines"],
    image: img.tex5,
  },
  {
    n: "03",
    title: "Website Design & Development",
    text: "Fast, accessible, cinematic websites engineered with the same obsession as the design. Custom code, no templates.",
    items: ["Art-directed websites", "E-commerce", "CMS & headless", "Performance & SEO"],
    image: img.arch5,
  },
  {
    n: "04",
    title: "3D & Interactive Experiences",
    text: "WebGL worlds, product configurators and installations that people want to touch, explore and share.",
    items: ["Real-time 3D", "Product visualisation", "Virtual spaces", "Installations"],
    image: img.tex1,
  },
  {
    n: "05",
    title: "Motion Graphics & Animation",
    text: "Titles, brand films, UI motion and loops that give a brand a pulse — from five seconds to five minutes.",
    items: ["Brand films", "UI & product motion", "Title sequences", "Social loops"],
    image: img.port2,
  },
  {
    n: "06",
    title: "UI/UX Design",
    text: "Products that feel obvious. Research-led design systems and interfaces for web, mobile and everything in between.",
    items: ["Product design", "Design systems", "Prototyping", "User research"],
    image: img.arch3,
  },
  {
    n: "07",
    title: "Digital Marketing & Campaigns",
    text: "Creative campaigns with measurable outcomes — concept, content and distribution built as one system.",
    items: ["Campaign concepts", "Social & content", "Paid creative", "Analytics & growth"],
    image: img.port7,
  },
];

export const PROCESS = [
  { n: "01", title: "Listen", text: "Workshops, audits and honest questions. We learn what the work must achieve and who it must move.", image: img.studio3 },
  { n: "02", title: "Define", text: "Strategy turned into a creative platform: a single idea, a tone of voice, and a point of view to defend.", image: img.tex2 },
  { n: "03", title: "Design", text: "Typography, photography, motion and 3D explored together — never in silos — until something unmistakable appears.", image: img.arch3 },
  { n: "04", title: "Build", text: "Prototyped early, engineered precisely. Design and development share one table and one standard.", image: img.studio2 },
  { n: "05", title: "Launch", text: "Tested, tuned and released with care. Then measured, learned from and evolved — long after the reveal.", image: img.arch8 },
];

export const TEAM = [
  { name: "Ines Varga", role: "Founder · Creative Director", image: img.port2 },
  { name: "Tomás Rey", role: "Design Director", image: img.port7 },
  { name: "Kaito Mori", role: "Creative Technologist", image: img.port3 },
  { name: "Mina Sol", role: "3D Artist", image: img.port4 },
  { name: "Dara Okafor", role: "Motion Lead", image: img.port6 },
  { name: "Noor Haddad", role: "Head of Strategy", image: img.port5 },
];

export const CLIENTS = ["Brut Biennale", "Lumen Records", "Atlas Watch Co.", "Silent House", "Vesper Atelier", "Alloy Mobility", "Ember Festival", "Northwind Capital", "Halcyon Audio", "Maison Kessler"];

export const NAV = [
  { label: "Home", to: "/", n: "01" },
  { label: "Work", to: "/work", n: "02" },
  { label: "Services", to: "/services", n: "03" },
  { label: "Studio", to: "/studio", n: "04" },
  { label: "Contact", to: "/contact", n: "05" },
];
