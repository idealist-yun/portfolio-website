// Why each part of the Treehouse looks the way it does. Quotes are verbatim from the Gregory Greenhouse interviews.
export type Quote = { text: string; who: string };
export type Rationale = {
  id: string;
  title: string;
  why: string;
  at: [number, number]; // plan position (1 unit = 2 cm)
  h: number; // marker height in metres
  quotes: Quote[];
};

const E = "Ella, neurodivergent student, 10/14";
const N = "Tanisha, senior, 10/18";
const J = "James, Gregory RA, 10/23";
const C = "Carol, second-year, 10/23";
const K = "Can, Gregory sophomore, 10/25";

export const RATIONALE: Rationale[] = [
  {
    id: "name",
    title: "A new name, and a sign for each place",
    why: "Residents could not say what the Greenhouse was for, so the space and each place in it get a name that says what you do there.",
    at: [515, 194], h: 2.0,
    quotes: [
      { text: "“What the hell am I supposed to do in the Greenhouse?”", who: J },
      { text: "The name is misleading.", who: J },
    ],
  },
  {
    id: "film",
    title: "Frosted film on the glass partition",
    why: "People walking past and the guard can see in. Frosting the existing glass keeps the light and removes the fishbowl.",
    at: [620, 197], h: 1.6,
    quotes: [
      { text: "to avoid that fishbowl effect, because you're right next to entrance, and there's people walking by constantly, maybe, like, frosting out that glass", who: E },
      { text: "There’s basically no privacy.", who: C },
    ],
  },
  {
    id: "hedge",
    title: "A tall hedge outside the glass",
    why: "The hedge screens the glass from the path, so sitting by the windows does not mean meeting a stranger’s eyes.",
    at: [640, 690], h: 1.4,
    quotes: [{ text: "You can accidentally make eye contact with them or with anyone walking past.", who: C }],
  },
  {
    id: "plants",
    title: "Plants stay outside the glass",
    why: "Indoor plants need someone to look after them. Outside, nature does it, and the plants stay a view.",
    at: [450, 600], h: 0.7,
    quotes: [
      { text: "if it's not gonna be taken care of, there's just a dead plant. It does start to smell.", who: E },
      { text: "they can just exist as more visual things as well", who: E },
    ],
  },
  {
    id: "plantwall",
    title: "A plant wall in the opening",
    why: "A botanical or faux wall gives the green without the upkeep.",
    at: [506, 447], h: 1.3,
    quotes: [{ text: "unless there's someone who's, like, actually dedicated to taking care of the plants", who: E }],
  },
  {
    id: "fin",
    title: "A curved acoustic fin wall",
    why: "Slats of sound-absorbing material soften echo and talk, and give the Campfire a back.",
    at: [676, 300], h: 1.6,
    quotes: [
      { text: "maybe something on the wall to kind of absorb that sound more", who: E },
      { text: "When people talk over each other, I basically can’t hear what anyone is saying.", who: C },
    ],
  },
  {
    id: "ac",
    title: "The A/C unit sits behind the fin wall",
    why: "The humming unit stays where it is, with an absorbing wall between it and the seats.",
    at: [676, 408], h: 0.9,
    quotes: [
      { text: "I remember there being something in the corner making this constant humming sound.", who: C },
      { text: "I really didn’t like that sound.", who: C },
    ],
  },
  {
    id: "shape",
    title: "Curved, pebble-shaped tables",
    why: "Soft, irregular shapes feel homey, and each seat gets a surface within reach.",
    at: [598, 330], h: 0.8,
    quotes: [
      { text: "If I can look at a shape and know exactly how to describe it in two seconds, I think it's too simple.", who: N },
      { text: "I would honestly maybe give the couch a little table, too.", who: E },
    ],
  },
  {
    id: "sofa",
    title: "The sofa turns sideways, with its back covered",
    why: "Facing the door puts you on watch. A sofa angled away, backed by the fin wall, lets you sit without being on display.",
    at: [640, 331], h: 1.1,
    quotes: [
      { text: "I almost want to say, like, make it sideways. more so than facing the door or back to the door.", who: E },
      { text: "If a space is too empty and too open, it can actually make sitting there feel more exposed.", who: C },
    ],
  },
  {
    id: "places",
    title: "Four places instead of one open room",
    why: "Campfire, Pond, Hidden Forest and Cave let someone use one place even when another is taken.",
    at: [547, 447], h: 1.2,
    quotes: [
      { text: "if each area were slightly separated, seeing someone in one zone wouldn’t mean the entire room was occupied.", who: C },
      { text: "I think that if there's a social space, it could kind of be subdivided into different spaces.", who: E },
    ],
  },
  {
    id: "cave",
    title: "The Cave and the Hidden Forest are quieter corners",
    why: "Low-traffic places with a covered back give people somewhere to step away to.",
    at: [640, 520], h: 1.1,
    quotes: [
      { text: "possibly some more in that, like, backspace where, like, there's probably not gonna be a lot of traffic", who: E },
      { text: "I might go sit in a separate corner.", who: C },
    ],
  },
  {
    id: "beanbag",
    title: "Bean bags close to the floor",
    why: "A low, soft option for people who do not want a chair, in the Pond.",
    at: [360, 513], h: 0.7,
    quotes: [
      { text: "Don't dislike sitting on the floor.", who: E },
      { text: "maybe put it next to something where you could lean", who: E },
    ],
  },
  {
    id: "lounge",
    title: "Lounge chairs with arms",
    why: "Chairs you can settle into, around the Campfire rug.",
    at: [600, 280], h: 1.1,
    quotes: [{ text: "most of the chairs don't have arms", who: E }],
  },
  {
    id: "tables",
    title: "Work tables in the Hidden Forest",
    why: "Two tables with room around them, so studying has somewhere to happen.",
    at: [503, 512], h: 1.0,
    quotes: [
      { text: "As long as people have something to put their laptop on, they’re willing to sit there.", who: J },
      { text: "Maybe the Greenhouse could be rearranged so that both tables have more open space around them.", who: K },
    ],
  },
  {
    id: "shelf",
    title: "An open shelf of games, sketchbooks and pencils",
    why: "Something to do together is a reason to come, and a reason to stay.",
    at: [420, 395], h: 1.4,
    quotes: [
      { text: "have, like, another shelf with, like, more books, or, like, board games, or, I don't know, craft supplies", who: E },
      { text: "Books, candles, little magazines, little trinkets. Just things that you can bounce your mind back and forth between.", who: N },
    ],
  },
  {
    id: "board",
    title: "Whiteboards on the wall and on the kitchen door",
    why: "Anyone can write or draw, and leave a mark that says someone was here.",
    at: [413, 230], h: 1.6,
    quotes: [
      { text: "So maybe if you move this seating thing, you can put the communal, like, whiteboard, blackboard, whatever.", who: E },
      { text: "I also like having things on the walls because it gives you something to stare at when you’re thinking. It could be art, words, anything.", who: K },
    ],
  },
  {
    id: "kitchen",
    title: "The kitchen opens to the Campfire by a sliding door",
    why: "The kitchen is as big as the seating area. Opening it up brings people in.",
    at: [410, 254], h: 1.5,
    quotes: [
      { text: "If you actually incorporated the kitchen into how the Greenhouse functions, it almost doubles the usable social space.", who: J },
      { text: "making sure that there's like a hood, um, above the range", who: E },
    ],
  },
  {
    id: "sun",
    title: "Light you can step out of",
    why: "Sun comes through the roof and the fin wall breaks it into stripes, so there are bright spots and shaded ones to choose from.",
    at: [560, 480], h: 2.7,
    quotes: [
      { text: "take pictures at 9 AM, 12, 3 PM, and then 6 PM, something like that, to just see how the light falls and works with the space", who: E },
      { text: "If the sun is hitting your laptop, you can’t see anything.", who: C },
      { text: "as long as I can adjust myself", who: N },
    ],
  },
  {
    id: "garden",
    title: "A garden outside the Cave",
    why: "Greenery and a reason to come by: residents can tend it.",
    at: [700, 620], h: 0.9,
    quotes: [
      { text: "Greenery, definitely.", who: K },
      { text: "People forget because they have no reason to come here.", who: J },
    ],
  },
];
