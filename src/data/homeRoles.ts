// Home "Selected work" by job role: six cards per role (the three lead projects, then the next three).
// Roles and order mirror src/data/workRoles.ts.
export type RoleCard = { title: string; tag: string; universe: string; line: string; image: string; href: string };

export const roleCards: Record<string, RoleCard> = {
  "disability-as-market": {
    "universe": "disability",
    "title": "Disability service design",
    "tag": "Care",
    "line": "Participated in a research initiative led by the National Rehabilitation Center, focusing on disability progression in an aging society.",
    "image": "/images/cards/disability-as-market.jpg",
    "href": "/project/disability-as-market"
  },
  "manufacturing-worker-training-ai": {
    "universe": "simulation",
    "title": "Manufacturing digital twin",
    "tag": "Simulation & AI",
    "line": "To build an AI persona–based digital simulation system for labor-intensive manufacturing environments where traditional digital-twin techniques are difficult to apply.",
    "image": "/images/cards/manufacturing-worker-training-ai.jpg",
    "href": "/project/manufacturing-worker-training-ai"
  },
  "military-3d-battlefield-mapping": {
    "universe": "military",
    "title": "3D battlefield mapping",
    "tag": "Military",
    "line": "Terrain digitised so soldiers could train on a border-defense operation before walking it.",
    "image": "/images/cards/military-3d-battlefield-mapping.jpg",
    "href": "/project/military-3d-battlefield-mapping"
  },
  "military-hr-big-data": {
    "universe": "military",
    "title": "Military HR system",
    "tag": "Military",
    "line": "By measuring soldiers' military service experiences, I proposed an HR system that uses data to predict the military service trajectory of newly enlisted personnel.",
    "image": "/images/cards/military-hr-big-data.jpg",
    "href": "/project/military-hr-big-data"
  },
  "research:idd-agent-simulation": {
    "universe": "simulation",
    "title": "IDD agent simulation",
    "tag": "Simulation & AI",
    "line": "AI agents grounded in clinical assessment data, living through daily scenarios in a virtual world.",
    "image": "/images/cards/idd-agent-simulation.jpg",
    "href": "/research/idd-agent-simulation"
  },
  "saihst-hospital-metaverse": {
    "universe": "disability",
    "title": "Hospital inpatient app",
    "tag": "Care",
    "line": "By using metaverse service, planning rehabilitation and welfare-oriented services, especially collaborative artwork, for hospitalized patients.",
    "image": "/images/cards/saihst-hospital-metaverse.jpg",
    "href": "/project/saihst-hospital-metaverse"
  },
  "samsung-ax-dashboard": {
    "universe": "consumer",
    "title": "Demand dashboard (AX)",
    "tag": "Samsung",
    "line": "Built a self-serve demand-intelligence tool solo, via vibe coding, reconciling data across CMI and every regional sales org for leadership decision-making.",
    "image": "",
    "href": "/project/samsung-ax-dashboard"
  },
  "samsung-bixby-cooking-assistant": {
    "universe": "consumer",
    "title": "Bixby cooking assistant",
    "tag": "Samsung",
    "line": "Found the real reason a screen-based fridge wasn't earning its screen, and proposed a hands-free voice service instead — since adopted as an official product initiative.",
    "image": "",
    "href": "/project/samsung-bixby-cooking-assistant"
  },
  "samsung-brand-fandom": {
    "universe": "consumer",
    "title": "Samsung brand fandom",
    "tag": "Retail & Consumer",
    "line": "Consulting on Samsung Electronics' Branding Strategy Through a Comparative Analysis of Home Appliance Branding Strategies with Competitors.",
    "image": "/images/cards/samsung-brand-fandom.jpg",
    "href": "/project/samsung-brand-fandom"
  },
  "samsung-lifelog-minifridge": {
    "universe": "consumer",
    "title": "Mini-Fridge life-log",
    "tag": "Retail & Consumer",
    "line": "Analyzed the current usage of home appliances and customer lifestyles to develop a scenario for Samsung Affiliate A's new product.",
    "image": "/images/cards/samsung-lifelog-minifridge.jpg",
    "href": "/project/samsung-lifelog-minifridge"
  },
  "starfield-existing-branch": {
    "universe": "consumer",
    "title": "Starfield, existing branch",
    "tag": "Retail & Consumer",
    "line": "Data-driven service design for Shinsegae Starfield's existing mega-shopping mall branches.",
    "image": "/images/cards/starfield-existing-branch.jpg",
    "href": "/project/starfield-existing-branch"
  },
  "starfield-new-branch-1": {
    "universe": "consumer",
    "title": "Starfield, new branch #1",
    "tag": "Retail & Consumer",
    "line": "Consulting on predicting customer characteristics for a newly planned Starfield location and proposing corresponding services based on these predictions.",
    "image": "/images/cards/starfield-new-branch-1.jpg",
    "href": "/project/starfield-new-branch-1"
  },
  "undergraduate-works": {
    "universe": "public",
    "title": "Undergraduate works",
    "tag": "Design thinking",
    "line": "After being introduced to design thinking, founded a student club to practice and apply design-thinking methodologies in real projects.",
    "image": "/images/cards/undergraduate-works.jpg",
    "href": "/project/undergraduate-works"
  },
  "vip-concierge-robot": {
    "universe": "robotics",
    "title": "VIP Concierge Robot",
    "tag": "Robotics & HRI",
    "line": "Three serving robots for the SKKU President's Office, choreographed after a Joseon royal-court ceremony.",
    "image": "/images/cards/vip-concierge-robot.jpg",
    "href": "/project/vip-concierge-robot"
  }
};

export const homeRoles = [
  {
    "key": "designer",
    "chip": "Service / Experience Designer",
    "cards": [
      "vip-concierge-robot",
      "saihst-hospital-metaverse",
      "samsung-lifelog-minifridge",
      "starfield-existing-branch",
      "undergraduate-works",
      "samsung-bixby-cooking-assistant"
    ],
    "total": 9
  },
  {
    "key": "pm",
    "chip": "PM",
    "cards": [
      "vip-concierge-robot",
      "disability-as-market",
      "military-3d-battlefield-mapping",
      "manufacturing-worker-training-ai",
      "samsung-ax-dashboard",
      "samsung-bixby-cooking-assistant"
    ],
    "total": 10
  },
  {
    "key": "uxr",
    "chip": "UX Researcher",
    "cards": [
      "disability-as-market",
      "vip-concierge-robot",
      "samsung-lifelog-minifridge",
      "starfield-existing-branch",
      "military-hr-big-data",
      "research:idd-agent-simulation"
    ],
    "total": 8
  },
  {
    "key": "strategist",
    "chip": "Business Strategist",
    "cards": [
      "samsung-ax-dashboard",
      "starfield-existing-branch",
      "samsung-lifelog-minifridge",
      "samsung-bixby-cooking-assistant",
      "samsung-brand-fandom",
      "starfield-new-branch-1"
    ],
    "total": 7
  }
];
