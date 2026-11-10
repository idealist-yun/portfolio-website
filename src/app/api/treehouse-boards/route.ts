import { get, put } from "@vercel/blob";

export const dynamic = "force-dynamic";

const PATH = "treehouse-boards.json";
const IDS = ["n", "s", "door"];
const PREFIX = "data:image/png;base64,";

async function load(): Promise<Record<string, string>> {
  try {
    const res = await get(PATH, { access: "private", useCache: false });
    if (!res || !res.stream) return {};
    const data = JSON.parse(await new Response(res.stream).text());
    return data && typeof data === "object" ? (data as Record<string, string>) : {};
  } catch {
    return {};
  }
}

async function save(boards: Record<string, string>) {
  await put(PATH, JSON.stringify(boards), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
  });
}

export async function GET() {
  return Response.json({ boards: await load() }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.id !== "string" || !IDS.includes(body.id)) return Response.json({ error: "invalid id" }, { status: 400 });
  const image = typeof body.image === "string" ? body.image : "";
  if (image && (!image.startsWith(PREFIX) || image.length > 900_000)) return Response.json({ error: "invalid image" }, { status: 400 });
  const boards = await load();
  if (image) boards[body.id] = image;
  else delete boards[body.id];
  await save(boards);
  return Response.json({ ok: true });
}
