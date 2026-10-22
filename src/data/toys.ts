export type Toy = {
  title: string;
  kind: string;
  status: string;
  image: string | null;
  contain?: boolean;
  href?: string;
  linkLabel?: string;
  playHref?: string;
  playLabel?: string;
  credit?: { label: string; href: string };
  what: string;
  points: string[];
  tools: string;
};

export const toys: Toy[] = [
  {
    title: "Pendleton Revolution",
    kind: "Fan game",
    status: "In development",
    image: "/images/toy/pendleton-art.jpg",
    contain: false,
    playHref: "/toy/pendleton",
    credit: { label: "Art: official illustration of the novel, from its Tumblbug campaign", href: "https://tumblbug.com/pendleton2" },
    what: "A game I am making as a fan of a Korean web novel. You walk around the novel's academy as one of its characters, in a top-down pixel adventure that switches to 3D action for fights.",
    points: [
      "Two playable characters, chosen at the start",
      "The academy grounds, hallways, a dorm room and a prison, linked by doors you can walk through",
      "A fountain plaza, flower beds and lamps laid out to match the places in the novel",
    ],
    tools: "Godot 4 · GDScript · PC",
  },
  {
    title: "TradingAgents Lite",
    kind: "Research agent",
    status: "Working prototype",
    image: "/images/toy/tradingagents.jpg",
    contain: false,
    playHref: "/toy/tradingagents",
    playLabel: "Try the demo",
    what: "A small team of AI analysts that researches a stock the way a trading desk would, then writes up a BUY, HOLD or SELL view with its reasons. It is deliberately not an auto-trading bot: the output is a research note that a person reads and judges.",
    points: [
      "Analysts for market data, technicals, fundamentals and sentiment each score the stock",
      "A bull and a bear argue in a research room, a trader proposes, a risk officer sets limits and a chief decides",
      "The report shows confidence, maximum position and stop loss, plus the evidence behind each score",
      "Works for US and Korean tickers, and shows the whole process as an office you can watch",
    ],
    tools: "Python · Multi-agent · Web UI",
  },
  {
    title: "dots.mag",
    kind: "Magazine",
    status: "Issue 01 live",
    image: "/images/toy/dotsmag-site.jpg",
    contain: false,
    href: "https://courtney-shin.github.io/gru-up-wireframe-1/index.html",
    linkLabel: "Visit dots mag",
    what: "A magazine about business, design and engineering, made by GRU alumni with the Service Design Lab at Sungkyunkwan University and published twice a year. Its line is \u201ceverything starts from a dot.\u201d Issue 01 (June 2026) looks at how the vehicle industry changes, from racing culture to the software-defined vehicle.",
    points: [
      "Each article follows one research template: a question, evidence and method, a visual, and a conclusion",
      "Topics include F1 as the industry's lab, what makes a brand feel luxurious, whether electric cars really pay off and how much people would pay for an AI taxi",
      "Written by undergraduates, with feedback and direction from me",
      "The magazine has its own site, with Korean and English versions",
    ],
    tools: "Editorial · Research · Design",
  },
  {
    title: "TOM@Penn: Guided Hands",
    kind: "Assistive device",
    status: "In progress",
    image: "/images/tom/guided-hands-original.jpg",
    credit: { label: "Photo: Guided Hands by ImaginAble Solutions", href: "https://www.imaginablesolutions.com/products/guided-hands%E2%84%A2" },
    contain: false,
    playHref: "/disability/tom",
    playLabel: "Read the project",
    what: "A low-cost rebuild of Guided Hands, a writing aid that turns large arm movements into precise pen control for people with limited hand control. I took it on through Tikkun Olam Makers at Penn, and I am redesigning it to slide quietly on 3D-printed parts.",
    points: [
      "Started by printing the handover design to see why earlier attempts stalled: the sliding was loud and the bearings sat loosely",
      "The redesign swaps the ball-bearing channel for a V-slot rail with 3D-printed wheels held by an eccentric nut",
      "Modeled in Onshape and printed, with a prototype now being built",
    ],
    tools: "Onshape · 3D printing · Open source",
  },
  {
    title: "Wand pen",
    kind: "Physical design",
    status: "Planned",
    image: null,
    contain: false,
    what: "A wooden mechanical pencil shaped like a wand from the Harry Potter books, to be made by hand at the Venture Lab makerspace at Penn. It is one of the things I want to build for the sake of having made it.",
    points: [
      "A wooden body shaped like a wand, with a working mechanical pencil inside",
    ],
    tools: "Makerspace · Woodworking",
  },
];
