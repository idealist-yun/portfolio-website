// People stories for the Treehouse. Each person is anonymous and described by what they need.
// Every spoken line is a verbatim interview quote, looked up in RATIONALE by marker id and a phrase from the quote.
export type Beat = {
  go?: [number, number] | { seat: number }; // plan position, or a seat index from the scene's SEATS list
  wait?: number; // seconds to stay after arriving
  note?: string; // what happens, in plain words
  say?: { m: string; has: string }; // an interview quote: marker id + a phrase inside it
};
export type StoryActor = { color: number; start: [number, number] | { seat: number }; beats: Beat[] };
export type Story = {
  id: string;
  tag: string; // who, by feature
  title: string;
  focus: [number, number]; // plan point the camera looks at
  zoom: number;
  actors: StoryActor[]; // actors[0] is the person whose story it is
};

const DOOR: [number, number] = [515, 150];
const IN: [number, number] = [515, 225];

export const STORIES: Story[] = [
  {
    id: "fishbowl",
    tag: "A student who feels watched from the corridor",
    title: "The fishbowl",
    focus: [500, 220],
    zoom: 1.15,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: IN },
          { go: { seat: 3 }, note: "Someone sits down in the Clubhouse, right next to the entrance." },
          { wait: 4, say: { m: "film", has: "fishbowl" } },
          { wait: 4, say: { m: "film", has: "privacy" } },
          { wait: 4, say: { m: "hedge", has: "eye contact" }, note: "With the frosted glass and the hedge, passers-by see a blur, not a person." },
        ],
      },
      { color: 0x3d7a8a, start: [150, 150], beats: [{ wait: 7 }, { go: [520, 150] }, { go: [620, 150] }] },
      { color: 0x7a5aa6, start: [180, 140], beats: [{ wait: 9 }, { go: [470, 140] }] },
    ],
  },
  {
    id: "sound",
    tag: "A student who struggles when many people talk",
    title: "When it gets loud",
    focus: [540, 360],
    zoom: 1.55,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: { seat: 0 }, note: "They sit in the Clubhouse and settle in." },
          { wait: 9 },
          { wait: 4, say: { m: "fin", has: "talk over each other" }, note: "Friends arrive and the room fills with talk." },
          { go: { seat: 5 }, wait: 4, say: { m: "cave", has: "backspace" }, note: "So they move to the Den, away from the traffic." },
          { wait: 4, say: { m: "partition", has: "balance" } },
        ],
      },
      { color: 0x3d7a8a, start: DOOR, beats: [{ wait: 6 }, { go: { seat: 1 } }, { wait: 30 }] },
      { color: 0x7a5aa6, start: DOOR, beats: [{ wait: 8 }, { go: { seat: 2 } }, { wait: 30 }] },
    ],
  },
  {
    id: "lowday",
    tag: "A student on a low day who wants to be left alone",
    title: "A quiet corner",
    focus: [500, 480],
    zoom: 1.5,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: { seat: 15 }, note: "They skip the lounge and head for the back corner of the Nest.", say: { m: "cave", has: "separate corner" } },
          { wait: 5, say: { m: "sofa", has: "sideways" } },
          { go: { seat: 12 }, note: "Later they drop onto a bean bag in the Hideout.", say: { m: "beanbag", has: "sitting on the floor" } },
          { wait: 5, say: { m: "garden", has: "Greenery" }, note: "The plants are outside the glass, so there is something green to look at and nothing to look after." },
        ],
      },
    ],
  },
  {
    id: "occupied",
    tag: "A student who looks for a free place",
    title: "This place is occupied",
    focus: [480, 480],
    zoom: 1.6,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: [503, 440], note: "The Den is taken by two groups." },
          { wait: 4, say: { m: "places", has: "find another place" } },
          { go: { seat: 12 }, note: "They walk on to the Hideout. One place being full does not mean the room is full.", wait: 3 },
          { wait: 4, say: { m: "places", has: "wouldn’t mean the entire room" } },
        ],
      },
      { color: 0x3d7a8a, start: { seat: 5 }, beats: [{ wait: 60 }] },
      { color: 0x7a5aa6, start: { seat: 6 }, beats: [{ wait: 60 }] },
      { color: 0x5a9a5a, start: { seat: 7 }, beats: [{ wait: 60 }] },
      { color: 0xd6a23a, start: { seat: 8 }, beats: [{ wait: 60 }] },
      { color: 0x8a5a3a, start: { seat: 9 }, beats: [{ wait: 60 }] },
      { color: 0x4a4a8a, start: { seat: 10 }, beats: [{ wait: 60 }] },
    ],
  },
  {
    id: "group",
    tag: "Three friends who come to be together",
    title: "A group of three",
    focus: [540, 320],
    zoom: 1.3,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: { seat: 0 }, note: "Three friends come in and take the sofa." },
          { wait: 4, say: { m: "partition", has: "balance" } },
          { go: [450, 395], note: "One goes to the shelf.", say: { m: "shelf", has: "trinkets" } },
          { go: [445, 318], note: "Then to the whiteboard on the wall.", say: { m: "board", has: "things on the walls" } },
          { wait: 3 },
        ],
      },
      { color: 0x3d7a8a, start: DOOR, beats: [{ wait: 2 }, { go: { seat: 1 } }, { wait: 40 }] },
      { color: 0x7a5aa6, start: DOOR, beats: [{ wait: 4 }, { go: { seat: 2 } }, { wait: 40 }] },
    ],
  },
];
