import { get, put } from "@vercel/blob";

export const dynamic = "force-dynamic";

const PUBLIC_PATH = "treehouse-notes.json";
// the hidden budget-options page keeps its notes apart from the public page
const OPTIONS_PATH = "treehouse-options-notes.json";
const pathFor = (req: Request) => (new URL(req.url).searchParams.get("set") === "options" ? OPTIONS_PATH : PUBLIC_PATH);
const MAX_NOTES = 1000;

type Note = {
  id: number;
  text: string;
  done?: boolean;
  author?: string;
  wx: number; wy: number; wz: number;
  zone: string;
  plan: [number, number];
  date: string;
  time: string;
  cam: { pos: number[]; target: number[] };
};

async function load(PATH: string): Promise<Note[]> {
  try {
    const res = await get(PATH, { access: "private", useCache: false });
    if (!res || !res.stream) return [];
    const text = await new Response(res.stream).text();
    const data = JSON.parse(text);
    return Array.isArray(data) ? (data as Note[]) : [];
  } catch {
    return [];
  }
}

async function save(PATH: string, notes: Note[]) {
  await put(PATH, JSON.stringify(notes), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
  });
}

const num = (v: unknown) => typeof v === "number" && Number.isFinite(v);
const nums = (v: unknown): v is number[] => Array.isArray(v) && v.length === 3 && v.every(num);

function clean(raw: unknown): Note | null {
  const n = raw as Partial<Note> | null;
  if (!n || typeof n.text !== "string") return null;
  const text = n.text.trim().slice(0, 1000);
  if (!text || !num(n.wx) || !num(n.wy) || !num(n.wz) || !num(n.id)) return null;
  if (!Array.isArray(n.plan) || n.plan.length !== 2 || !n.plan.every(num)) return null;
  if (!n.cam || !nums(n.cam.pos) || !nums(n.cam.target)) return null;
  return {
    id: n.id as number,
    text,
    done: !!n.done,
    author: typeof n.author === "string" ? n.author.trim().slice(0, 40) : "",
    wx: n.wx as number, wy: n.wy as number, wz: n.wz as number,
    zone: String(n.zone ?? "").slice(0, 40),
    plan: [n.plan[0], n.plan[1]],
    date: String(n.date ?? "").slice(0, 20),
    time: String(n.time ?? "").slice(0, 20),
    cam: { pos: n.cam.pos, target: n.cam.target },
  };
}

export async function GET(req: Request) {
  return Response.json({ notes: await load(pathFor(req)) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const note = clean(body?.note);
  if (!note) return Response.json({ error: "invalid note" }, { status: 400 });
  const notes = await load(pathFor(req));
  if (notes.length >= MAX_NOTES) return Response.json({ error: "too many notes" }, { status: 429 });
  if (!notes.some((x) => x.id === note.id)) notes.push(note);
  await save(pathFor(req), notes);
  return Response.json({ notes });
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !num(body.id)) return Response.json({ error: "invalid" }, { status: 400 });
  const notes = await load(pathFor(req));
  const n = notes.find((x) => x.id === body.id);
  if (!n) return Response.json({ notes });
  if (typeof body.text === "string" && body.text.trim()) n.text = body.text.trim().slice(0, 1000);
  if (typeof body.done === "boolean") n.done = body.done;
  await save(pathFor(req), notes);
  return Response.json({ notes });
}

export async function DELETE(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isFinite(id)) return Response.json({ error: "invalid" }, { status: 400 });
  const notes = (await load(pathFor(req))).filter((x) => x.id !== id);
  await save(pathFor(req), notes);
  return Response.json({ notes });
}
