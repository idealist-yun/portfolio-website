// People stories for the Treehouse. Each person is anonymous and described by what they need.
// Every spoken line is a verbatim interview quote, looked up in RATIONALE by marker id and a phrase from the quote.
// The situations are built from what interviewees said; they are illustrations, not recorded events.
export type Beat = {
  go?: [number, number] | { seat: number }; // plan position, or a seat index from the scene's SEATS list
  wait?: number; // seconds to stay after arriving
  note?: string; // what happens
  why?: string; // why the person does it, or why the design makes it work
  say?: { m: string; has: string }; // an interview quote: marker id + a phrase inside it
};
export type StoryActor = { color: number; start: [number, number] | { seat: number }; beats: Beat[]; talk?: number }; // talk: how loudly they chat while walking or seated (0 to 1)
export type Story = {
  id: string;
  tag: string; // who, by feature
  title: string;
  situation: string; // the setting and what this person needs
  focus: [number, number]; // plan point the camera looks at
  zoom: number;
  actors: StoryActor[]; // actors[0] is the person whose story it is
};

const DOOR: [number, number] = [515, 150];
const IN: [number, number] = [515, 225];

export const STORIES: Story[] = [
  {
    id: "fishbowl",
    tag: "A student who feels watched when people walk past",
    title: "The fishbowl",
    situation: "Midday. The Clubhouse sits right next to the entrance, and people walk along the corridor all day. This student wants to sit and rest without being on show.",
    focus: [500, 220],
    zoom: 1.15,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          { go: IN },
          {
            go: { seat: 3 },
            note: "They cross the room and sit in the lounge chair at the far side, away from the corridor.",
            why: "Sitting where everyone can see you feels exposed, so they pick the spot with the most distance and a curved wall at their back.",
            say: { m: "sofa", has: "exposed" },
          },
          {
            wait: 5,
            note: "People keep walking past in the corridor.",
            why: "This is the traffic residents described: people walking by constantly, right next to the entrance.",
            say: { m: "film", has: "fishbowl" },
          },
          {
            wait: 5,
            note: "The glass is frosted, so passers-by see light and a blur, not a person.",
            why: "Frosting the existing glass keeps the daylight but removes the fishbowl.",
            say: { m: "film", has: "privacy" },
          },
        ],
      },
      { color: 0x3d7a8a, start: [150, 150], talk: 0.8, beats: [{ wait: 7 }, { go: [520, 150] }, { go: [620, 150] }] },
      { color: 0x7a5aa6, start: [180, 140], talk: 0.8, beats: [{ wait: 9 }, { go: [470, 140] }] },
    ],
  },
  {
    id: "sound",
    tag: "A student who cannot follow when many people talk at once",
    title: "When it gets loud",
    situation: "Late afternoon. This student likes to be around people but not in the middle of the noise. They start in the lively Clubhouse and need a way to get quieter without leaving the room.",
    focus: [540, 360],
    zoom: 1.55,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          {
            go: { seat: 0 },
            note: "They take the end of the sofa in the Clubhouse.",
            why: "They want company. The Clubhouse is the chatty place, so it is where they begin.",
            say: { m: "partition", has: "balance" },
          },
          { wait: 9 },
          {
            wait: 5,
            note: "Two friends arrive and sit next to them. The talking gets louder.",
            why: "When people talk over each other they cannot hear what anyone says. The curved fin wall soaks up some sound, but a sofa full of conversation is still loud.",
            say: { m: "fin", has: "talk over each other" },
          },
          {
            go: { seat: 5 },
            wait: 5,
            note: "They get up and move to a table in the Den.",
            why: "The Den is behind the plant wall and away from the traffic. It is the quiet study place, and it is only a few steps away, so they do not have to leave.",
            say: { m: "cave", has: "backspace" },
          },
          {
            wait: 4,
            note: "They are still in the same room as their friends, only in a calmer place.",
            why: "That is the point of the chatty and calm split: same room, different noise level.",
          },
        ],
      },
      { color: 0x3d7a8a, start: DOOR, talk: 1, beats: [{ wait: 6 }, { go: { seat: 1 } }, { wait: 30 }] },
      { color: 0x7a5aa6, start: DOOR, talk: 1, beats: [{ wait: 8 }, { go: { seat: 2 } }, { wait: 30 }] },
    ],
  },
  {
    id: "lowday",
    tag: "A student who is having a low day and does not want to be approached",
    title: "A quiet corner",
    situation: "Evening. This student comes in tired and does not want to talk, but also does not want to be alone in their room. They look for somewhere in the room where no one will look at them.",
    focus: [500, 480],
    zoom: 1.5,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          {
            go: { seat: 15 },
            note: "They walk past the Clubhouse and sit on the Nest sofa, tucked behind the fin wall.",
            why: "The Nest has a covered back and little traffic. They can be in the room without being seen from the door.",
            say: { m: "cave", has: "separate corner" },
          },
          {
            wait: 5,
            note: "They stay a while.",
            why: "A low-traffic corner is somewhere to step away to, without leaving the building.",
            say: { m: "cave", has: "backspace" },
          },
          {
            go: { seat: 12 },
            note: "Later they drop onto a bean bag in the Hideout.",
            why: "Something soft and low when they do not want a chair. Sitting on the floor is fine for them if there is something to lean on.",
            say: { m: "beanbag", has: "sitting on the floor" },
          },
          {
            wait: 5,
            note: "From the bean bag they look out at the garden.",
            why: "The plants are outside the glass: something green to look at and nothing to look after.",
            say: { m: "garden", has: "Greenery" },
          },
        ],
      },
    ],
  },
  {
    id: "occupied",
    tag: "A student who comes to study and finds the Den full",
    title: "This place is occupied",
    situation: "Exam week. This student comes looking for the quiet study place, and every seat in the Den is taken.",
    focus: [480, 480],
    zoom: 1.6,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          {
            go: [503, 458],
            note: "They come to the Den and find every seat taken.",
            why: "The Den is the quiet study place, so it is where they came for.",
          },
          {
            wait: 4,
            note: "They do not give up and leave.",
            why: "In one big open room, a full room means nowhere to go. Here they can simply look for another place.",
            say: { m: "places", has: "find another place" },
          },
          {
            go: { seat: 12 },
            wait: 3,
            note: "They walk on to the Hideout and sit down.",
            why: "One place being full does not mean the whole room is full.",
          },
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
    tag: "Three friends who come to spend time together",
    title: "A group of three",
    situation: "Saturday afternoon. Three friends arrive together. They want to sit close, have something to do, and not need to book or move a table.",
    focus: [540, 320],
    zoom: 1.3,
    actors: [
      {
        color: 0xc8431f,
        start: DOOR,
        beats: [
          {
            go: { seat: 0 },
            note: "The three of them take the Clubhouse sofa together.",
            why: "The sofa seats three. Residents described groups of about one to three people as the size a place should hold.",
            say: { m: "places", has: "one to three people" },
          },
          {
            go: [450, 395],
            note: "One of them goes to the shelf.",
            why: "Games, sketchbooks and pencils give the group something to do, so being there is not only sitting.",
            say: { m: "shelf", has: "trinkets" },
          },
          {
            go: [445, 318],
            note: "Then to the whiteboard on the wall to leave a note.",
            why: "Something on the walls to look at and think with.",
            say: { m: "board", has: "things on the walls" },
          },
          { wait: 3 },
        ],
      },
      { color: 0x3d7a8a, start: DOOR, talk: 0.7, beats: [{ wait: 2 }, { go: { seat: 1 } }, { wait: 40 }] },
      { color: 0x7a5aa6, start: DOOR, talk: 0.7, beats: [{ wait: 4 }, { go: { seat: 2 } }, { wait: 40 }] },
    ],
  },
];
