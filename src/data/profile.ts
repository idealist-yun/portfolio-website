export const profile = {
  name: "Ian Lee",
  shortName: "Ian Lee",
  handle: "Ian",
  title: "Strategic Designer & Researcher",
  tagline: "Data-driven, AI-driven strategic design — at the intersection of disability, business, and human possibility.",
  location: "Philadelphia, PA, USA",
  email: "idealist@engineering.upenn.edu",
  phone: "+1 (267) 679-0962",
  affiliation: "University of Pennsylvania, Master of Integrated Product Design (M:IPD)",
  affiliationPeriod: "Aug. 2026 – Present (Expected 2028)",
  linkedin: "https://www.linkedin.com/in/sangyun-ian-lee-05b421230/",
  resumePdf: "/resume/Resume_SangyunLee.pdf",
  resumeOnePagePdf: "/resume/Resume_SangyunLee_1p.pdf",
};

export type NavItem = { label: string; href?: string; children?: { href: string; label: string }[] };

// Items with children open a dropdown instead of navigating.
export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { label: "Work", children: [{ href: "/project", label: "Projects" }, { href: "/journey", label: "Journey" }] },
  { href: "/research", label: "Research" },
  { href: "/disability", label: "Disability" },
  { href: "/toy", label: "Toy" },
  { href: "/resume", label: "Resume" },
  { label: "More", children: [{ href: "/leadership", label: "Leadership" }] },
];

