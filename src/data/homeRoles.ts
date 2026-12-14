// Home "Selected work" by job role: six cards per role (the three lead projects, then the next three).
// Roles and order mirror src/data/workRoles.ts.
export type RoleCard = { title: string; tag: string; universe: string; line: string; image: string; href: string };

export const roleCards: Record<string, RoleCard> = {
  "disability-as-market": {
    "universe": "disability",
    "title": "Disability service design",
    "tag": "Care",
    "line": "Research with the National Rehabilitation Center on how disability progresses in an aging society.",
    "image": "/images/cards/disability-as-market.jpg",
    "href": "/project/disability-as-market"
  },
  "manufacturing-worker-training-ai": {
    "universe": "simulation",
    "title": "Manufacturing digital twin",
    "tag": "Simulation & AI",
    "line": "An AI persona-based digital simulation for training workers in labor-intensive manufacturing.",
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
    "line": "An HR system that predicts the service trajectory of new recruits from their own experience data.",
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
    "line": "Rehabilitation and welfare services for hospitalized patients, built around collaborative artwork.",
    "image": "/images/cards/saihst-hospital-metaverse.jpg",
    "href": "/project/saihst-hospital-metaverse"
  },
  "samsung-ax-dashboard": {
    "universe": "consumer",
    "title": "Demand dashboard (AX)",
    "tag": "Samsung",
    "line": "A self-serve demand dashboard with an AI chatbot, built solo with vibe coding.",
    "image": "/images/home/ax-card.webp",
    "href": "/project/samsung-ax-dashboard"
  },
  "samsung-bixby-cooking-assistant": {
    "universe": "consumer",
    "title": "Bixby cooking assistant",
    "tag": "Samsung",
    "line": "A hands-free voice cooking assistant for screen-based fridges, proposed after finding why the screen went unused.",
    "image": "/images/home/bixby-scene.webp",
    "href": "/project/samsung-bixby-cooking-assistant"
  },
  "samsung-brand-fandom": {
    "universe": "consumer",
    "title": "Samsung brand fandom",
    "tag": "Retail & Consumer",
    "line": "Samsung's home-appliance branding compared with competitors to sharpen its branding strategy.",
    "image": "/images/cards/samsung-brand-fandom.jpg",
    "href": "/project/samsung-brand-fandom"
  },
  "samsung-lifelog-minifridge": {
    "universe": "consumer",
    "title": "Mini-Fridge life-log",
    "tag": "Retail & Consumer",
    "line": "Home-appliance usage and lifestyle data turned into a scenario for a new Samsung product.",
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
    "line": "Predicting customers for a newly planned Starfield location and proposing services to match.",
    "image": "/images/cards/starfield-new-branch-1.jpg",
    "href": "/project/starfield-new-branch-1"
  },
  "samsung-raemian-metaverse": {
    "universe": "consumer",
    "title": "Raemian metaverse",
    "tag": "Retail & Consumer",
    "line": "Metaverse services for residents of a Korean apartment brand, found through hyper-local data and prototyped for the client.",
    "image": "/images/cards/samsung-raemian-metaverse.jpg",
    "href": "/project/samsung-raemian-metaverse"
  },
  "mcst-public-communication": {
    "universe": "public",
    "title": "Public communication strategy",
    "tag": "Public sector",
    "line": "A participatory policy communication lab and monitoring group for the Ministry of Culture, Sports and Tourism.",
    "image": "/images/cards/mcst-public-communication.jpg",
    "href": "/project/mcst-public-communication"
  },
  "veterans-reintegration": {
    "universe": "military",
    "title": "Veterans reintegration",
    "tag": "Military",
    "line": "Employment and healthcare support for ROTC veterans, run as president of the ROTC officers' federation.",
    "image": "/images/cards/veterans-reintegration.jpg",
    "href": "/project/veterans-reintegration"
  },
  "research:disability-persona-augmentation": {
    "universe": "disability",
    "title": "Graduate thesis",
    "tag": "Healthcare",
    "line": "Data-driven AI personas of people with developmental disabilities, simulating daily-living scenarios to find unmet service needs.",
    "image": "/images/cards/disability-persona-augmentation.jpg",
    "href": "/research/disability-persona-augmentation"
  },
  "greenhouse": {
    "universe": "disability",
    "title": "The Greenhouse",
    "tag": "Healthcare",
    "line": "A sensory-friendly greenhouse plan designed around how people with sensory needs experience a space.",
    "image": "/images/greenhouse/9104.jpg",
    "href": "/greenhouse"
  },
  "undergraduate-works": {
    "universe": "public",
    "title": "Undergraduate works",
    "tag": "Design thinking",
    "line": "A student club founded to practice design thinking on real projects.",
    "image": "/images/cards/undergraduate-works.jpg",
    "href": "/project/undergraduate-works"
  },
  "guided-arm": {
    "universe": "robotics",
    "title": "Guided Arm",
    "tag": "Healthcare device",
    "line": "A wrist-holding gripper with six pressure sensors and a dashboard that shows where the arm leans while drawing a circle.",
    "image": "/guided-arm/img/product.jpg",
    "href": "/guided-arm"
  },
  "vip-concierge-robot": {
    "universe": "robotics",
    "title": "VIP Concierge Robot",
    "tag": "Robotics & HRI",
    "line": "Three serving robots for the SKKU President's Office, choreographed after a Joseon royal-court ceremony.",
    "image": "/images/home/vip-card-j.jpg",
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
      "greenhouse",
      "starfield-existing-branch",
      "undergraduate-works",
      "samsung-bixby-cooking-assistant"
    ],
    "total": 10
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
      "greenhouse"
    ],
    "total": 11
  },
  {
    "key": "uxr",
    "chip": "UX Researcher",
    "cards": [
      "disability-as-market",
      "vip-concierge-robot",
      "greenhouse",
      "starfield-existing-branch",
      "military-hr-big-data",
      "research:idd-agent-simulation"
    ],
    "total": 9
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

// Home "by industry" chips: a project may appear under several industries.
export const homeIndustries = [
  { key: "consulting", chip: "Consulting & Strategy", cards: ["starfield-existing-branch", "starfield-new-branch-1", "samsung-ax-dashboard", "samsung-brand-fandom", "samsung-raemian-metaverse"] },
  { key: "healthcare", chip: "Healthcare", cards: ["disability-as-market", "research:disability-persona-augmentation", "saihst-hospital-metaverse", "greenhouse", "guided-arm", "research:idd-agent-simulation"] },
  { key: "consumer", chip: "Consumer & Retail", cards: ["samsung-bixby-cooking-assistant", "samsung-lifelog-minifridge", "samsung-brand-fandom", "starfield-existing-branch", "starfield-new-branch-1", "samsung-raemian-metaverse"] },
  { key: "tech", chip: "Tech & AI Products", cards: ["vip-concierge-robot", "guided-arm", "manufacturing-worker-training-ai", "research:idd-agent-simulation", "samsung-ax-dashboard", "samsung-bixby-cooking-assistant"] },
  { key: "defense", chip: "Defense & Public", cards: ["military-3d-battlefield-mapping", "military-hr-big-data", "mcst-public-communication", "veterans-reintegration"] },
];
