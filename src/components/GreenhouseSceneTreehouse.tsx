"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RATIONALE } from "@/data/treehouseRationale";
import { STORIES, type Beat } from "@/data/treehouseStories";
import { TreehouseAudio, type Speaker } from "@/lib/treehouseAudio";

/*
 * The final design for the Gregory College House Greenhouse, renamed the Treehouse.
 * Built from the team's v5 plan layout on the same shell as the As-Is and To-Be models.
 * Proportions are approximate and the model is not to scale. Sun positions use the
 * NOAA solar equations for Philadelphia; the building's compass orientation is an
 * assumption until it is checked on site.
 */

const S = 0.02; // metres per plan unit
const CX = 352;
const CZ = 237;

type Zone = { name: string; x: number; y: number; h: number; sub?: string };
const ZONES: Zone[] = [
  { name: "Clubhouse", x: 530, y: 280, h: 2.5 },
  { name: "Den", x: 503, y: 513, h: 1.9 },
  { name: "Hideout", x: 357, y: 513, h: 1.9 },
  { name: "Nest", x: 640, y: 520, h: 1.9 },
  { name: "Kitchen", x: 230, y: 275, h: 1.8 },
];

const VIEWS: Record<string, { label: string; target: [number, number, number]; pos: [number, number, number] }> = {
  overview: { label: "Overview", target: [1.2, 0.2, 2.4], pos: [1.2, 13.5, 19] },
  campfire: { label: "Clubhouse", target: [4.0, 0.4, 1.8], pos: [2.2, 6.5, 8.5] },
  whiteboard: { label: "Whiteboards", target: [1.2, 1.4, 0.9], pos: [4.6, 1.8, 1.0] },
  forest: { label: "Den", target: [3.0, 0.3, 5.5], pos: [3.0, 5, 10] },
  pond: { label: "Hideout", target: [0.1, 0.2, 5.5], pos: [0.1, 5, 10] },
  cave: { label: "Nest", target: [5.8, 0.3, 5.5], pos: [5.8, 5, 10] },
};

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
function zoneAt(px: number, py: number) {
  if (py < 197) return "Aisle / entrance";
  if (py <= 352) return px >= 325 ? "Clubhouse" : "Kitchen";
  if (px < 325) return "Hideout";
  if (px < 520) return "Den";
  return "Nest";
}
const AUTHOR_KEY = "treehouse-author";

const DATES = [
  { id: "2026-12-21", label: "Dec 21" },
  { id: "2026-03-20", label: "Mar 20" },
  { id: "2026-06-21", label: "Jun 21" },
  { id: "2026-09-22", label: "Sep 22" },
];

function toWorld(px: number, py: number): [number, number] {
  return [(px - CX) * S, (py - CZ) * S];
}

const LAT = 39.9519;
const LON = -75.2025;
function dstOn(y: number, m: number, d: number) {
  const nth = (mm: number, wd: number, n: number) => {
    let c = 0;
    for (let dd = 1; dd <= 31; dd++) {
      const t = new Date(y, mm, dd);
      if (t.getMonth() !== mm) break;
      if (t.getDay() === wd && ++c === n) return dd;
    }
    return 1;
  };
  const a = new Date(y, m - 1, d), s = new Date(y, 2, nth(2, 0, 2)), e = new Date(y, 10, nth(10, 0, 1));
  return a >= s && a < e;
}
function sunPos(dateStr: string, minutes: number) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const tz = dstOn(y, m, d) ? -4 : -5;
  const doy = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
  const hour = minutes / 60;
  const g = ((2 * Math.PI) / 365) * (doy - 1 + (hour - 12) / 24);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const tst = minutes + eq + 4 * LON - 60 * tz;
  const H = ((tst / 4 - 180) * Math.PI) / 180, phi = (LAT * Math.PI) / 180;
  const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
  let az = (Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) * 180) / Math.PI + 180;
  az = ((az % 360) + 360) % 360;
  return { alt: (alt * 180) / Math.PI, az };
}
const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const clock = (mn: number) => {
  const h = Math.floor(mn / 60), m = mn % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export default function GreenhouseSceneTreehouse({ embed = false }: { embed?: boolean } = {}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const zoneRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sunApi = useRef<{ set: (d: string, m: number) => void } | null>(null);
  const viewApi = useRef<{ go: (k: string) => void; flyTo: (t: number[], p: number[]) => void } | null>(null);
  const markerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [sel, setSel] = useState<number | null>(null);
  const [why, setWhy] = useState(false);
  const selRef = useRef<number | null>(null);
  useEffect(() => { selRef.current = sel; }, [sel]);
  const [view, setView] = useState("overview");
  const [walking, setWalking] = useState(false);
  const [locked, setLocked] = useState(false);
  const [hint, setHint] = useState<"sit" | "stand" | "curtain-close" | "curtain-open" | "door-close" | "door-open" | "ent-close" | "ent-open" | "vac-on" | "vac-off" | "guard" | null>(null);
  const [, setDoorOpen] = useState(true);
  const [drawHint, setDrawHint] = useState(false);
  const reviewRef = useRef(false);
  const youRef = useRef<HTMLDivElement | null>(null);
  const avatarApi = useRef<{ start: () => void; stop: () => void; sit: () => void; door: () => void; press: (k: string, down: boolean) => void } | null>(null);
  const [drawOn, setDrawOn] = useState(false);
  const [brush, setBrush] = useState({ color: "#222222", size: 7, eraser: false, sticky: false, note: "#ffe38a" });
  const drawRef = useRef({ on: false, color: "#222222", size: 7, eraser: false, sticky: false, note: "#ffe38a" });
  const [stickyAt, setStickyAt] = useState<{ sx: number; sy: number } | null>(null);
  const [stickyText, setStickyText] = useState("");
  useEffect(() => { drawRef.current = { on: drawOn, ...brush }; }, [drawOn, brush]);
  const pickMarker = (i: number | null) => {
    setSel(i);
    if (i === null) return;
    const m = RATIONALE[i];
    const [mx, mz] = [(m.at[0] - CX) * S, (m.at[1] - CZ) * S];
    const ty = Math.min(1.3, Math.max(0.4, m.h * 0.7));
    viewApi.current?.flyTo([mx, ty, mz], [mx + 2.6, 3.2 + m.h * 0.4, mz + 3.8]);
  };
  const boardApi = useRef<{ load: () => void; clear: () => void; place: (text: string, color: string) => void; cancel: () => void } | null>(null);
  const [review, setReview] = useState(false);
  const [dots, setDots] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const f = () => setFull(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  const toggleFull = () => {
    try {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void rootRef.current?.requestFullscreen();
    } catch {}
  };
  const [sound, setSound] = useState(false);
  const audioRef = useRef<TreehouseAudio | null>(null);
  const [guardSay, setGuardSay] = useState<string | null>(null);
  const toggleSound = () => {
    audioRef.current ??= new TreehouseAudio();
    void audioRef.current.setOn(!sound);
    setSound(!sound);
  };
  useEffect(() => () => { audioRef.current?.dispose(); audioRef.current = null; }, []);
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [storyId, setStoryId] = useState<string | null>(null);
  const [cap, setCap] = useState<{ note: string; why: string; text: string; who: string; move: string } | null>(null);
  const [storyDone, setStoryDone] = useState(false);
  const storyApi = useRef<{ play: (id: string) => void; stop: () => void } | null>(null);
  useEffect(() => { reviewRef.current = review; }, [review]);
  const [commenting, setCommenting] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [draft, setDraft] = useState<{ wx: number; wy: number; wz: number; sx: number; sy: number; cam: Note["cam"] } | null>(null);
  const [draftText, setDraftText] = useState("");
  const [copied, setCopied] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const openNote = (n: Note) => { setDraft(null); setEditId(n.id); setEditText(n.text); };
  const notesRef = useRef<Note[]>([]);
  const pinRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const commentingRef = useRef(false);
  const dateRef = useRef(0);
  const minRef = useRef(870);
  useEffect(() => { commentingRef.current = commenting; }, [commenting]);
  useEffect(() => { notesRef.current = notes; }, [notes]);
  const api = "/api/treehouse-notes";
  const pull = async () => {
    try {
      const r = await fetch(api, { cache: "no-store" });
      if (!r.ok) return;
      const d = (await r.json()) as { notes?: Note[] };
      if (Array.isArray(d.notes)) setNotes(d.notes);
    } catch {}
  };
  useEffect(() => {
    // the review tools show on localhost, or when ?review is in the address (shared notes, saved online)
    const t = window.setTimeout(() => {
      try {
        const local = ["localhost", "127.0.0.1"].includes(window.location.hostname);
        if (local || new URLSearchParams(window.location.search).has("review")) {
          setReview(true);
          void pull();
        }
      } catch {}
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!review) return;
    const id = window.setInterval(() => { if (!document.hidden) void pull(); }, 20000);
    return () => window.clearInterval(id);
  }, [review]);
  useEffect(() => {
    const t = window.setTimeout(() => boardApi.current?.load(), 600);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!review) return;
    boardApi.current?.load();
    const id = window.setInterval(() => { if (!document.hidden && !drawRef.current.on) boardApi.current?.load(); }, 30000);
    return () => window.clearInterval(id);
  }, [review]);
  const send = async (method: string, body?: unknown, query = "") => {
    try {
      const r = await fetch(api + query, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
      if (r.ok) { const d = (await r.json()) as { notes?: Note[] }; if (Array.isArray(d.notes)) setNotes(d.notes); }
    } catch {}
  };
  const authorName = () => {
    try {
      let a = window.localStorage.getItem(AUTHOR_KEY) || "";
      if (!a) {
        a = (window.prompt("Your name (shown next to your comments)") || "").trim().slice(0, 40);
        if (a) window.localStorage.setItem(AUTHOR_KEY, a);
      }
      return a;
    } catch { return ""; }
  };
  const addNote = (n: Note) => { setNotes((cur) => [...cur, n]); void send("POST", { note: n }); };
  const editNote = (id: number, patch: { text?: string; done?: boolean }) => {
    setNotes((cur) => cur.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    void send("PATCH", { id, ...patch });
  };
  const removeNote = (id: number) => { setNotes((cur) => cur.filter((x) => x.id !== id)); void send("DELETE", undefined, `?id=${id}`); };
  const [dateIdx, setDateIdx] = useState(0);
  const [minutes, setMinutes] = useState(14 * 60 + 30);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { dateRef.current = dateIdx; minRef.current = minutes; }, [dateIdx, minutes]);
  const [names, setNames] = useState(true);
  const namesRef = useRef(true);
  useEffect(() => { namesRef.current = names; }, [names]);

  useEffect(() => {
    sunApi.current?.set(DATES[dateIdx].id, minutes);
  }, [dateIdx, minutes]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setMinutes((m) => (m >= 20 * 60 ? 7 * 60 : m + 6)), 70);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
    camera.position.set(1.2, 13.5, 19);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 3;
    controls.maxDistance = 60;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.target.set(1.2, 0.2, 2.4);

    // ---------- light ----------
    const hemi = new THREE.HemisphereLight(0xfff6e6, 0xd8cfb8, 1.0);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffffff, 2.1);
    sun.position.set(-6, 14, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 4096);
    sun.shadow.bias = -0.0003;
    sun.shadow.normalBias = 0.012;
    scene.add(sun);


    // ---------- helpers ----------
    const mats = new Map<number, THREE.MeshStandardMaterial>();
    const mat = (c: number, rough = 0.85) => {
      const k = c * 10 + Math.round(rough * 10);
      let m = mats.get(k);
      if (!m) {
        m = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0 });
        mats.set(k, m);
      }
      return m;
    };
    const disposables: { dispose: () => void }[] = [];
    let guardHead: THREE.Group | null = null;

    const rect = (
      x0: number, y0: number, x1: number, y1: number,
      h: number, color: number, base = 0, rough = 0.85, cast = true,
    ) => {
      const [wx0, wz0] = toWorld(x0, y0);
      const [wx1, wz1] = toWorld(x1, y1);
      const g = new THREE.BoxGeometry(wx1 - wx0, h, wz1 - wz0);
      disposables.push(g);
      const m = new THREE.Mesh(g, mat(color, rough));
      m.position.set((wx0 + wx1) / 2, base + h / 2, (wz0 + wz1) / 2);
      m.castShadow = cast;
      m.receiveShadow = true;
      scene.add(m);
      return m;
    };




    // small helpers: a box centred on a plan position, sizes in metres
    const bx = (w: number, h: number, d: number, color: number, px: number, py: number, y0 = 0, rough = 0.7, rotY = 0, cast = true) => {
      const [wx, wz] = toWorld(px, py);
      const g = new THREE.BoxGeometry(w, h, d);
      disposables.push(g);
      const m = new THREE.Mesh(g, mat(color, rough));
      m.position.set(wx, y0 + h / 2, wz);
      m.rotation.y = rotY;
      m.castShadow = cast;
      m.receiveShadow = true;
      scene.add(m);
      return m;
    };
    const cy = (r: number, h: number, color: number, px: number, py: number, y0 = 0, rough = 0.7, seg = 20) => {
      const [wx, wz] = toWorld(px, py);
      const g = new THREE.CylinderGeometry(r, r, h, seg);
      disposables.push(g);
      const m = new THREE.Mesh(g, mat(color, rough));
      m.position.set(wx, y0 + h / 2, wz);
      m.castShadow = true;
      scene.add(m);
      return m;
    };
    // the red stacking chairs (IMG_9214): moulded shell, slightly raked back, slim light legs
    const chair = (px: number, py: number, rot: number) => {
      const [wx, wz] = toWorld(px, py);
      const grp = new THREE.Group();
      const red = mat(0xe03a2a, 0.45);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.045, 0.44), red);
      seat.position.y = 0.46;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.04), red);
      back.position.set(0, 0.68, -0.21);
      back.rotation.x = -0.14;
      const lumbar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.05), red);
      lumbar.position.set(0, 0.5, -0.2);
      grp.add(seat, back, lumbar);
      for (const [lx, lz, tilt] of [[-0.18, -0.18, 0.06], [0.18, -0.18, -0.06], [-0.19, 0.19, 0.05], [0.19, 0.19, -0.05]] as [number, number, number][]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.01, 0.46, 6), mat(0xc9ccd0, 0.35));
        leg.position.set(lx, 0.23, lz);
        leg.rotation.z = tilt;
        grp.add(leg);
      }
      grp.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
      grp.position.set(wx, 0, wz);
      grp.rotation.y = rot;
      scene.add(grp);
    };



    // ---------- ground & base slab ----------
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(40, 64),
      new THREE.MeshStandardMaterial({ color: 0xf3eee2, roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.21;
    ground.receiveShadow = true;
    scene.add(ground);
    rect(14, 28, 692, 447, 0.2, 0xe7dfcc, -0.2, 1, false);
    rect(305, 447, 692, 534.5, 0.2, 0xe7dfcc, -0.2, 1, false);
    rect(514, -58, 692, 28, 0.2, 0xe7dfcc, -0.2, 1, false);
    rect(347.5, 534.5, 692, 583, 0.2, 0xe7dfcc, -0.2, 1, false);

    // ---------- floors by zone ----------
    const floor = (x0: number, y0: number, x1: number, y1: number, c: number) =>
      rect(x0, y0, x1, y1, 0.04, c, 0, 0.95, false);
    floor(519, -54, 685, 97, 0xbfdcae); // entrance (stretched north into a lobby with two door sets)
    floor(20, 95, 685, 197, 0xf1c867); // aisle
    floor(105, 197, 410, 421, 0xf2c3a8); // kitchen, 6.1 x 4.5 m: wider walkways
    floor(410, 197, 685, 447, 0xa9d0ea); // Campfire (social room), 5.5 x 5.0 m
    floor(410, 447, 685, 577, 0xa6cadc); // glass room, 2.6 m deep: Hidden Forest and Cave
    floor(305, 447, 410, 534.5, 0xcfe8f6); // Pond
    floor(347.5, 534.5, 410, 577, 0xcfe8f6); // (south-west corner notched by one glass bay)

    // ---------- walls (low cutaway, so the plan stays readable) ----------
    const wallMeshes: { m: THREE.Mesh; h: number }[] = [];
    const wallHung: { m: THREE.Mesh; low: number; high: number }[] = []; // things hung on the walls follow them up and down
    const wall = (x0: number, y0: number, x1: number, y1: number, h = 1.15) => {
      const m = rect(x0, y0, x1, y1, h, 0xf8f4e8, 0.04, 0.9);
      wallMeshes.push({ m, h });
      return m;
    };
    const T = 5;
    wall(18, 94 - T, 362, 98); // aisle north, up to the food elevator
    wall(420, 94 - T, 455, 98); // aisle north, between the elevator and the emergency exit door
    wall(495, 94 - T, 520, 98); // aisle north, past the emergency exit door
    wall(18, 94 - T, 18 + T, 197); // west (aisle, kitchen and the rooms south of it)
    wall(685, -54, 685 + T, 197); // east (lobby and aisle side); the social table side is the mosaic wall below
    wall(105, 195, 125, 199); // aisle / kitchen
    wall(162, 195, 410, 199);
    // aisle / social table: glass partition with a double glass door (below)
    wall(103, 197, 108, 423); // kitchen west wall
    wall(103, 419, 410, 423); // kitchen south wall
    wall(305, 445, 410, 449, 2.3); // grey back wall of the Pond
    // kitchen / Campfire wall (x 410), with the sliding door between y 330 and 375
    wall(410, 197, 414, 232, 2.3);
    wall(410, 276, 414, 447, 2.3);
    rect(408, 229, 416, 232, 2.0, 0xc79a66, 0, 0.7); // door jambs
    rect(408, 276, 416, 279, 2.0, 0xc79a66, 0, 0.7);

    // ---------- glass roof and curtain walls: hidden space + Greenhouse ----------
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xcfe9f2, transparent: true, opacity: 0.28, roughness: 0.05,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const frameMat = new THREE.MeshBasicMaterial({ color: 0x1d1b18, transparent: true, opacity: 0.38 });
    const frostMat = new THREE.MeshStandardMaterial({ color: 0xeef2ee, roughness: 0.9, transparent: true, opacity: 0.74, side: THREE.DoubleSide, depthWrite: false });
    disposables.push(frostMat);
    const [gx0, gz0] = toWorld(305, 447); // the glass ends here; nothing is built west of it
    const [gx1, gz1] = toWorld(685, 577);
    const gw = gx1 - gx0;
    const gd = gz1 - gz0;
    const eave = 2.2;
    const ridge = 3.2;
    const roofH = (z: number) => ridge - ((ridge - eave) * (z - gz0)) / gd;
    const nx = 9;
    const BAY = gw / nx; // one glass bay
    const NOTCH = BAY; // the south-west corner of the hidden space is cut back by one glass bay
    // the south-west corner of the hidden space is notched by one bay in both directions
    const nxm = gx0 + NOTCH;
    const nzm = gz1 - NOTCH;

    const glassWall = (w: number, h: number) => {
      const g = new THREE.PlaneGeometry(w, h);
      disposables.push(g);
      return new THREE.Mesh(g, glassMat);
    };
    // glass pane along z whose top follows the sloping roof (local x runs north from the south end)
    const glassSlope = (len: number, hSouth: number, hNorth: number) => {
      const sh = new THREE.Shape();
      sh.moveTo(0, 0);
      sh.lineTo(len, 0);
      sh.lineTo(len, hNorth);
      sh.lineTo(0, hSouth);
      sh.closePath();
      const g = new THREE.ShapeGeometry(sh);
      disposables.push(g);
      const m = new THREE.Mesh(g, glassMat);
      m.rotation.y = Math.PI / 2;
      return m;
    };
    const postAt = (x: number, z: number, h: number) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.06), frameMat);
      post.position.set(x, h / 2, z);
      scene.add(post);
    };

    // roof: two pieces, so the notch is cut out of the glass roof as well
    const roofPiece = (x0: number, x1: number, z0: number, z1: number) => {
      const h0 = roofH(z0);
      const h1 = roofH(z1);
      const d = z1 - z0;
      const len = Math.hypot(d, h0 - h1);
      const tilt = Math.atan2(h0 - h1, d);
      const geo = new THREE.PlaneGeometry(x1 - x0, len);
      disposables.push(geo);
      const m = new THREE.Mesh(geo, glassMat);
      m.rotation.x = -Math.PI / 2 + tilt;
      m.position.set((x0 + x1) / 2, (h0 + h1) / 2, (z0 + z1) / 2);
      scene.add(m);
      return { len, tilt, h0, h1 };
    };
    roofPiece(gx0, nxm, gz0, nzm);
    roofPiece(nxm, gx1, gz0, gz1);
    // ribs along the slope
    for (let i = 0; i <= nx; i++) {
      const x = gx0 + BAY * i;
      const zEnd = i === 0 ? nzm : gz1;
      const h0 = roofH(gz0);
      const h1 = roofH(zEnd);
      const len = Math.hypot(zEnd - gz0, h0 - h1);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, len), frameMat);
      bar.position.set(x, (h0 + h1) / 2, (gz0 + zEnd) / 2);
      bar.rotation.x = Math.atan2(h0 - h1, zEnd - gz0);
      scene.add(bar);
    }
    // cross bars
    for (let j = 0; j <= 2; j++) {
      const z = gz0 + (gd * j) / 2;
      const xs = z <= nzm + 0.001 ? gx0 : nxm;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(gx1 - xs, 0.035, 0.035), frameMat);
      bar.position.set((xs + gx1) / 2, roofH(z), z);
      scene.add(bar);
    }
    // south glass (from the notch to the east end)
    const south = glassWall(gx1 - nxm, eave);
    south.position.set((nxm + gx1) / 2, eave / 2, gz1);
    scene.add(south);
    for (let i = 1; i <= nx; i++) postAt(gx0 + BAY * i, gz1, eave);
    // east glass
    const east = glassSlope(gd, eave, ridge);
    east.position.set(gx1, 0, gz1);
    scene.add(east);
    for (let j = 0; j <= 3; j++) {
      const z = gz0 + (gd * j) / 3;
      postAt(gx1, z, roofH(z));
    }
    // west glass (north of the notch)
    const west = glassSlope(nzm - gz0, roofH(nzm), ridge);
    west.position.set(gx0, 0, nzm);
    scene.add(west);
    for (let j = 0; j <= 3; j++) {
      const z = gz0 + ((nzm - gz0) * j) / 3;
      postAt(gx0, z, roofH(z));
    }
    // frosted panel at the north end of the west glass, next to the grey wall (IMG_9215, IMG_9617)
    {
      const fg = new THREE.PlaneGeometry(BAY - 0.05, 2.1);
      const fm = new THREE.MeshStandardMaterial({ color: 0xf4f6f4, roughness: 0.9, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
      disposables.push(fg, fm);
      const fp = new THREE.Mesh(fg, fm);
      fp.rotation.y = Math.PI / 2;
      fp.position.set(gx0 + 0.015, 0.4 + 1.05, gz0 + BAY / 2);
      scene.add(fp);
    }
    // the notch: a step glass facing south, then a pane facing west
    const step = glassWall(NOTCH, roofH(nzm));
    step.position.set((gx0 + nxm) / 2, roofH(nzm) / 2, nzm);
    scene.add(step);
    const inner = glassSlope(NOTCH, eave, roofH(nzm));
    inner.position.set(nxm, 0, gz1);
    scene.add(inner);
    postAt(nxm, nzm, roofH(nzm));
    postAt(nxm, gz1, eave);

    const woodFrame = new THREE.MeshStandardMaterial({ color: 0xc79a66, roughness: 0.6 });
    const entrance: { leaf: THREE.Group | null } = { leaf: null };
    // aisle / social table: the whole partition is glass, with a double glass door
    {
      const DOOR0 = 470; // the double door spans two glass bays, one leaf per bay
      const DOOR1 = 560;
      const span = (x0: number, x1: number, n: number) => {
        const [wx0, bz] = toWorld(x0, 197);
        const [wx1] = toWorld(x1, 197);
        const pane = glassWall(wx1 - wx0, eave);
        (pane as THREE.Mesh).material = frostMat; // translucent film on the existing glass
        pane.position.set((wx0 + wx1) / 2, eave / 2, bz);
        scene.add(pane);
        for (let i = 0; i <= n; i++) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, eave, 0.06), woodFrame);
          post.position.set(wx0 + ((wx1 - wx0) * i) / n, eave / 2, bz);
          scene.add(post);
        }
        const rail = new THREE.Mesh(new THREE.BoxGeometry(wx1 - wx0, 0.05, 0.05), woodFrame);
        rail.position.set((wx0 + wx1) / 2, eave, bz);
        scene.add(rail);
      };
      span(410, DOOR0, 1);
      span(DOOR1, 685, 3);
      // double door: left leaf closed, right leaf open into the social table room
      const [dx0, dz] = toWorld(DOOR0, 197);
      const [dx1] = toWorld(DOOR1, 197);
      const leafW = (dx1 - dx0) / 2;
      const leafH = 2.05;
      const leaf = (hingeX: number, dir: 1 | -1, angle: number) => {
        const grp = new THREE.Group();
        grp.position.set(hingeX, 0, dz);
        const pane = glassWall(leafW - 0.04, leafH - 0.06);
        pane.position.set(-dir * leafW / 2, leafH / 2, 0);
        grp.add(pane);
        const bars: [number, number, number, number, number][] = [
          [leafW, 0.05, 0.05, -dir * leafW / 2, leafH],
          [leafW, 0.05, 0.05, -dir * leafW / 2, 0.03],
          [0.05, leafH, 0.05, 0, leafH / 2],
          [0.05, leafH, 0.05, -dir * leafW, leafH / 2],
        ];
        for (const [w, h, d, x, y] of bars) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), woodFrame);
          b.position.set(x, y, 0);
          grp.add(b);
        }
        grp.rotation.y = angle;
        scene.add(grp);
        return grp;
      };
      leaf(dx0, -1, 0); // left leaf, hinged on the left jamb, extends +x, closed
      entrance.leaf = leaf(dx1, 1, 1.45); // right leaf, hinged on the right jamb, swung open (E opens or closes it)
      const header = new THREE.Mesh(new THREE.BoxGeometry(dx1 - dx0, 0.06, 0.06), woodFrame);
      header.position.set((dx0 + dx1) / 2, eave, dz);
      scene.add(header);
    }


    // ---------- furniture ----------
    // aisle: trash bins, EV/stairs/guard blocks
    rect(100, 98, 130, 118, 0.7, 0x3a5470);
    rect(143, 98, 173, 118, 0.7, 0x3a5470);
    rect(186, 98, 214, 118, 0.7, 0x3a5470);
    rect(362, 70, 420, 97, 1.8, 0x3a5470); // food elevator (kept)
    rect(366, 96, 416, 99, 1.5, 0xb7c0c8, 0, 0.4); // stainless doors on the elevator front
    rect(390, 96, 392, 99.4, 1.5, 0x6b7580, 0, 0.4);
    // emergency stairs: a door in the aisle's north wall (ajar), with an EXIT sign
    {
      const [hx, hz] = toWorld(455, 93.5);
      const [ex, ] = toWorld(495, 93.5);
      const wdoor = ex - hx;
      const leaf = new THREE.Group();
      leaf.position.set(hx, 0, hz);
      const slab = new THREE.Mesh(new THREE.BoxGeometry(wdoor, 2.0, 0.05), mat(0x7a8b83, 0.6));
      slab.position.set(wdoor / 2, 1.0, 0);
      slab.castShadow = true;
      leaf.add(slab);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.06), mat(0xd9d4c8, 0.3));
      bar.position.set(wdoor - 0.2, 1.0, 0);
      leaf.add(bar);
      leaf.rotation.y = -0.9;
      scene.add(leaf);
      // jambs and header
      for (const jx of [hx, ex]) {
        const j = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 0.22), mat(0x5b6b64, 0.7));
        j.position.set(jx, 1.05, hz);
        scene.add(j);
      }
      const header = new THREE.Mesh(new THREE.BoxGeometry(ex - hx + 0.08, 0.1, 0.22), mat(0x5b6b64, 0.7));
      header.position.set((hx + ex) / 2, 2.1, hz);
      scene.add(header);
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.06), new THREE.MeshBasicMaterial({ color: 0x1fa05a }));
      sign.position.set((hx + ex) / 2, 2.3, hz + 0.1);
      scene.add(sign);
      disposables.push(slab.geometry, bar.geometry, header.geometry, sign.geometry, sign.material);
    }
    // guard post: front desk, back counter, and a seated guard (NPC)
    // oak front desk with a white top, a monitor and a clear screen, between the guard and the entrance
    rect(598, 150, 664, 166, 1.0, 0xc99a5b, 0, 0.6);
    rect(596, 148, 666, 168, 0.04, 0xf4f2ee, 1.0, 0.5);
    rect(660, 150, 685, 194, 0.95, 0xc99a5b, 0, 0.6); // oak shelving and pin boards behind the guard
    rect(664, 152, 684, 192, 0.1, 0x3b4a5a, 1.2, 0.8, false);
    {
      const [mx, mz] = toWorld(630, 168);
      const mon = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.03), mat(0x14161a, 0.4));
      mon.position.set(mx, 1.28, mz - 0.1);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.04), mat(0x14161a, 0.4));
      stand.position.set(mx, 1.14, mz - 0.1);
      scene.add(mon, stand);
      const [sx0, sz0] = toWorld(596, 148);
      const [sx1] = toWorld(666, 148);
      const screen = glassWall(sx1 - sx0, 0.55);
      screen.position.set((sx0 + sx1) / 2, 1.32, sz0);
      scene.add(screen);
      disposables.push(mon.geometry, stand.geometry);
    }
    rect(612, 168, 644, 192, 0.04, 0xd9d4c8, 0.04, 1, false); // chair mat
    {
      const [wx, wz] = toWorld(628, 180);
      const g = new THREE.Group();
      const skin = mat(0xe6bfa0, 0.7);
      const uni = mat(0xf2f2ef, 0.8);
      const pants = mat(0x2a2f3a, 0.8);
      const dark = mat(0x1d1b18, 0.7);
      const put = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => {
        disposables.push(geo);
        const o = new THREE.Mesh(geo, m);
        o.position.set(x, y, z);
        o.castShadow = true;
        g.add(o);
        return o;
      };
      // office chair
      put(new THREE.BoxGeometry(0.5, 0.07, 0.5), dark, 0, 0.45, 0);
      put(new THREE.BoxGeometry(0.5, 0.55, 0.07), dark, 0, 0.78, -0.25);
      put(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), dark, 0, 0.22, 0);
      // seated body (local +z is forward)
      put(new THREE.BoxGeometry(0.34, 0.1, 0.5), pants, 0, 0.54, 0.08); // thighs
      put(new THREE.BoxGeometry(0.34, 0.5, 0.2), uni, 0, 0.84, -0.08); // torso
      put(new THREE.BoxGeometry(0.1, 0.45, 0.12), dark, -0.09, 0.27, 0.33); // shins
      put(new THREE.BoxGeometry(0.1, 0.45, 0.12), dark, 0.09, 0.27, 0.33);
      for (const sx of [-0.21, 0.21]) {
        const arm = put(new THREE.BoxGeometry(0.09, 0.09, 0.42), uni, sx, 0.98, 0.14);
        arm.rotation.x = 0.35;
      }
      const head = new THREE.Group();
      head.position.set(0, 1.24, -0.06);
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 14), skin);
      face.castShadow = true;
      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.07, 18), dark);
      capTop.position.y = 0.09;
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.015, 0.1), dark);
      brim.position.set(0, 0.06, 0.13);
      for (const geo of [face.geometry, capTop.geometry, brim.geometry]) disposables.push(geo);
      head.add(face, capTop, brim);
      g.add(head);
      guardHead = head;
      g.position.set(wx, 0, wz);
      g.rotation.y = Math.PI; // facing north, toward the entrance
      scene.add(g);
    }

    // kitchen (IMG_9216, IMG_9217, video): a galley that runs west from the Campfire's west wall.
    // The door and the fridge share that east wall, so the fridge wall is the first thing you meet inside.
    const maple = 0xd2a469;
    const stone = 0xf1f0ec;
    // sink run along the north wall
    rect(183, 200, 370, 225, 0.86, maple, 0, 0.6);
    rect(181, 199, 372, 227, 0.035, stone, 0.86, 0.35);
    for (let i = 0; i < 6; i++) bx(0.28, 0.5, 0.012, 0xb98c56, 197 + i * 29, 226.4, 0.18, 0.6);
    cy(0.012, 0.16, 0xd8dde0, 257, 205, 0.895, 0.2);
    {
      const [fx, fz] = toWorld(257, 207);
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14, Math.PI), mat(0xd8dde0, 0.2));
      hook.position.set(fx, 1.06, fz);
      hook.rotation.z = Math.PI / 2;
      scene.add(hook);
      disposables.push(hook.geometry);
    }
    bx(0.42, 0.01, 0.34, 0x9aa0a5, 257, 213, 0.865, 0.3);
    bx(0.22, 0.27, 0.14, 0x1a1c1f, 213, 200.8, 1.05, 0.4);
    bx(0.1, 0.18, 0.08, 0xe9e5da, 285, 200.8, 1.05, 0.5);
    // fridge on the east wall, just north of the door
    bx(0.74, 1.72, 0.7, 0xf4f4f1, 391, 212, 0, 0.35);
    bx(0.74, 0.012, 0.012, 0xc8cbce, 391, 226.4, 1.15, 0.3);
    bx(0.025, 0.4, 0.03, 0xb9bdc1, 377, 226.8, 1.25, 0.2);
    bx(0.025, 0.55, 0.03, 0xb9bdc1, 377, 226.8, 0.45, 0.2);
    // island
    rect(183, 272, 357, 315, 0.035, stone, 0.9, 0.35);
    rect(189, 273, 197, 314, 0.9, maple, 0, 0.6);
    rect(343, 273, 351, 314, 0.9, maple, 0, 0.6);
    // counter with the microwave, toaster, kettle and induction hob (south wall) and the A/C unit
    rect(183, 387, 410, 419, 0.86, maple, 0, 0.6);
    rect(181, 385, 412, 419, 0.035, stone, 0.86, 0.35);
    bx(0.5, 0.3, 0.36, 0xf4f4f1, 215, 403, 0.895, 0.4);
    bx(0.3, 0.2, 0.18, 0xc7ccd1, 263, 405, 0.895, 0.25);
    bx(0.2, 0.22, 0.16, 0x1d1b18, 293, 405, 0.895, 0.4);
    bx(0.55, 0.012, 0.45, 0x14161a, 340, 403, 0.895, 0.25);
    rect(105, 405, 183, 419, 0.6, 0xd9d6cc, 0, 0.6);
    // recycling bin just south of the door
    bx(0.46, 0.84, 0.46, 0x2b5aa6, 391, 304, 0, 0.6);
    bx(0.3, 0.3, 0.012, 0xf4f4f1, 391, 315.5, 0.35, 0.5);
    // pendant lamps over the island
    for (const [lx, ly] of [[235, 294], [310, 294]] as [number, number][]) {
      const [px2, pz2] = toWorld(lx, ly);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 28), mat(0xf4f4f1, 0.5));
      drum.position.set(px2, 1.85, pz2);
      const under = new THREE.Mesh(new THREE.CircleGeometry(0.28, 28), new THREE.MeshBasicMaterial({ color: 0xd8483f }));
      under.rotation.x = Math.PI / 2;
      under.position.set(px2, 1.745, pz2);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), new THREE.MeshBasicMaterial({ color: 0xfff6e0 }));
      glow.rotation.x = Math.PI / 2;
      glow.position.set(px2, 1.742, pz2);
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 5), mat(0x1d1b18, 0.6));
      cab.position.set(px2, 2.25, pz2);
      scene.add(drum, under, glow, cab);
      disposables.push(drum.geometry, under.geometry, under.material, glow.geometry, glow.material, cab.geometry);
    }

    // mosaic wall: the whole east wall of the social table is covered in the mosaic
    const mosaicTex = (() => {
      const c = document.createElement("canvas");
      c.width = 896; c.height = 640;
      const g = c.getContext("2d")!;
      g.fillStyle = "#c98f86"; g.fillRect(0, 0, c.width, c.height);
      const pal = ["#d8b23a", "#2f7f86", "#24386b", "#e8c36a", "#b9552e", "#f2ddd0", "#5f8a4a", "#d8b23a", "#e3a79b"];
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = pal[(Math.random() * pal.length) | 0];
        g.beginPath();
        g.ellipse(Math.random() * c.width, Math.random() * c.height, 5 + Math.random() * 16, 4 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2);
        g.fill();
      }
      // a few flowing ribbons, like the swirls in the real piece
      g.lineWidth = 7;
      for (let r = 0; r < 7; r++) {
        g.strokeStyle = pal[(Math.random() * pal.length) | 0];
        g.beginPath();
        let x = 0, y = Math.random() * c.height;
        g.moveTo(x, y);
        while (x < c.width) {
          x += 60 + Math.random() * 50;
          y += (Math.random() - 0.5) * 140;
          g.lineTo(x, y);
        }
        g.stroke();
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      disposables.push(t);
      return t;
    })();
    {
      const [mx0, mz0] = toWorld(685, 197);
      const [, mz1] = toWorld(685, 337);
      const depth = mz1 - mz0;
      const g = new THREE.BoxGeometry(0.1, 2.3, depth);
      disposables.push(g);
      const plain = mat(0xf8f4e8, 0.9);
      const face = new THREE.MeshStandardMaterial({ map: mosaicTex, roughness: 0.8 });
      // +x, -x (room side, mosaic), +y, -y, +z, -z
      const m = new THREE.Mesh(g, [plain, face, plain, plain, plain, plain]);
      m.position.set(mx0 + 0.05, 2.3 / 2, (mz0 + mz1) / 2);
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
      disposables.push(face);
      // the grey return at the south end of the east wall, with three framed prints (IMG_9213)
      const [, rz1] = toWorld(685, 447);
      const rg = new THREE.BoxGeometry(0.1, 2.3, rz1 - mz1);
      disposables.push(rg);
      const ret = new THREE.Mesh(rg, mat(0x8c8178, 0.9));
      ret.position.set(mx0 + 0.05, 1.15, (mz1 + rz1) / 2);
      ret.receiveShadow = true;
      scene.add(ret);
      for (let i = 0; i < 3; i++) {
        const fz = mz1 + ((rz1 - mz1) * (i + 1)) / 4;
        const fg = new THREE.BoxGeometry(0.025, 0.4, 0.3);
        const pg = new THREE.PlaneGeometry(0.3, 0.24);
        disposables.push(fg, pg);
        const fr = new THREE.Mesh(fg, mat(0x1d1b18, 0.5));
        fr.position.set(mx0 - 0.02, 1.5, fz);
        const pic = new THREE.Mesh(pg, mat([0x4f8a4a, 0xe7a7b8, 0x4f8a4a][i], 0.9));
        pic.rotation.y = -Math.PI / 2;
        pic.position.set(mx0 - 0.04, 1.5, fz);
        const bg = new THREE.Mesh(pg, mat(0xf4f1e8, 0.9));
        bg.rotation.y = -Math.PI / 2;
        bg.scale.set(1.05, 1.3, 1);
        bg.position.set(mx0 - 0.034, 1.5, fz);
        scene.add(fr, bg, pic);
      }
    }


    type Rect = [number, number, number, number];
    type Curtain = {
      id: string;
      label: string;
      axis: "x" | "y"; // the track runs along plan x (at plan y = fixed) or along plan y (at plan x = fixed)
      fixed: number;
      a0: number;
      a1: number;
      target: number; // 0 open, 1 closed
      cur: number;
      mesh: THREE.Mesh;
      update: (closed: number) => void;
      on: Rect;
      off: Rect;
      block: Rect;
    };
    const makeCurtain = (def: { id: string; label: string; axis: "x" | "y"; fixed: number; a0: number; a1: number; anchor: "min" | "max"; H: number }): Curtain => {
      const { axis, fixed, a0, a1, anchor, H } = def;
      const [wx0, wz0] = axis === "y" ? toWorld(fixed, a0) : toWorld(a0, fixed);
      const [wx1, wz1] = axis === "y" ? toWorld(fixed, a1) : toWorld(a1, fixed);
      const len = axis === "y" ? wz1 - wz0 : wx1 - wx0; // length of the track in world units
      const SEG = 140;
      const PLEATS = Math.round(len / 0.12);
      const geo = new THREE.PlaneGeometry(1, H, SEG, 1);
      disposables.push(geo);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const cmat = new THREE.MeshStandardMaterial({ color: 0x131313, roughness: 0.92, side: THREE.DoubleSide });
      disposables.push(cmat);
      const cm = new THREE.Mesh(geo, cmat);
      cm.castShadow = true;
      cm.position.set(wx0, H / 2 + 0.03, wz0);
      scene.add(cm);
      const us = Float32Array.from({ length: pos.count }, (_, i) => pos.getX(i) + 0.5); // position along the track, 0..1
      const update = (closed: number) => {
        const sc = 0.16 + 0.84 * closed; // how much of the track the cloth covers
        const amp = 0.085 - 0.03 * closed;
        for (let i = 0; i < pos.count; i++) {
          const u = us[i];
          const along = anchor === "max" ? len - u * len * sc : u * len * sc;
          const fold = Math.sin(u * PLEATS * Math.PI * 2) * amp;
          if (axis === "y") { pos.setZ(i, along); pos.setX(i, fold); } else { pos.setX(i, along); pos.setZ(i, fold); }
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
        geo.computeBoundingSphere();
      };
      update(0);
      // the track on the ceiling
      const trackGeo = axis === "y" ? new THREE.BoxGeometry(0.045, 0.045, len + 0.1) : new THREE.BoxGeometry(len + 0.1, 0.045, 0.045);
      disposables.push(trackGeo);
      const track = new THREE.Mesh(trackGeo, mat(0x2a2826, 0.5));
      track.position.set(axis === "y" ? wx0 : wx0 + len / 2, H + 0.06, axis === "y" ? wz0 + len / 2 : wz0);
      scene.add(track);
      const on: Rect = axis === "y" ? [fixed - 2, a0 - 3, fixed + 2, a1 + 3] : [a0 - 3, fixed - 2, a1 + 3, fixed + 2];
      const off: Rect = [-90, -90, -89, -89];
      return { id: def.id, label: def.label, axis, fixed, a0, a1, target: 0, cur: 0, mesh: cm, update, on, off, block: [...off] };
    };


    // ---------- entrance lobby (from the walk-through video) ----------
    // two glass door sets in dark frames, a swing gate and a turnstile, the HOUSE STAFF board, a column
    {
      const darkMat = mat(0x1d1b18, 0.5);
      const steel = mat(0xb7c0c8, 0.35);
      const glassDoorSet = (x0: number, x1: number, y: number, openRight: boolean) => {
        const [wx0, wz] = toWorld(x0, y);
        const [wx1] = toWorld(x1, y);
        const w = wx1 - wx0;
        const doorH = 2.05;
        const leafW = w / 2;
        // jambs and header
        for (const jx of [wx0, (wx0 + wx1) / 2, wx1]) {
          const j = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, 0.14), darkMat);
          j.position.set(jx, doorH / 2, wz);
          scene.add(j);
          disposables.push(j.geometry);
        }
        const hd = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.1, 0.14), darkMat);
        hd.position.set((wx0 + wx1) / 2, doorH, wz);
        scene.add(hd);
        disposables.push(hd.geometry);
        const leaf = (hx: number, dir: 1 | -1, angle: number) => {
          const g = new THREE.Group();
          g.position.set(hx, 0, wz);
          const pane = glassWall(leafW - 0.06, doorH - 0.14);
          pane.position.set(dir * leafW / 2, doorH / 2, 0);
          g.add(pane);
          for (const [bw, bh, bx, by] of [[leafW, 0.07, dir * leafW / 2, 0.05], [leafW, 0.07, dir * leafW / 2, doorH - 0.08], [0.06, doorH, 0.03 * dir, doorH / 2], [0.06, doorH, dir * (leafW - 0.03), doorH / 2]] as number[][]) {
            const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.05), darkMat);
            b.position.set(bx, by, 0);
            g.add(b);
            disposables.push(b.geometry);
          }
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, 0.03), steel);
          bar.position.set(dir * (leafW - 0.12), 1.0, 0.06);
          g.add(bar);
          g.rotation.y = angle;
          scene.add(g);
        };
        leaf(wx0, 1, openRight ? 0 : 0.5);
        leaf(wx1, -1, openRight ? -0.9 : 0);
      };
      // outer set at the north face, inner set a step behind it
      glassDoorSet(555, 665, -52, true);
      glassDoorSet(555, 665, -6, false);
      // front wall and side lights around the door sets
      wall(519, -54, 555, -50);
      wall(665, -54, 690, -50);
      wall(517, -54, 521, 98); // lobby west wall
      wall(519, -8, 555, -4);
      wall(665, -8, 685, -4);
      // red EXIT sign over the inner doors
      const [ex, ez] = toWorld(610, -6);
      const exit = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.06), new THREE.MeshBasicMaterial({ color: 0xd8322a }));
      exit.position.set(ex, 2.3, ez + 0.1);
      scene.add(exit);
      disposables.push(exit.geometry, exit.material);

      // swing gate (pickets) and a stainless turnstile cabinet with a card reader
      const gateY = 82;
      for (let i = 0; i <= 9; i++) {
        const [gx, gz] = toWorld(566 + i * 3.6, gateY);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.95, 0.025), steel);
        post.position.set(gx, 0.5, gz);
        scene.add(post);
        disposables.push(post.geometry);
      }
      rect(564, gateY - 1, 600, gateY + 1, 0.04, 0xb7c0c8, 1.0, 0.35);
      rect(564, gateY - 1, 600, gateY + 1, 0.04, 0xb7c0c8, 0.08, 0.35);
      rect(636, gateY - 8, 670, gateY + 8, 1.0, 0xaeb6bd, 0, 0.35);
      rect(641, gateY - 6, 665, gateY + 6, 0.08, 0x8a949c, 1.0, 0.35);
      rect(638, gateY - 9, 644, gateY - 7, 0.18, 0x14161a, 0.95, 0.4);

      // HOUSE STAFF board on the west wall of the lobby, opposite the guard's side (teal, with a title)
      const boardTex = (() => {
        const c = document.createElement("canvas");
        c.width = 512; c.height = 256;
        const g = c.getContext("2d")!;
        g.fillStyle = "#7fb5b8"; g.fillRect(0, 0, 512, 256);
        g.fillStyle = "#1d1b18";
        g.font = "bold 58px sans-serif";
        g.textAlign = "center";
        g.fillText("HOUSE STAFF", 256, 88);
        g.fillStyle = "#f4f2ee";
        for (let i = 0; i < 4; i++) g.fillRect(52 + i * 112, 120, 84, 104);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        disposables.push(t);
        return t;
      })();
      const [bx, bz] = toWorld(521, 78); // the east face of the lobby's west wall
      const boardGeo = new THREE.PlaneGeometry(1.5, 0.75);
      const board = new THREE.Mesh(boardGeo, new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.8 }));
      board.rotation.y = Math.PI / 2;
      board.position.set(bx + 0.012, 0.76, bz);
      scene.add(board);
      wallHung.push({ m: board, low: 0.76, high: 1.55 }); // under the top of the low cutaway wall, and at eye height once the walls are raised
      disposables.push(boardGeo, board.material);

    }


    // ---------- outside the glass ----------
    // south (behind the sofa): overgrown with plants, a lawn and trees beyond, as in the photos
    // west / east / north: sparse, just a low hedge, the path and the street
    {
      let seed = 20260926;
      const rnd = () => {
        seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      let layer = 0; // each ground patch sits a hair above the previous one, to avoid flicker where they overlap
      const flat = (x0: number, x1: number, z0: number, z1: number, color: number) => {
        const y = -0.2 + 0.004 * ++layer;
        const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
        disposables.push(g);
        const m = new THREE.Mesh(g, mat(color, 1));
        m.rotation.x = -Math.PI / 2;
        m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
        m.receiveShadow = true;
        scene.add(m);
      };
      const greens = [0x4f7a43, 0x5f8a4a, 0x6f9a55, 0x3f6b3a, 0x7aa35c];
      const blob = (x: number, y: number, z: number, r: number, c: number) => {
        const g = new THREE.IcosahedronGeometry(r, 1);
        disposables.push(g);
        const m = new THREE.Mesh(g, mat(c, 0.95));
        m.position.set(x, y, z);
        scene.add(m);
      };
      const tree = (x: number, z: number, h: number, r: number) => {
        const tg = new THREE.CylinderGeometry(0.12, 0.2, h, 8);
        disposables.push(tg);
        const trunk = new THREE.Mesh(tg, mat(0x6a5238, 0.9));
        trunk.position.set(x, h / 2 - 0.2, z);
        scene.add(trunk);
        for (let k = 0; k < 4; k++) blob(x + (rnd() - 0.5) * r, h + (k - 1) * r * 0.45, z + (rnd() - 0.5) * r, r * (0.8 + rnd() * 0.4), greens[(rnd() * greens.length) | 0]);
      };

      const [wx0] = toWorld(14, 0);
      const [wx1] = toWorld(692, 0);
      const [, zN] = toWorld(0, -58);
      const [, zS] = toWorld(0, 583);

      // --- south: lush strip only behind the sofa, a plain lawn at both ends of the glass
      const sofaX0 = toWorld(305, 0)[0] - 0.4;
      const caveX0 = toWorld(595, 0)[0];
      flat(wx0 - 8, wx1 + 8, zS, zS + 20, 0x86b06a); // lawn
      flat(sofaX0, caveX0, zS, zS + 1.6, 0x6e9a58); // planting bed
      const inBand = () => sofaX0 + rnd() * (caveX0 - sofaX0 - 0.1);
      for (let i = 0; i < 110; i++) {
        blob(inBand(), 0.15 + rnd() * 0.5, zS + 0.35 + rnd() * 1.2, 0.22 + rnd() * 0.3, greens[(rnd() * greens.length) | 0]);
      }
      // a taller layer of climbers and ferns at the glass
      for (let i = 0; i < 60; i++) {
        blob(inBand(), 0.55 + rnd() * 0.45, zS + 0.2 + rnd() * 0.5, 0.18 + rnd() * 0.2, greens[(rnd() * greens.length) | 0]);
      }
      // trees beyond the lawn, also only behind the sofa
      for (let i = 0; i < 7; i++) tree(sofaX0 + 0.5 + i * ((caveX0 - sofaX0 - 1) / 6) + (rnd() - 0.5) * 0.6, zS + 8 + rnd() * 4, 1.6 + rnd() * 0.8, 0.7 + rnd() * 0.35);
      // --- the Cave's outer garden: an L-shaped flower garden you can walk into and tend, ringed by a tall hedge so nobody outside looks in
      const gE0 = toWorld(685, 0)[0]; // east glass
      const GD = 1.75; // garden depth
      const gzN = toWorld(0, 467)[1]; // where the east leg starts
      const gxE = gE0 + GD;
      {
        flat(caveX0, gxE, zS, zS + GD, 0x7b5d40);
        flat(gE0, gxE, gzN, zS, 0x7b5d40);
        const inGarden = (x: number, z: number) => (z >= zS ? x >= caveX0 && x <= gxE && z <= zS + GD : x >= gE0 && x <= gxE && z >= gzN);
        const nearPath = (x: number, z: number) => (z >= zS ? Math.abs(z - (zS + GD / 2)) < 0.22 : Math.abs(x - (gE0 + GD / 2)) < 0.22);
        const nF = 1300;
        const fg = new THREE.SphereGeometry(1, 6, 5);
        disposables.push(fg);
        const fl = new THREE.InstancedMesh(fg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), nF);
        disposables.push(fl.material as THREE.Material);
        const dm = new THREE.Object3D();
        const cc = new THREE.Color();
        const petals = [0xf29bb5, 0xf7d154, 0xffffff, 0xb79be0, 0xf2735a, 0xffb86b];
        let fk = 0;
        while (fk < nF) {
          const x = caveX0 + 0.1 + rnd() * (gxE - caveX0 - 0.2), z = gzN + rnd() * (zS + GD - gzN - 0.1);
          if (!inGarden(x, z) || nearPath(x, z)) continue;
          dm.position.set(x, 0.14 + rnd() * 0.36, z);
          const sc = 0.026 + rnd() * 0.026;
          dm.scale.set(sc, sc * 0.8, sc);
          dm.updateMatrix();
          fl.setMatrixAt(fk, dm.matrix);
          fl.setColorAt(fk, cc.setHex(petals[(rnd() * petals.length) | 0]));
          fk++;
        }
        scene.add(fl);
        for (let i = 0; i < 90; i++) {
          const x = caveX0 + 0.1 + rnd() * (gxE - caveX0 - 0.2), z = gzN + rnd() * (zS + GD - gzN - 0.1);
          if (inGarden(x, z) && !nearPath(x, z)) blob(x, 0.08 + rnd() * 0.1, z, 0.1 + rnd() * 0.1, greens[(rnd() * greens.length) | 0]);
        }
        // stepping stones along the middle of each leg, so someone can walk in and look after the plants
        const stoneG = new THREE.CylinderGeometry(0.17, 0.17, 0.03, 14);
        disposables.push(stoneG);
        const stoneM = mat(0xb9b2a3, 0.95);
        for (let x = caveX0 + 0.4; x < gxE - 0.2; x += 0.56) { const st = new THREE.Mesh(stoneG, stoneM); st.position.set(x, 0.0, zS + GD / 2); st.receiveShadow = true; scene.add(st); }
        for (let z = zS - 0.2; z > gzN + 0.2; z -= 0.56) { const st = new THREE.Mesh(stoneG, stoneM); st.position.set(gE0 + GD / 2, 0.0, z); st.receiveShadow = true; scene.add(st); }
        // plant tags with a resident's name on each
        const names = ["Mina", "Alex", "Sofia", "Jun", "Priya", "Omar", "Hana", "Leo", "Mei", "Sam", "Zoe", "Ravi"];
        const tagTex = (name: string) => {
          const c = document.createElement("canvas");
          c.width = 256; c.height = 128;
          const g = c.getContext("2d")!;
          g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, 256, 128);
          g.strokeStyle = "#8a6a48"; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120);
          g.fillStyle = "#3b2a1a"; g.textAlign = "center"; g.textBaseline = "middle";
          g.font = "italic 600 62px Georgia, serif";
          g.fillText(name, 128, 68);
          const t = new THREE.CanvasTexture(c);
          t.colorSpace = THREE.SRGBColorSpace;
          disposables.push(t);
          return t;
        };
        const sg = new THREE.BoxGeometry(0.012, 0.32, 0.012), tg2 = new THREE.PlaneGeometry(0.2, 0.1);
        disposables.push(sg, tg2);
        const stakeM = mat(0x8a6a48, 0.8);
        names.forEach((nm, i) => {
          const south = i < 6;
          const k = south ? i : i - 6;
          const x = south ? caveX0 + 0.45 + k * ((gxE - caveX0 - 0.9) / 5) : gE0 + (k % 2 ? 1.45 : 0.4);
          const z = south ? zS + (k % 2 ? 1.4 : 0.4) : gzN + 0.5 + Math.floor(k / 2) * ((zS - gzN - 1.0) / 2) + (k % 2) * 0.35;
          const st = new THREE.Mesh(sg, stakeM);
          st.position.set(x, 0.16, z);
          const tgm = new THREE.Mesh(tg2, new THREE.MeshStandardMaterial({ map: tagTex(nm), roughness: 0.8, side: THREE.DoubleSide }));
          disposables.push(tgm.material as THREE.Material);
          tgm.position.set(x, 0.36, z);
          tgm.rotation.set(-0.25, south ? Math.PI : -Math.PI / 2, 0);
          scene.add(st, tgm);
        });
        // the hedge ring, an inverted L along the south and the east, with a gate in the east leg
        const gateZ = zS - 1.6;
        for (let i = 0; i < 60; i++) blob(caveX0 + rnd() * (gxE - caveX0 + 1.1), 0.8 + rnd() * 1.0, zS + GD + 0.15 + rnd() * 0.6, 0.4 + rnd() * 0.2, greens[(rnd() * greens.length) | 0]);
        for (let i = 0; i < 46; i++) {
          const z = gzN + rnd() * (zS + GD + 0.7 - gzN);
          if (Math.abs(z - gateZ) < 0.7) continue;
          blob(gxE + 0.15 + rnd() * 0.6, 0.8 + rnd() * 1.0, z, 0.4 + rnd() * 0.2, greens[(rnd() * greens.length) | 0]);
        }
        const gatePost = new THREE.BoxGeometry(0.1, 1.5, 0.1), gateBar = new THREE.BoxGeometry(0.1, 0.1, 1.3);
        disposables.push(gatePost, gateBar);
        for (const gz of [gateZ - 0.55, gateZ + 0.55]) {
          const gp = new THREE.Mesh(gatePost, stakeM);
          gp.position.set(gxE + 0.45, 0.75, gz);
          scene.add(gp);
        }
        const gb = new THREE.Mesh(gateBar, stakeM);
        gb.position.set(gxE + 0.45, 1.5, gateZ);
        scene.add(gb);
        // the tall trees, pulled out behind the hedge so the L reads as one planting
        for (let i = 0; i < 5; i++) tree(gxE + 1.5 + rnd() * 0.8, gzN + 0.5 + i * ((zS + GD + 1 - gzN) / 4), 2.2 + rnd() * 0.8, 0.8 + rnd() * 0.3);
      }
      // --- west: sidewalk, street and a low hedge
      const xW = wx0 - 0.2;
      flat(xW - 12, xW, zN - 4, zS + 4, 0xd7d1c1); // sidewalk
      flat(xW - 12, xW - 3.4, zN - 4, zS + 4, 0x8a8a88); // street
      // where the hidden space used to stand: the same sidewalk, running up to the glass
      {
        const [pxa, pza] = toWorld(14, 447);
        const [pxb, pzb] = toWorld(305, 583);
        const [pxc] = toWorld(347.5, 583);
        const [, pzc] = toWorld(305, 534.5);
        flat(pxa, pxb, pza, pzb, 0xd7d1c1);
        flat(pxb, pxc, pzc, pzb, 0xd7d1c1); // the notch
        for (let i = 0; i < 70; i++) blob(pxb - 0.25 - rnd() * 1.3, 0.15 + rnd() * 0.7, pza + rnd() * (pzb - pza), 0.2 + rnd() * 0.28, greens[(rnd() * greens.length) | 0]); // planting along the west glass
      }
      for (let i = 0; i < 12; i++) blob(xW - 0.4 - rnd() * 0.5, 0.2 + rnd() * 0.35, wx0 * 0 + zN + 1 + rnd() * (zS - zN + 2), 0.2 + rnd() * 0.15, greens[(rnd() * greens.length) | 0]);
      // --- east: a path along the park and a few shrubs
      const xE = wx1 + 0.2;
      flat(xE, xE + 12, zN - 4, zS + 4, 0xd7d1c1);
      flat(xE + 3.2, xE + 12, zN - 4, zS + 4, 0x86b06a);

      // --- north: pavement in front of the doors
      flat(wx0 - 4, wx1 + 4, zN - 6, zN, 0xd7d1c1);
    }
    // =====================================================================
    // TREEHOUSE: the final design, built from the v5 plan layout
    // =====================================================================
    const reg = <T extends { dispose: () => void }>(o: T): T => { disposables.push(o); return o; };
    const rnd2 = (() => { let s = 7741; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
    const catmull = (P: [number, number][], n: number) => {
      const out: [number, number][] = [];
      const A = [P[0], ...P, P[P.length - 1]];
      for (let i = 1; i < A.length - 2; i++) {
        const p0 = A[i - 1], p1 = A[i], p2 = A[i + 1], p3 = A[i + 2];
        for (let k = 0; k < n; k++) {
          const t = k / n, t2 = t * t, t3 = t2 * t;
          const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
          out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
        }
      }
      out.push(A[A.length - 2]);
      return out;
    };
    // rounded slab: footprint w x d (metres), height h, centred on the origin in x and z, sitting on y = 0
    const slab = (w: number, d: number, h: number, r: number, bevel = 0.025) => {
      const sh = new THREE.Shape();
      const x = -w / 2 + bevel, y = -d / 2 + bevel, ww = w - 2 * bevel, dd = d - 2 * bevel, rr = Math.min(r, ww / 2, dd / 2);
      sh.moveTo(x + rr, y);
      sh.lineTo(x + ww - rr, y); sh.quadraticCurveTo(x + ww, y, x + ww, y + rr);
      sh.lineTo(x + ww, y + dd - rr); sh.quadraticCurveTo(x + ww, y + dd, x + ww - rr, y + dd);
      sh.lineTo(x + rr, y + dd); sh.quadraticCurveTo(x, y + dd, x, y + dd - rr);
      sh.lineTo(x, y + rr); sh.quadraticCurveTo(x, y, x + rr, y);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, h - 2 * bevel), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 8 });
      g.rotateX(-Math.PI / 2);
      g.translate(0, bevel, 0);
      return reg(g);
    };
    const put = (parent: THREE.Object3D, geo: THREE.BufferGeometry, color: number, rough: number, x: number, y: number, z: number, cast = true) => {
      const m = new THREE.Mesh(geo, mat(color, rough));
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    // ---------- Campfire: the curved fin wall (acoustic slats, tall at the doorway and falling toward the cave) ----------
    // slats stand out from the wall line; each slat is one instance
    const finWall = (pts: [number, number][], hA: number, hB: number, dAcm: number, dBcm: number, flip: boolean, spacingCm = 8) => {
      const P = catmull(pts, 24);
      const cum = [0];
      for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      const L = cum[cum.length - 1];
      const sp = spacingCm / (S * 100);
      const n = Math.floor(L / sp) + 1;
      const geo = reg(new THREE.BoxGeometry(1, 1, 1));
      const inst = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 }), n);
      reg(inst.material as THREE.Material);
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      const woods = [0xc8955f, 0xbf8a54, 0xd0a06c, 0xb98450];
      let k = 0;
      for (let s = 0; s <= L && k < n; s += sp) {
        let i = 1;
        while (i < cum.length - 1 && cum[i] < s) i++;
        const a = P[i - 1], b = P[i], seg = cum[i] - cum[i - 1] || 1, f = (s - cum[i - 1]) / seg;
        const px = a[0] + (b[0] - a[0]) * f, py = a[1] + (b[1] - a[1]) * f;
        const tx = (b[0] - a[0]) / seg, ty = (b[1] - a[1]) / seg;
        let nx = -ty, ny = tx;
        let sgn = 1;
        if (nx > 0) sgn = -1;
        if (flip) sgn = -sgn;
        nx *= sgn; ny *= sgn;
        const t = s / L;
        const depth = (dAcm + (dBcm - dAcm) * t) / 100;
        const h = hA + (hB - hA) * t;
        const cxp = px + (nx * depth) / 2 / S, cyp = py + (ny * depth) / 2 / S;
        const [wx, wz] = toWorld(cxp, cyp);
        dummy.position.set(wx, h / 2, wz);
        dummy.rotation.set(0, Math.atan2(-ty, tx), 0);
        dummy.scale.set(0.028, h, depth);
        dummy.updateMatrix();
        inst.setMatrixAt(k, dummy.matrix);
        inst.setColorAt(k, col.setHex(woods[(rnd2() * woods.length) | 0]).multiplyScalar(0.92 + rnd2() * 0.14));
        k++;
      }
      inst.count = k;
      inst.castShadow = true;
      inst.receiveShadow = false;
      scene.add(inst);
      // a low plinth along the wall line keeps the slats in one piece
      for (let i = 0; i + 1 < P.length; i += 3) {
        const a = P[i], b = P[Math.min(i + 3, P.length - 1)];
        const [ax, az] = toWorld(a[0], a[1]);
        const [bx2, bz2] = toWorld(b[0], b[1]);
        const len = Math.hypot(bx2 - ax, bz2 - az);
        if (len < 0.001) continue;
        const pm = new THREE.Mesh(reg(new THREE.BoxGeometry(len + 0.01, 0.05, 0.05)), mat(0x6e5236, 0.8));
        pm.position.set((ax + bx2) / 2, 0.025, (az + bz2) / 2);
        pm.rotation.y = Math.atan2(-(bz2 - az), bx2 - ax);
        scene.add(pm);
      }
    };
    finWall([[600, 208], [650, 214], [672, 236], [676, 290], [676, 360], [666, 410], [652, 436], [646, 456], [634, 469], [618, 474]], 2.1, 1.9, 22, 6, false);
    // divider between the Hidden Forest and the Cave: lower, so the glass room stays open
    finWall([[597, 512], [595, 535], [595, 558], [595, 574]], 1.3, 1.9, 22, 10, false);

    // ---------- Campfire: pebble sofa along the fin wall, two lounge chairs, a round rug, curved low tables ----------
    const oat = 0xd8cdb8;
    const clay = 0xc8765a;
    const sage = 0x8fa383;
    const pillowCol = [clay, 0xe4b95c, sage];
    // rug
    {
      const [rx, rz] = toWorld(618, 340);
      const rg = reg(new THREE.CylinderGeometry(1.25, 1.25, 0.012, 56));
      const rug = new THREE.Mesh(rg, mat(0xe3c9a2, 1));
      rug.position.set(rx, 0.046, rz);
      rug.receiveShadow = true;
      scene.add(rug);
      const rg2 = reg(new THREE.CylinderGeometry(0.95, 0.95, 0.014, 56));
      const rug2 = new THREE.Mesh(rg2, mat(0xd9b284, 1));
      rug2.position.set(rx, 0.047, rz);
      rug2.receiveShadow = true;
      scene.add(rug2);
    }
    // sofa: pebble seats with bolster backs and rolled arms; local +z is the front
    const sofaUnit = (px: number, py: number, seats: number, rotY: number) => {
      const [sx, sz] = toWorld(px, py);
      const g = new THREE.Group();
      const seatW = 0.52;
      const x0 = -((seats - 1) / 2) * seatW;
      for (let k = 0; k < seats; k++) {
        put(g, slab(seatW, 0.66, 0.42, 0.2), oat, 0.95, x0 + k * seatW, 0.0, 0.0);
        put(g, slab(seatW, 0.22, 0.52, 0.11), oat, 0.95, x0 + k * seatW, 0.3, -0.34);
      }
      for (const sgn of [-1, 1]) put(g, slab(0.16, 0.74, 0.58, 0.07), oat, 0.95, sgn * (seats * seatW * 0.5 + 0.04), 0.0, -0.02);
      const pxs = [x0 - 0.06, x0 + (seats - 1) * seatW + 0.1];
      pxs.forEach((x, ci) => {
        const pil = put(g, reg(new THREE.SphereGeometry(0.2, 18, 12)), pillowCol[ci * 2], 0.95, x, 0.45, 0.05);
        pil.scale.set(1, 1, 0.38);
        pil.rotation.set(-0.35, 0, ci === 1 ? 0.4 : -0.2);
      });
      g.position.set(sx, 0.05, sz);
      g.rotation.y = rotY;
      scene.add(g);
    };
    sofaUnit(640, 331, 3, -Math.PI / 2); // Campfire: back to the fin wall, facing west
    // Nest: two bean bag loungers with a firm, tilted backrest; each has its back to a wall and they face each other
    const beanLounger = (px: number, py: number, rotY: number, col: number, cushion: number) => {
      const [bx, bz] = toWorld(px, py);
      const g = new THREE.Group();
      const seat = put(g, reg(new THREE.SphereGeometry(0.4, 26, 16)), col, 1, 0, 0.2, 0.06);
      seat.scale.set(1, 0.55, 1.05);
      const back = put(g, reg(new THREE.SphereGeometry(0.43, 26, 16)), col, 1, 0, 0.5, -0.29);
      back.scale.set(1.05, 1, 0.32);
      back.rotation.x = -0.22;
      for (const sg of [-1, 1]) {
        const arm = put(g, reg(new THREE.SphereGeometry(0.14, 14, 10)), col, 1, sg * 0.37, 0.3, -0.06);
        arm.scale.set(0.85, 1, 1.9);
      }
      const pil = put(g, reg(new THREE.SphereGeometry(0.17, 16, 10)), cushion, 1, 0.12, 0.5, -0.12);
      pil.scale.set(1, 1, 0.4);
      pil.rotation.set(-0.3, 0, 0.3);
      g.position.set(bx, 0.04, bz);
      g.rotation.y = rotY;
      g.traverse((o) => { o.castShadow = true; });
      scene.add(g);
    };
    beanLounger(624, 548, Math.PI / 2, 0x8fa383, 0xe4b95c); // Nest (1): back to the divider fin wall, facing east
    beanLounger(661, 482, 0.82, 0xc8765a, 0xe3d6bd); // Nest (2): back to the fin wall tail, looking out through the south-east glass
    // lounge chair: a deep pebble seat and a high curved back
    const loungeChair = (px: number, py: number, faceX: number, faceY: number, col: number) => {
      const [wx, wz] = toWorld(px, py);
      const g = new THREE.Group();
      put(g, slab(0.78, 0.7, 0.4, 0.28), col, 0.95, 0, 0, 0);
      put(g, slab(0.78, 0.2, 0.62, 0.12), col, 0.95, 0, 0.28, -0.35);
      for (const sgn of [-1, 1]) put(g, slab(0.14, 0.62, 0.52, 0.06), col, 0.95, sgn * 0.4, 0, -0.02);
      const cu = put(g, reg(new THREE.SphereGeometry(0.19, 16, 10)), 0xe4b95c, 0.95, 0.12, 0.5, -0.14);
      cu.scale.set(1, 1, 0.4);
      cu.rotation.x = -0.3;
      g.position.set(wx, 0.05, wz);
      g.rotation.y = Math.atan2(faceX - px, faceY - py);
      scene.add(g);
    };
    loungeChair(600, 280, 622, 340, 0xcdbfa4);
    loungeChair(600, 394, 622, 340, 0xcdbfa4);
    // curved low tables that follow the sofa's curve
    const curvedTable = (pts: [number, number][], tw: number, top = 0.46) => {
      const P = catmull(pts, 16);
      const left: [number, number][] = [], right: [number, number][] = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        // rounded pebble: the width swells in the middle and closes in a round end
        const t = i / (P.length - 1);
        const half = (tw / 2) * Math.max(Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)), 0.03);
        left.push([P[i][0] + nx * half, P[i][1] + ny * half]);
        right.push([P[i][0] - nx * half, P[i][1] - ny * half]);
      }
      const loop = [...left, ...right.reverse()];
      const mk = (inset: number, depth: number, y0: number, color: number, rough: number) => {
        const sh = new THREE.Shape();
        loop.forEach((pt, i) => {
          const [wx, wz] = toWorld(pt[0], pt[1]);
          if (i === 0) sh.moveTo(wx, -wz); else sh.lineTo(wx, -wz);
        });
        const g = reg(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 }));
        g.rotateX(-Math.PI / 2);
        const m = new THREE.Mesh(g, mat(color, rough));
        m.position.y = y0;
        m.castShadow = true;
        m.receiveShadow = true;
        scene.add(m);
        void inset;
      };
      mk(0, 0.035, top - 0.035, 0xf4efe4, 0.45);
      // pedestal: the same outline, narrower (a thinner copy of the centre line)
      const core = P.slice(Math.floor(P.length * 0.25), Math.ceil(P.length * 0.75) + 1).filter((_, i) => i % 3 === 0);
      for (let i = 0; i + 1 < core.length; i++) {
        const [ax, az] = toWorld(core[i][0], core[i][1]);
        const [bx2, bz2] = toWorld(core[i + 1][0], core[i + 1][1]);
        const len = Math.hypot(bx2 - ax, bz2 - az);
        const pm = new THREE.Mesh(reg(new THREE.BoxGeometry(len + 0.02, top - 0.04, 0.1)), mat(0x8a6a48, 0.7));
        pm.position.set((ax + bx2) / 2, (top - 0.04) / 2, (az + bz2) / 2);
        pm.rotation.y = Math.atan2(-(bz2 - az), bx2 - ax);
        pm.castShadow = true;
        scene.add(pm);
      }
    };
    curvedTable([[590, 298], [602, 316], [600, 336]], 30);
    curvedTable([[602, 342], [598, 360], [586, 378]], 30);

    type Board = { id: string; mesh: THREE.Mesh; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture };
    const boards: Board[] = [];
    let vacGroup: THREE.Group | null = null;
    let vacLidar: THREE.Mesh | null = null;
    let vacLed: THREE.Mesh | null = null;
    let doorMesh: THREE.Mesh | null = null;
    let doorHandle: THREE.Mesh | null = null;
    // ---------- Campfire: whiteboard wall on the kitchen sliding door, shelf where the old sofa stood ----------
    {
      const frame = mat(0xb8bcc2, 0.4);
      const woodDoor = mat(0xd9b27a, 0.6);
      const board = (id: string, y0: number, y1: number, xOff: number, hh: number, yc: number, edge: THREE.Material, both = false) => {
        const [bx0, bz0] = toWorld(413.5, y0);
        const [, bz1] = toWorld(413.5, y1);
        // each board has its own canvas, so people can draw on it; a few marks and one note are there to start with
        const cw = Math.max(64, Math.round((bz1 - bz0) * 600)), ch = Math.round(hh * 600);
        const canvas = document.createElement("canvas");
        canvas.width = cw; canvas.height = ch;
        const ctx = canvas.getContext("2d")!;
        const paintDefault = () => {
          ctx.fillStyle = "#fbfbf8"; ctx.fillRect(0, 0, cw, ch);
          ctx.lineCap = "round"; ctx.lineJoin = "round";
          const cols = ["#2a5db0", "#c8402f", "#2c8a55"];
          ctx.lineWidth = 6;
          for (let i = 0; i < 2; i++) {
            ctx.strokeStyle = cols[(i + id.length) % 3];
            ctx.beginPath();
            let x = cw * (0.2 + 0.3 * i), y = ch * (0.3 + 0.25 * i);
            ctx.moveTo(x, y);
            for (let k = 0; k < 5; k++) { x += Math.sin(i * 3 + k) * 28 + 14; y += Math.cos(i * 2 + k * 1.7) * 24; ctx.lineTo(x, y); }
            ctx.stroke();
          }
          if (id !== "n") {
            ctx.fillStyle = "#ffe38a";
            ctx.save(); ctx.translate(cw * 0.55, ch * 0.62); ctx.rotate(-0.04);
            ctx.fillRect(0, 0, 100, 100);
            ctx.strokeStyle = "#555"; ctx.lineWidth = 4;
            for (let l = 0; l < 3; l++) { ctx.beginPath(); ctx.moveTo(12, 30 + l * 24); ctx.lineTo(56 + l * 10, 30 + l * 24); ctx.stroke(); }
            ctx.restore();
          }
        };
        paintDefault();
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        reg(tex);
        const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 });
        reg(faceMat);
        const bg = reg(new THREE.BoxGeometry(0.05, hh, bz1 - bz0));
        const wb = new THREE.Mesh(bg, [faceMat, both ? faceMat : edge, edge, edge, edge, edge]);
        boards.push({ id, mesh: wb, canvas, ctx, tex });
        wb.position.set(bx0 + xOff, yc, (bz0 + bz1) / 2);
        wb.castShadow = true;
        scene.add(wb);
        return { bx0, bz0, bz1, wb };
      };
      // fixed board on the wall between the entrance partition and the doorway
      const fx = board("n", 203, 230, 0.03, 1.15, 1.5, frame);
      const tray = new THREE.Mesh(reg(new THREE.BoxGeometry(0.07, 0.03, (fx.bz1 - fx.bz0) * 0.85)), frame);
      tray.position.set(fx.bx0 + 0.06, 0.9, (fx.bz0 + fx.bz1) / 2);
      scene.add(tray);
      for (let i = 0; i < 3; i++) {
        const mk = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.009, 0.009, 0.12, 8)), mat([0x2a5db0, 0xc8402f, 0x2c8a55][i], 0.5));
        mk.rotation.x = Math.PI / 2;
        mk.position.set(fx.bx0 + 0.08, 0.93, (fx.bz0 + fx.bz1) / 2 - 0.1 + i * 0.1);
        scene.add(mk);
      }
      // a second fixed whiteboard south of the doorway
      const fx2 = board("s", 285, 350, 0.03, 1.15, 1.5, frame);
      const tray2 = new THREE.Mesh(reg(new THREE.BoxGeometry(0.07, 0.03, (fx2.bz1 - fx2.bz0) * 0.85)), frame);
      tray2.position.set(fx2.bx0 + 0.06, 0.9, (fx2.bz0 + fx2.bz1) / 2);
      scene.add(tray2);
      // the kitchen door is a sliding door with a whiteboard on both faces; it opens to the south, in front of the second board
      const sd = board("door", 283, 327, 0.11, 2.0, 1.05, woodDoor, true);
      const [, rz0] = toWorld(413.5, 226);
      const [, rz1] = toWorld(413.5, 332);
      const rail = new THREE.Mesh(reg(new THREE.BoxGeometry(0.06, 0.05, rz1 - rz0)), mat(0x2a2826, 0.5));
      rail.position.set(sd.bx0 + 0.11, 2.1, (rz0 + rz1) / 2);
      scene.add(rail);
      const handle = new THREE.Mesh(reg(new THREE.BoxGeometry(0.03, 0.3, 0.03)), mat(0x3a3a3a, 0.4));
      handle.position.set(sd.bx0 + 0.16, 1.0, sd.bz0 + 0.06);
      scene.add(handle);
      doorMesh = sd.wb;
      doorHandle = handle;
    }
    // robot vacuum, parked on its charging dock in the north-west corner of the Campfire (press E near it to start it)
    {
      const [vx, vz] = toWorld(430, 213);
      const vg = new THREE.Group();
      vg.position.set(vx, 0, vz);
      const body = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 28)), mat(0x2b2e33, 0.5));
      body.position.set(0, 0.045 + 0.04, 0);
      body.castShadow = true;
      vg.add(body);
      const top = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.15, 0.15, 0.006, 28)), mat(0x4a4f57, 0.35));
      top.position.set(0, 0.04 + 0.093, 0);
      vg.add(top);
      const lidar = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 14)), mat(0x1b1d21, 0.4));
      lidar.position.set(0, 0.04 + 0.11, 0);
      vg.add(lidar);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0xe0a05f });
      disposables.push(ledMat);
      const led = new THREE.Mesh(reg(new THREE.CircleGeometry(0.014, 10)), ledMat);
      led.rotation.x = -Math.PI / 2;
      led.position.set(0.09, 0.04 + 0.097, 0);
      vg.add(led);
      scene.add(vg);
      vacGroup = vg;
      vacLidar = lidar;
      vacLed = led;
      const [dxw, dzw] = toWorld(418, 213);
      const dock = new THREE.Mesh(reg(new THREE.BoxGeometry(0.1, 0.1, 0.2)), mat(0xe9e6de, 0.5));
      dock.position.set(dxw, 0.04 + 0.05, dzw);
      dock.castShadow = true;
      scene.add(dock);
    }
    // shelf: black metal frame, wooden boards, baskets and books
    {
      const [shx, shz] = toWorld(420, 395);
      const g = new THREE.Group();
      const W = 1.4, D = 0.34, H = 1.75;
      for (const sx of [-W / 2, W / 2]) for (const sz of [-D / 2, D / 2]) put(g, reg(new THREE.BoxGeometry(0.03, H, 0.03)), 0x2b2b2d, 0.5, sx, H / 2, sz);
      const tiers = [0.05, 0.5, 0.95, 1.4, H - 0.02];
      const colr = [0xd8483f, 0x2f7f86, 0xe4b95c, 0x24386b, 0x6aa04f, 0xf2735a];
      const bx3 = (w: number, h: number, d: number, c: number, x: number, y: number, z: number, ry = 0) => {
        const m = put(g, reg(new THREE.BoxGeometry(w, h, d)), c, 0.6, x, y, z);
        m.rotation.y = ry;
        return m;
      };
      const tex = (draw: (c: CanvasRenderingContext2D, n: number) => void, n = 64) => {
        const cv2 = document.createElement("canvas");
        cv2.width = n; cv2.height = n;
        draw(cv2.getContext("2d")!, n);
        const t = new THREE.CanvasTexture(cv2);
        t.colorSpace = THREE.SRGBColorSpace;
        reg(t);
        return t;
      };
      // chess: a board with the pieces set up
      const chess = (x: number, y: number) => {
        const top = new THREE.MeshStandardMaterial({ map: tex((c, n) => { for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { c.fillStyle = (r + q) % 2 ? "#5b3a24" : "#e6cf9d"; c.fillRect((q * n) / 8, (r * n) / 8, n / 8, n / 8); } }, 128), roughness: 0.6 });
        reg(top);
        const side = mat(0x4a2f1c, 0.7);
        const bd = new THREE.Mesh(reg(new THREE.BoxGeometry(0.3, 0.02, 0.3)), [side, side, top, side, side, side]);
        bd.position.set(x, y + 0.025, 0);
        bd.castShadow = true;
        g.add(bd);
        const cell = 0.3 / 8;
        for (let q = 0; q < 8; q++) for (const [row, white] of [[1, false], [6, true]] as [number, boolean][]) {
          const pawn = put(g, reg(new THREE.CylinderGeometry(0.009, 0.011, 0.03, 10)), white ? 0xf3ecd8 : 0x23201c, 0.5, x - 0.15 + cell * (q + 0.5), y + 0.052, -0.15 + cell * (row + 0.5));
          pawn.castShadow = true;
        }
        const back = [0.044, 0.036, 0.04, 0.052, 0.062, 0.04, 0.036, 0.044];
        for (let q = 0; q < 8; q++) for (const [row, white] of [[0, false], [7, true]] as [number, boolean][]) {
          const pc = put(g, reg(new THREE.CylinderGeometry(0.008, 0.012, back[q], 10)), white ? 0xf3ecd8 : 0x23201c, 0.5, x - 0.15 + cell * (q + 0.5), y + 0.035 + back[q] / 2, -0.15 + cell * (row + 0.5));
          pc.castShadow = true;
        }
      };
      // a Rubik's cube with a scrambled face on every side
      const rubik = (x: number, y: number, z: number, ry: number) => {
        const cols = ["#f4f4f1", "#d8283a", "#ee7a1c", "#1f54b8", "#2a9a48", "#f2d21c"];
        const faces = [0, 1, 2, 3, 4, 5].map((f) => { const m = new THREE.MeshStandardMaterial({ map: tex((c, n) => { c.fillStyle = "#111"; c.fillRect(0, 0, n, n); for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { c.fillStyle = cols[(f * 2 + r * 3 + q * 5 + (r * q)) % 6]; c.fillRect(q * (n / 3) + 2, r * (n / 3) + 2, n / 3 - 4, n / 3 - 4); } }), roughness: 0.4 }); reg(m); return m; });
        const cube = new THREE.Mesh(reg(new THREE.BoxGeometry(0.06, 0.06, 0.06)), faces);
        cube.position.set(x, y + 0.045, z);
        cube.rotation.y = ry;
        cube.castShadow = true;
        g.add(cube);
      };
      // LEGO: a small house on a baseplate and a few loose bricks
      const lego = (x: number, y: number) => {
        bx3(0.2, 0.008, 0.15, 0x3c8d4a, x, y + 0.019, 0);
        const brick = (bx: number, by: number, bz: number, c: number, w = 0.04, d = 0.02) => {
          bx3(w, 0.018, d, c, bx, by, bz);
          for (let sx = 0; sx < Math.round(w / 0.02); sx++) for (let sz = 0; sz < Math.round(d / 0.02); sz++) put(g, reg(new THREE.CylinderGeometry(0.006, 0.006, 0.005, 8)), c, 0.5, bx - w / 2 + 0.01 + sx * 0.02, by + 0.0115, bz - d / 2 + 0.01 + sz * 0.02);
        };
        const base = y + 0.032;
        for (let row = 0; row < 3; row++) for (let q = 0; q < 4; q++) { if (row === 1 && (q === 1 || q === 2)) continue; brick(x - 0.075 + q * 0.04 + (row % 2) * 0.01, base + row * 0.018, -0.03, [0xd8483f, 0xe4b95c, 0xd8483f][row]); }
        for (let q = 0; q < 4; q++) brick(x - 0.075 + q * 0.04, base + 0.054, -0.03, 0x24386b);
        brick(x + 0.04, base, 0.04, 0xf4f4f1, 0.04, 0.04);
        brick(x - 0.06, base, 0.045, 0xe4b95c, 0.04, 0.02);
        brick(x + 0.1, base, 0.03, 0x2f7f86, 0.02, 0.04);
      };
      // Jenga: a tower of sticks with the top layers half pulled
      const jenga = (x: number, y: number) => {
        for (let l = 0; l < 11; l++) {
          const turn = l % 2 === 1;
          const n = l >= 9 ? 2 : 3;
          for (let k = 0; k < n; k++) {
            const off = (k - 1) * 0.026;
            bx3(turn ? 0.078 : 0.026, 0.015, turn ? 0.026 : 0.078, 0xd9b27a, x + (turn ? 0 : off), y + 0.0235 + l * 0.0155, turn ? off : 0, 0);
          }
        }
        bx3(0.026, 0.015, 0.078, 0xd9b27a, x + 0.12, y + 0.0235, 0.02, 0.5);
      };
      tiers.forEach((ty, ti) => {
        put(g, reg(new THREE.BoxGeometry(W, 0.03, D)), 0xc99a5b, 0.7, 0, ty, 0);
        if (ti >= tiers.length - 1) return;
        const y0 = ty + 0.015;
        if (ti === 0) {
          // board-game boxes and a jigsaw
          for (let k = 0; k < 3; k++) { bx3(0.3, 0.05, 0.22, colr[k], -0.5, y0 + 0.025 + k * 0.05, 0, k * 0.08); bx3(0.18, 0.006, 0.12, 0xf4f1e8, -0.5, y0 + 0.052 + k * 0.05, 0, k * 0.08); }
          for (let k = 0; k < 2; k++) bx3(0.34, 0.06, 0.24, colr[3 + k], -0.1, y0 + 0.03 + k * 0.06, 0, -k * 0.05);
          bx3(0.26, 0.045, 0.19, 0xf2735a, 0.33, y0 + 0.0225, 0);
          bx3(0.26, 0.045, 0.19, 0x2f7f86, 0.33, y0 + 0.0675, 0, 0.12);
          bx3(0.18, 0.28, 0.04, 0xe4b95c, 0.58, y0 + 0.14, 0.05, 0.25);
        } else if (ti === 1) {
          chess(-0.38, y0);
          jenga(0.15, y0);
          for (let k = 0; k < 3; k++) bx3(0.016, 0.016, 0.016, 0xf4f1e8, 0.46 + k * 0.03, y0 + 0.008, -0.05 + (k % 2) * 0.07, k);
        } else if (ti === 2) {
          lego(-0.35, y0);
          rubik(0.0, y0, -0.04, 0.3);
          rubik(0.085, y0, 0.05, -0.4);
          bx3(0.16, 0.07, 0.12, 0xd8483f, 0.38, y0 + 0.035, 0);
          for (let k = 0; k < 6; k++) bx3(0.03, 0.018, 0.02, colr[k % 6], 0.34 + (k % 3) * 0.035, y0 + 0.078, -0.02 + Math.floor(k / 3) * 0.03, k * 0.4);
        } else {
          // sketchbooks, a jar of pencils and card decks
          for (let k = 0; k < 4; k++) { bx3(0.022, 0.3, 0.22, colr[(k * 2) % 6], -0.58 + k * 0.03, y0 + 0.15, 0); bx3(0.024, 0.3, 0.012, 0xf4f1e8, -0.58 + k * 0.03, y0 + 0.15, 0.105); }
          put(g, reg(new THREE.CylinderGeometry(0.055, 0.05, 0.12, 14)), 0xe9e0cc, 0.8, -0.2, y0 + 0.06, 0);
          for (let k = 0; k < 7; k++) { const st = put(g, reg(new THREE.CylinderGeometry(0.006, 0.006, 0.2, 5)), colr[k % 6], 0.6, -0.2 + Math.cos(k) * 0.025, y0 + 0.15, Math.sin(k) * 0.025); st.rotation.set(Math.sin(k) * 0.18, 0, Math.cos(k) * 0.18); }
          bx3(0.06, 0.025, 0.09, 0x24386b, 0.1, y0 + 0.0125, 0.03, 0.2);
          bx3(0.06, 0.025, 0.09, 0xd8483f, 0.18, y0 + 0.0125, -0.03, -0.1);
          bx3(0.2, 0.03, 0.14, 0x6aa04f, 0.45, y0 + 0.015, 0, 0.1);
        }
      });
      g.position.set(shx, 0.04, shz);
      g.rotation.y = -Math.PI / 2; // long side along the wall, open to the east
      scene.add(g);
    }

    // A/C unit that already stands in the Campfire's south-east corner, tucked behind the fin wall
    rect(670, 370, 685, 445, 0.62, 0xe9e6de, 0, 0.5);
    rect(671, 372, 684, 443, 0.012, 0x8a8f94, 0.62, 0.6);
    for (let k = 0; k < 7; k++) bx(0.012, 0.2, 0.5, 0xb7bbc0, 671.5, 380 + k * 10, 0.18, 0.4);

    // Hideout heating and air, as in the photos (IMG_9215, IMG_9617, IMG_9108): a white floor radiator cabinet with a slotted top along the foot of the grey wall, and a louvred vent grille high on the wall above it
    rect(312, 450, 402, 462, 0.46, 0xf1f1ee, 0, 0.5);
    rect(317, 452, 397, 460, 0.012, 0x8a8f94, 0.46, 0.6);
    for (let i = 0; i < 14; i++) bx(0.02, 0.2, 0.012, 0xb7bbc0, 320 + i * 5.8, 462.4, 0.08, 0.4);
    bx(0.34, 0.17, 0.03, 0x9aa0a6, 357, 449.8, 1.9, 0.4);

    // ---------- plant wall in the opening between the Campfire and the glass room ----------
    {
      const [pw0x, pwz] = toWorld(465, 429);
      const [pw1x] = toWorld(547, 429);
      const w = pw1x - pw0x;
      const cxm = (pw0x + pw1x) / 2;
      put(scene, reg(new THREE.BoxGeometry(w, 0.42, 0.44)), 0x8a6a48, 0.8, cxm, 0.21 + 0.04, pwz);
      const n = 620;
      const lg = reg(new THREE.SphereGeometry(1, 7, 5));
      const inst = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), n);
      reg(inst.material as THREE.Material);
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      const greens = [0x3f7d3a, 0x4f8f45, 0x2f6b3a, 0x6aa04f, 0x588a3e, 0x7fae5a];
      for (let i = 0; i < n; i++) {
        const u = rnd2(), v = rnd2();
        const hTop = 1.1 + rnd2() * 0.14;
        const y = 0.5 + v * (hTop - 0.5);
        const x = cxm - w / 2 + 0.05 + u * (w - 0.1);
        const z = pwz + (rnd2() < 0.5 ? -1 : 1) * (0.1 + rnd2() * 0.1);
        dummy.position.set(x, y, z);
        dummy.rotation.set(rnd2() * 3, rnd2() * 3, rnd2() * 3);
        const sz = 0.07 + rnd2() * 0.07;
        dummy.scale.set(sz * 1.3, sz * 0.5, sz * 0.9);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        inst.setColorAt(i, col.setHex(greens[(rnd2() * greens.length) | 0]));
      }
      inst.castShadow = true;
      scene.add(inst);
      // a dense core so light does not pass straight through the leaves
      put(scene, reg(new THREE.BoxGeometry(w - 0.06, 0.62, 0.16)), 0x3a6f35, 1, cxm, 0.5 + 0.36, pwz);
    }

    // ---------- Hidden Forest: tables and red chairs, as the team placed them ----------
    {
      const whiteTable = (x0: number, y0: number, x1: number, y1: number, h = 0.74) => {
        rect(x0, y0, x1, y1, 0.035, 0xf4f4f1, h - 0.035, 0.35);
        for (const [lx, ly] of [[x0 + 3, y0 + 3], [x1 - 3, y0 + 3], [x0 + 3, y1 - 3], [x1 - 3, y1 - 3]] as [number, number][]) {
          cy(0.022, h - 0.07, 0xa9aeb3, lx, ly, 0.06, 0.3, 8);
          cy(0.03, 0.05, 0x2b2b2b, lx, ly, 0, 0.6, 8);
        }
      };
      whiteTable(449, 492, 503, 537);
      whiteTable(504, 492, 558, 537);
      for (const [px, py] of [[466, 476], [503, 476], [540, 476]] as [number, number][]) chair(px, py, 0);
      for (const [px, py] of [[466, 553], [503, 553], [540, 553]] as [number, number][]) chair(px, py, Math.PI);
    }

    // ---------- Pond: a soft blue rug and four bean bags near the floor ----------
    {
      const [qx, qz] = toWorld(357, 513);
      const blob = new THREE.Shape();
      const N = 40;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = 0.92 + 0.1 * Math.sin(a * 3 + 0.6) + 0.06 * Math.sin(a * 5 + 1.3);
        const x = Math.cos(a) * r * 1.12, y = Math.sin(a) * r * 0.92;
        if (i === 0) blob.moveTo(x, y); else blob.lineTo(x, y);
      }
      const rg = reg(new THREE.ExtrudeGeometry(blob, { depth: 0.012, bevelEnabled: false }));
      rg.rotateX(-Math.PI / 2);
      const rugM = new THREE.Mesh(rg, mat(0x9fc9dd, 1));
      rugM.position.set(qx, 0.041, qz);
      rugM.receiveShadow = true;
      scene.add(rugM);
      const ring = reg(new THREE.TorusGeometry(0.55, 0.012, 6, 56));
      const rm = new THREE.Mesh(ring, mat(0xcfe8f6, 1));
      rm.rotation.x = -Math.PI / 2;
      rm.position.set(qx + 0.1, 0.056, qz);
      scene.add(rm);
      const beanCols = [0xe9d8b4, 0xe3cfa6, 0xeedfc0, 0xdcc79b];
      ([[336, 488], [388, 500], [380, 556]] as [number, number][]).forEach(([px, py], i) => {
        const [wx, wz] = toWorld(px, py);
        const bg = reg(new THREE.SphereGeometry(0.46, 28, 18));
        const bean = new THREE.Mesh(bg, mat(beanCols[i], 1));
        bean.scale.set(1, 0.62, 1.05);
        bean.position.set(wx, 0.04 + 0.46 * 0.62 - 0.02, wz);
        bean.rotation.y = i * 1.3;
        bean.castShadow = true;
        bean.receiveShadow = true;
        scene.add(bean);
        const dent = new THREE.Mesh(reg(new THREE.SphereGeometry(0.22, 16, 10)), mat(beanCols[i], 1));
        dent.scale.set(1.2, 0.18, 1);
        dent.position.set(wx + 0.05, 0.04 + 0.46 * 1.1, wz);
        scene.add(dent);
      });
    }

    // ---------- curtains: guard curtain drawn, Pond curtain gathered (it can be drawn) ----------
    // ---------- name signs (proposal): hung just inside each place, facing the people who arrive from the Campfire ----------
    const nameSign = (text: string, px: number, py: number, cy: number, topY: number, rotY: number, w = 1.0, h = 0.3) => {
      const c = document.createElement("canvas");
      c.width = 512; c.height = Math.round((512 * h) / w);
      const g = c.getContext("2d")!;
      g.fillStyle = "#d9b27a"; g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = "#8a6a48"; g.lineWidth = 6; g.strokeRect(6, 6, c.width - 12, c.height - 12);
      g.fillStyle = "#3b2a1a"; g.textAlign = "center"; g.textBaseline = "middle";
      if (h > w * 1.5) {
        // vertical sign: the letters stay upright and stack top to bottom
        const letters = text.toUpperCase().split("");
        const step = (c.height - 40) / letters.length;
        g.font = `600 ${Math.round(Math.min(c.width * 0.62, step * 0.8))}px Georgia, serif`;
        letters.forEach((ch, k) => g.fillText(ch, c.width / 2, 20 + step * (k + 0.5)));
      } else {
        g.font = `italic 600 ${Math.round(c.height * 0.5)}px Georgia, serif`;
        g.fillText(text, c.width / 2, c.height / 2 + 4);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      reg(t);
      const tb = t.clone();
      tb.wrapS = THREE.RepeatWrapping;
      tb.repeat.x = -1;
      tb.offset.x = 1;
      tb.needsUpdate = true;
      reg(tb);
      const [wx, wz] = toWorld(px, py);
      const grp = new THREE.Group();
      const edge = mat(0x8a6a48, 0.7);
      const m = new THREE.Mesh(reg(new THREE.BoxGeometry(w, h, 0.04)), [edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), new THREE.MeshStandardMaterial({ map: tb, roughness: 0.7 })]);
      m.castShadow = true;
      grp.add(m);
      const cableLen = Math.max(0.05, topY - (cy + h / 2));
      for (const sx of [-w * 0.38, w * 0.38]) {
        const cb = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.004, 0.004, cableLen, 4)), mat(0x1d1b18, 0.5));
        cb.position.set(sx, h / 2 + cableLen / 2, 0);
        grp.add(cb);
      }
      grp.position.set(wx, cy, wz);
      grp.rotation.y = rotY;
      scene.add(grp);
    };
    nameSign("Treehouse", 515, 194, 1.95, 2.2, Math.PI, 1.5, 0.4);
    nameSign("Clubhouse", 587, 320, 1.85, 2.3, Math.atan2(515 - 587, 200 - 320)); // horizontal like the others, turned to face the entrance door
    nameSign("Den", 503, 460, 2.0, roofH(toWorld(0, 460)[1]) - 0.02, Math.PI);
    nameSign("Hideout", 409, 505, 2.0, roofH(toWorld(0, 505)[1]) - 0.02, Math.PI);
    nameSign("Nest", 645, 460, 2.0, roofH(toWorld(0, 460)[1]) - 0.02, Math.PI);

    const pondCurtain = makeCurtain({ id: "pond", label: "Pond curtain", axis: "y", fixed: 409, a0: 450, a1: 575, anchor: "max", H: 2.08 });
    pondCurtain.update(0);

    // ---------- sun: ceiling, header and shadow-only walls so the light only comes in where the building lets it ----------
    const ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    reg(ghost);
    const shadowBox = (x0: number, y0: number, x1: number, y1: number, h: number, base = 0) => {
      const [wx0, wz0] = toWorld(x0, y0);
      const [wx1, wz1] = toWorld(x1, y1);
      const m = new THREE.Mesh(reg(new THREE.BoxGeometry(Math.abs(wx1 - wx0), h, Math.abs(wz1 - wz0))), ghost);
      m.position.set((wx0 + wx1) / 2, base + h / 2, (wz0 + wz1) / 2);
      m.castShadow = true;
      scene.add(m);
    };
    {
      const CEIL = 2.3;
      const [cx0, cz0] = toWorld(410, 197);
      const [cx1, cz1] = toWorld(685, 447);
      const cg = reg(new THREE.PlaneGeometry(cx1 - cx0, cz1 - cz0));
      const ceil = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 1 }));
      reg(ceil.material as THREE.Material);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set((cx0 + cx1) / 2, CEIL, (cz0 + cz1) / 2);
      ceil.castShadow = true;
      scene.add(ceil);
      shadowBox(410, 445, 685, 449, ridge - CEIL, CEIL); // header wall above the opening
      shadowBox(408, 197, 414, 447, CEIL); // west wall, full height
      shadowBox(410, 195, 685, 199, CEIL); // north partition
    }

    // ---------- sun light, driven by date and time ----------
    const sunLight = sun;
    const sunTarget = new THREE.Object3D();
    sunTarget.position.set(2.5, 0, 2.2);
    scene.add(sunTarget);
    sunLight.target = sunTarget;
    const THETA = 9; // assumed: the model's west points about 9 degrees off true north (to be checked on site)
    const shadowPts = [-0.7, 6.9].flatMap((x) => [-0.9, 6.0].flatMap((z) => [-0.05, 3.3].map((y) => new THREE.Vector3(x, y, z))));
    const setSun = (dateStr: string, minutes: number) => {
      const { alt, az } = sunPos(dateStr, minutes);
      const t = (THETA * Math.PI) / 180, b = (az * Math.PI) / 180;
      const E = Math.sin(b), N = Math.cos(b);
      const hx = E * -Math.sin(t) + N * -Math.cos(t);
      const hy = E * -Math.cos(t) + N * Math.sin(t);
      const ca = Math.cos((alt * Math.PI) / 180), sa = Math.sin((alt * Math.PI) / 180);
      const up = alt > 0.5;
      sunLight.visible = up;
      sunLight.position.set(sunTarget.position.x + hx * ca * 30, Math.max(sa, 0.02) * 30, sunTarget.position.z + hy * ca * 30);
      // low suns graze the floor, so lift the strength until the light patches stay readable
      const boost = Math.min(3.2, 0.32 / Math.max(sa, 0.05));
      sunLight.intensity = up ? 2.1 * Math.max(1, boost) : 0;
      sunLight.color.setHex(alt < 12 ? 0xffd9a8 : alt < 25 ? 0xffeacc : 0xfff6e8);
      hemi.intensity = up ? 1.0 : 0.6;
      sunLight.updateMatrixWorld();
      sunTarget.updateMatrixWorld();
      const sc = sunLight.shadow.camera;
      sunLight.shadow.updateMatrices(sunLight);
      let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9, mnz = 1e9, mxz = -1e9;
      const v2 = new THREE.Vector3();
      for (const p of shadowPts) {
        v2.copy(p).applyMatrix4(sc.matrixWorldInverse);
        mnx = Math.min(mnx, v2.x); mxx = Math.max(mxx, v2.x);
        mny = Math.min(mny, v2.y); mxy = Math.max(mxy, v2.y);
        mnz = Math.min(mnz, v2.z); mxz = Math.max(mxz, v2.z);
      }
      sc.left = mnx; sc.right = mxx; sc.bottom = mny; sc.top = mxy;
      sc.near = Math.max(0.1, -mxz - 6); sc.far = -mnz + 6;
      sc.updateProjectionMatrix();
      return { alt, az };
    };
    sunApi.current = { set: (d, m) => { setSun(d, m); } };



    // ---------- YOU: a playable avatar that starts in the entrance lobby ----------
    type Disc = [number, number, number];
    const curtains = [pondCurtain];
    const WALK: Rect[] = [
      [523, -50, 683, 103], [22, 97, 683, 195], [125, 191, 162, 203], [108, 197, 410, 417], [406, 232, 418, 276],
      [412, 197, 683, 455], [470, 191, 560, 203], [307, 445, 683, 536], [349, 532, 683, 575],
    ];
    const BLOCK: Rect[] = [
      [100, 98, 130, 118], [143, 98, 173, 118], [186, 98, 214, 118], // bins
      [596, 148, 666, 168], [660, 150, 685, 194], // guard desk and shelving
      [564, 77, 600, 87], [636, 73, 670, 91], // swing gate and turnstile
      [519, -9, 610, -3], [665, -9, 685, -3], // lobby door set
      [183, 200, 370, 225], [372, 194, 410, 231], [183, 272, 357, 315], [183, 387, 410, 419], [105, 405, 183, 419], [380, 293, 402, 315], // kitchen
      [618, 281, 662, 381], [580, 262, 620, 298], [580, 376, 620, 412], [576, 296, 614, 340], [574, 340, 614, 382], // sofa group
      [411, 360, 429, 430], [670, 370, 685, 445], [465, 418, 547, 440], [305, 449, 410, 464], // shelf, A/C, plant wall, Hideout radiator
      [449, 492, 558, 537], // Hidden Forest tables
      [601, 524, 647, 572], [637, 458, 685, 508], // Nest bean bag loungers
    ];
    const DISCS: Disc[] = [
      [466, 476, 4], [503, 476, 4], [540, 476, 4], [466, 553, 4], [503, 553, 4], [540, 553, 4], // chairs
      [336, 488, 20], [388, 500, 20], [380, 556, 20], // bean bags
      [628, 180, 14], // guard
    ];
    const finDiscs = (pts: [number, number][]) => {
      const P = catmull(pts, 8);
      let last: [number, number] | null = null;
      for (const pt of P) {
        if (!last || Math.hypot(pt[0] - last[0], pt[1] - last[1]) > 12) { DISCS.push([pt[0], pt[1], 6]); last = pt; }
      }
    };
    finDiscs([[600, 208], [650, 214], [672, 236], [676, 290], [676, 360], [666, 410], [652, 436], [646, 456], [634, 469], [618, 474]]);
    finDiscs([[597, 512], [595, 535], [595, 558], [595, 574]]);
    const R = 7;
    const inRect = (x: number, y: number, r: Rect, pad = 0) => x > r[0] - pad && x < r[2] + pad && y > r[1] - pad && y < r[3] + pad;
    const SAMPLES: [number, number][] = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R], [R * 0.7, R * 0.7], [-R * 0.7, R * 0.7], [R * 0.7, -R * 0.7], [-R * 0.7, -R * 0.7]];
    const canStand = (x: number, y: number) => {
      for (const [dx, dy] of SAMPLES) {
        const px = x + dx, py = y + dy;
        if (!WALK.some((r) => inRect(px, py, r))) return false;
      }
      for (const b of BLOCK) if (inRect(x, y, b, R * 0.9)) return false;
      for (const [cx, cy, cr] of DISCS) if (Math.hypot(x - cx, y - cy) < cr + R * 0.9) return false;
      return true;
    };
    // the Pond curtain, when drawn, blocks the way
    for (const c of curtains) BLOCK.push(c.block);
    // the kitchen's sliding door: open by default, it blocks the doorway when closed
    const DOOR_ON: Rect = [409, 232, 417, 276];
    const DOOR_OFF: Rect = [-90, -90, -89, -89];
    const doorBlock: Rect = [...DOOR_OFF];
    BLOCK.push(doorBlock);
    // the Treehouse entrance: a double glass door; open by default, it blocks the doorway when closed
    const ENT_ON: Rect = [470, 192, 560, 203];
    const entBlock: Rect = [...DOOR_OFF];
    BLOCK.push(entBlock);
    let entTarget = 1;
    let entCur = 1;
    const doorOpenZ = toWorld(413.5, 305)[1];
    const doorClosedZ = toWorld(413.5, 254)[1];
    const handleDz = doorMesh && doorHandle ? (doorHandle as THREE.Mesh).position.z - (doorMesh as THREE.Mesh).position.z : 0;
    let doorTarget = 1;
    let doorCur = 1;
    // the robot vacuum: it wanders over the Campfire floor while it is on
    const vac = { x: 430, y: 213, h: 0.6, on: false, turnIn: 3 };
    const toggleVac = () => {
      vac.on = !vac.on;
      if (vacLed) ((vacLed as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setHex(vac.on ? 0x5fe08a : 0xe0a05f);
    };
    const vacCan = (x: number, y: number) => {
      if (!inRect(x, y, [414, 199, 683, 449], -9)) return false;
      for (const b of BLOCK) if (inRect(x, y, b, 9)) return false;
      for (const [cx, cy, cr] of DISCS) if (Math.hypot(x - cx, y - cy) < cr + 9) return false;
      return Math.hypot(x - me.x, y - me.y) > 20;
    };

    const you = new THREE.Group();
    const shirt = mat(0xc8431f, 0.7);
    const trousers = mat(0x24386b, 0.8);
    const skin = mat(0xe6bfa0, 0.7);
    const hairM = mat(0x1d1b18, 0.8);
    const pack = mat(0x2a2f3a, 0.8);
    const addTo = (g: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => {
      disposables.push(geo);
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z);
      o.castShadow = true;
      g.add(o);
      return o;
    };
    addTo(you, new THREE.CapsuleGeometry(0.17, 0.46, 4, 10), shirt, 0, 1.12, 0);
    addTo(you, new THREE.SphereGeometry(0.13, 14, 12), skin, 0, 1.58, 0);
    const hair = addTo(you, new THREE.SphereGeometry(0.135, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM, 0, 1.6, -0.01);
    hair.rotation.x = -0.25;
    addTo(you, new THREE.BoxGeometry(0.3, 0.38, 0.14), pack, 0, 1.15, -0.2);
    const legL = new THREE.Group();
    const legR = new THREE.Group();
    legL.position.set(-0.08, 0.8, 0);
    legR.position.set(0.08, 0.8, 0);
    addTo(legL, new THREE.CapsuleGeometry(0.075, 0.55, 4, 8), trousers, 0, -0.38, 0);
    addTo(legR, new THREE.CapsuleGeometry(0.075, 0.55, 4, 8), trousers, 0, -0.38, 0);
    you.add(legL, legR);
    const me = { x: 565, y: 14, face: 0.36, moving: false };
    {
      const [yx0, yz0] = toWorld(me.x, me.y);
      you.position.set(yx0, 0, yz0);
    }
    scene.add(you);

    let mode: "orbit" | "enter" | "play" | "exit" | "draw" = "orbit";
    const saved = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), target: new THREE.Vector3(), fov: 36 };
    const keys = new Set<string>();
    const EYE = 1.35;
    let eye = EYE;
    let pitch = 0;
    const KEYS = new Set(["w", "a", "s", "d", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
    const keyName = (e: KeyboardEvent) => (e.code.startsWith("Key") ? e.code.slice(3).toLowerCase() : e.key);

    type Seat = { x: number; y: number; face: number; eye: number; out: [number, number] };
    const SEATS: Seat[] = [
      { x: 640, y: 305, face: -Math.PI / 2, eye: 1.12, out: [-40, 0] }, // Campfire sofa, three places, facing the rug
      { x: 640, y: 331, face: -Math.PI / 2, eye: 1.12, out: [-40, 0] },
      { x: 640, y: 357, face: -Math.PI / 2, eye: 1.12, out: [-40, 0] },
      { x: 600, y: 280, face: 0.35, eye: 1.0, out: [-36, 0] }, // lounge chairs
      { x: 600, y: 394, face: 2.75, eye: 1.0, out: [-36, 0] },
      { x: 466, y: 476, face: 0, eye: 1.08, out: [0, -34] }, // Hidden Forest chairs
      { x: 503, y: 476, face: 0, eye: 1.08, out: [0, -34] },
      { x: 540, y: 476, face: 0, eye: 1.08, out: [0, -34] },
      { x: 466, y: 553, face: Math.PI, eye: 1.08, out: [0, 34] },
      { x: 503, y: 553, face: Math.PI, eye: 1.08, out: [0, 34] },
      { x: 540, y: 553, face: Math.PI, eye: 1.08, out: [0, 34] },
      { x: 336, y: 488, face: 0.5, eye: 0.92, out: [-30, -40] }, // Pond bean bags
      { x: 388, y: 500, face: -1.3, eye: 0.92, out: [40, 0] },
      { x: 380, y: 556, face: -2.57, eye: 0.92, out: [30, 38] },
      { x: 624, y: 548, face: Math.PI / 2, eye: 0.9, out: [44, 0] }, // Nest bean bag loungers
      { x: 661, y: 482, face: 0.82, eye: 0.9, out: [-30, 32] },
    ];
    let sitting: Seat | null = null;
    let sitT = 0;
    let shownHint: "sit" | "stand" | "curtain-close" | "curtain-open" | "door-close" | "door-open" | "ent-close" | "ent-open" | "vac-on" | "vac-off" | "guard" | null = null;
    let shownDraw = false;
    const angDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
    const nearestSeat = () => {
      let best: Seat | null = null;
      let bd = 60;
      for (const st of SEATS) { const d = Math.hypot(me.x - st.x, me.y - st.y); if (d < bd) { bd = d; best = st; } }
      return best;
    };
    const findFree = (x: number, y: number): [number, number] => {
      for (let r = 0; r <= 90; r += 8) {
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          if (canStand(px, py)) return [px, py];
        }
      }
      return [x, y];
    };
    const toggleDoor = () => {
      doorTarget = doorTarget > 0.5 ? 0 : 1;
      setDoorOpen(doorTarget > 0.5);
      if (doorTarget < 0.5 && Math.abs(me.x - 410) < 16 && me.y > 225 && me.y < 283) me.x = me.x < 410 ? 392 : 428;
    };
    const GUARD_LINES = ["Good afternoon. Please swipe your card at the gate.", "The Treehouse is just through the glass door.", "Need anything? I'm right here at the desk.", "Have a good one."];
    let guardI = 0;
    let guardTimer = 0;
    const talkGuard = () => {
      const gi = guardI++ % GUARD_LINES.length;
      const line = GUARD_LINES[gi];
      setGuardSay(line);
      if (audioRef.current?.on) audioRef.current.mumble(line);
      window.clearTimeout(guardTimer);
      guardTimer = window.setTimeout(() => setGuardSay(null), 6500);
    };
    const toggleEnt = () => {
      entTarget = entTarget > 0.5 ? 0 : 1;
      if (entTarget < 0.5 && Math.abs(me.y - 197) < 16 && me.x > 462 && me.x < 568) me.y = me.y < 197 ? 178 : 216;
    };
    const setCurtain = (c: Curtain, closed: boolean) => {
      c.target = closed ? 1 : 0;
      if (closed && Math.abs(me.x - c.fixed) < 16 && me.y > c.a0 - 15 && me.y < c.a1 + 15) me.x = me.x < c.fixed ? c.fixed - 18 : c.fixed + 18;
    };
    const curtainDist = (c: Curtain) => (me.y >= c.a0 - 15 && me.y <= c.a1 + 15 ? Math.abs(me.x - c.fixed) : Infinity);
    const nearestCurtain = (): [Curtain | null, number] => {
      let best: Curtain | null = null;
      let bd = Infinity;
      for (const c of curtains) { const d = curtainDist(c); if (d < bd) { bd = d; best = c; } }
      return [best, bd];
    };
    const nearestInteract = (): { kind: "curtain"; c: Curtain } | { kind: "seat"; st: Seat } | { kind: "door" } | { kind: "ent" } | { kind: "guard" } | { kind: "vacuum" } | null => {
      const st = nearestSeat();
      const ds = st ? Math.hypot(me.x - st.x, me.y - st.y) : Infinity;
      const [c, dc] = nearestCurtain();
      const dd = Math.hypot(me.x - 410, me.y - 254);
      const dv = Math.hypot(me.x - vac.x, me.y - vac.y);
      if (dv < 40 && dv <= ds && dv <= dc && dv <= dd) return { kind: "vacuum" };
      if (dd < 52 && dd <= ds && dd <= dc) return { kind: "door" };
      const dg = Math.hypot(me.x - 628, me.y - 180);
      if (dg < 62 && dg <= ds && dg <= dc && dg <= dd) return { kind: "guard" };
      const de = Math.hypot(me.x - 515, me.y - 197);
      if (de < 58 && de <= ds && de <= dc && de <= dd) return { kind: "ent" };
      if (c && dc < 44 && dc <= ds) return { kind: "curtain", c };
      return st ? { kind: "seat", st } : null;
    };
    const toggleSit = () => {
      if (mode !== "play") return;
      if (sitting) {
        const [fx, fy] = findFree(sitting.x + sitting.out[0], sitting.y + sitting.out[1]);
        me.x = fx; me.y = fy;
        sitting = null;
      } else {
        const what = nearestInteract();
        if (what?.kind === "vacuum") toggleVac();
        else if (what?.kind === "door") toggleDoor();
        else if (what?.kind === "ent") toggleEnt();
        else if (what?.kind === "guard") talkGuard();
        else if (what?.kind === "curtain") setCurtain(what.c, what.c.target < 0.5);
        else if (what?.kind === "seat") { sitting = what.st; sitT = 0; }
      }
    };
    // whiteboards: walk up and press R to draw
    const boardPlan = (b: Board): [number, number] => [b.mesh.position.x / S + CX, b.mesh.position.z / S + CZ];
    const nearestBoard = (): Board | null => {
      let best: Board | null = null;
      let bd = 80;
      for (const b of boards) { const [bx, by] = boardPlan(b); const d = Math.hypot(me.x - bx, me.y - by); if (d < bd) { bd = d; best = b; } }
      return best;
    };
    const drawQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
    const drawPos = new THREE.Vector3();
    const enterDraw = () => {
      if (mode !== "play" || sitting) return;
      const b = nearestBoard();
      if (!b) return;
      drawPos.set(b.mesh.position.x + 1.05, 1.35, b.mesh.position.z);
      mode = "draw";
      keys.clear();
      setDrawOn(true);
      if (document.pointerLockElement === renderer.domElement) document.exitPointerLock();
      renderer.domElement.style.cursor = "crosshair";
    };
    const exitDraw = () => {
      if (mode !== "draw") return;
      mode = "play";
      setDrawOn(false);
      renderer.domElement.style.cursor = "";
      capture();
    };
    const acv = renderer.domElement;
    const isLocked = () => document.pointerLockElement === acv;
    const capture = () => {
      try {
        const r = acv.requestPointerLock() as unknown as Promise<void> | undefined;
        r?.catch?.(() => {});
      } catch {
        /* not available: dragging still works */
      }
    };
    const typing = (e: KeyboardEvent) => { const t = e.target as HTMLElement | null; return !!t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.isContentEditable); };
    const onKeyDown = (e: KeyboardEvent) => {
      if (typing(e)) return;
      if (mode === "draw") {
        const kd = keyName(e);
        if (kd === "r" || e.key === "Escape") { e.preventDefault(); if (!e.repeat) exitDraw(); }
        return;
      }
      if (mode !== "play" && mode !== "enter") return;
      const k = keyName(e);
      if (k === "r" && !e.repeat) { e.preventDefault(); enterDraw(); return; }
      if (KEYS.has(k)) {
        keys.add(k);
        e.preventDefault();
        if (sitting && (k === "w" || k === "ArrowUp" || k === "s" || k === "ArrowDown") && !e.repeat) toggleSit();
      }
      if (k === "e" || e.code === "Space") { e.preventDefault(); if (!e.repeat) toggleSit(); }
      if (k === "f" && !e.repeat && mode === "play") {
        // read why the nearest part looks the way it does; F again closes the card
        if (selRef.current !== null) { setSel(null); } else {
          let bi = -1, bd = 130;
          RATIONALE.forEach((m, i) => { const d = Math.hypot(me.x - m.at[0], me.y - m.at[1]); if (d < bd) { bd = d; bi = i; } });
          if (bi >= 0) setSel(bi);
        }
      }
      if (e.key === "Escape") avatarApi.current?.stop();
    };
    const onKeyUp = (e: KeyboardEvent) => { if (typing(e)) return; keys.delete(keyName(e)); };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const eyeQuat = new THREE.Quaternion();
    const eul = new THREE.Euler(0, 0, 0, "YXZ");
    const eyePos = new THREE.Vector3();
    const setEyePose = () => {
      const [wx, wz] = toWorld(me.x, me.y);
      eyePos.set(wx, eye, wz);
      eul.set(pitch, me.face + Math.PI, 0, "YXZ");
      eyeQuat.setFromEuler(eul);
    };
    const raiseWalls = (up: boolean) => {
      for (const h of wallHung) h.m.position.y = up ? h.high : h.low;
      for (const { m, h } of wallMeshes) {
        const k = up ? 2.3 / h : 1;
        m.scale.y = k;
        m.position.y = 0.04 + (h * k) / 2;
      }
    };
    let touchedByPlay = false;
    const startPlay = () => {
      if (mode !== "orbit") return;
      saved.pos.copy(camera.position);
      saved.quat.copy(camera.quaternion);
      saved.target.copy(controls.target);
      saved.fov = camera.fov;
      controls.autoRotate = false;
      controls.enabled = false;
      pitch = 0;
      you.visible = false;
      raiseWalls(true);
      mode = "enter";
      touchedByPlay = true;
      setWalking(true);
      setSel(null);
      setCommenting(false);
      setDraft(null);
      capture();
      mount.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    };
    const stopPlay = () => {
      if (mode === "draw") exitDraw();
      if (mode !== "play" && mode !== "enter") return;
      if (sitting) { const [fx, fy] = findFree(sitting.x + sitting.out[0], sitting.y + sitting.out[1]); me.x = fx; me.y = fy; sitting = null; }
      keys.clear();
      you.visible = true;
      raiseWalls(false);
      mode = "exit";
      setWalking(false);
      if (isLocked()) document.exitPointerLock();
    };
    avatarApi.current = {
      start: startPlay,
      stop: stopPlay,
      sit: toggleSit,
      door: toggleDoor,
      press: (k, down) => { if (down) keys.add(k); else keys.delete(k); },
    };
    let dragging = false;
    let lastX = 0, lastY = 0;
    const look = (mx: number, my: number, k: number) => {
      me.face -= mx * k;
      pitch = Math.max(-1.2, Math.min(1.1, pitch - my * k * 0.85));
    };
    const aOnDown = (e: PointerEvent) => {
      if (mode !== "play") return;
      if (!isLocked()) capture();
      dragging = true; lastX = e.clientX; lastY = e.clientY;
    };
    const aOnMove = (e: PointerEvent) => {
      if (mode !== "play") return;
      if (isLocked()) { look(e.movementX, e.movementY, 0.0024); return; }
      if (!dragging) return;
      look(e.clientX - lastX, e.clientY - lastY, 0.005);
      lastX = e.clientX; lastY = e.clientY;
    };
    const aOnUp = () => { dragging = false; };
    const onLockChange = () => setLocked(isLocked());
    acv.addEventListener("pointerdown", aOnDown);
    window.addEventListener("pointermove", aOnMove);
    window.addEventListener("pointerup", aOnUp);
    document.addEventListener("pointerlockchange", onLockChange);


    // ---------- People stories: anonymous actors walk the plan along the real walkable area ----------
    type Act = {
      g: THREE.Group; legL: THREE.Group; legR: THREE.Group; shirt: THREE.MeshStandardMaterial;
      x: number; y: number; face: number; path: [number, number][]; seat: Seat | null; sit: boolean; sy: number;
      beats: Beat[]; bi: number; wait: number; phase: "walk" | "seat" | "wait" | "done"; lead: boolean; talk: number;
    };
    const pool: Act[] = [];
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group();
      const sm = new THREE.MeshStandardMaterial({ color: 0xc8431f, roughness: 0.7 });
      disposables.push(sm);
      addTo(g, new THREE.CapsuleGeometry(0.17, 0.46, 4, 10), sm, 0, 1.12, 0);
      addTo(g, new THREE.SphereGeometry(0.13, 14, 12), skin, 0, 1.58, 0);
      const hr = addTo(g, new THREE.SphereGeometry(0.135, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM, 0, 1.6, -0.01);
      hr.rotation.x = -0.25;
      const lL = new THREE.Group();
      const lR = new THREE.Group();
      lL.position.set(-0.08, 0.8, 0);
      lR.position.set(0.08, 0.8, 0);
      addTo(lL, new THREE.CapsuleGeometry(0.075, 0.55, 4, 8), trousers, 0, -0.38, 0);
      addTo(lR, new THREE.CapsuleGeometry(0.075, 0.55, 4, 8), trousers, 0, -0.38, 0);
      g.add(lL, lR);
      g.visible = false;
      scene.add(g);
      pool.push({ g, legL: lL, legR: lR, shirt: sm, x: 0, y: 0, face: 0, path: [], seat: null, sit: false, sy: 0, beats: [], bi: 0, wait: 0, phase: "done", lead: false, talk: 0 });
    }
    const GS = 8, GX0 = 0, GY0 = -60, GW = 88, GH = 82;
    const planPath = (a: [number, number], b: [number, number]): [number, number][] => {
      const ok = (i: number, j: number) => i >= 0 && j >= 0 && i < GW && j < GH && canStand(GX0 + i * GS, GY0 + j * GS);
      const si = Math.round((a[0] - GX0) / GS), sj = Math.round((a[1] - GY0) / GS);
      const ei = Math.round((b[0] - GX0) / GS), ej = Math.round((b[1] - GY0) / GS);
      const prev = new Int32Array(GW * GH).fill(-2);
      const q: number[] = [sj * GW + si];
      prev[q[0]] = -1;
      for (let h = 0; h < q.length && prev[ej * GW + ei] === -2; h++) {
        const c = q[h], ci = c % GW, cj = (c - ci) / GW;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue;
          const ni = ci + di, nj = cj + dj, n = nj * GW + ni;
          if (ni < 0 || nj < 0 || ni >= GW || nj >= GH || prev[n] !== -2) continue;
          if (!(ok(ni, nj) || (ni === ei && nj === ej))) continue;
          if (di && dj && !(ok(ci + di, cj) && ok(ci, cj + dj))) continue;
          prev[n] = c; q.push(n);
        }
      }
      if (prev[ej * GW + ei] === -2) return [b];
      const nodes: [number, number][] = [];
      for (let c = ej * GW + ei; c !== -1; c = prev[c]) nodes.unshift([GX0 + (c % GW) * GS, GY0 + Math.floor(c / GW) * GS]);
      nodes.push(b);
      const clear = (p: [number, number], r: [number, number]) => {
        const n = Math.ceil(Math.hypot(r[0] - p[0], r[1] - p[1]) / 4);
        for (let k = 1; k < n; k++) if (!canStand(p[0] + ((r[0] - p[0]) * k) / n, p[1] + ((r[1] - p[1]) * k) / n)) return false;
        return true;
      };
      const out: [number, number][] = [];
      let from = nodes[0];
      let i = 1;
      while (i < nodes.length) {
        let j = nodes.length - 1;
        while (j > i && !clear(from, nodes[j])) j--;
        out.push(nodes[j]); from = nodes[j]; i = j + 1;
      }
      return out;
    };
    const audDir = new THREE.Vector3();
    const mkSpk = (x: number, y: number, vol: number, muffled = false): Speaker => { const [wx, wz] = toWorld(x, y); return { id: 0, pos: [wx, 1.3, wz], plan: [x, y], vol, muffled }; };
    // free walk: the chatty Clubhouse murmurs, and people pass in the corridor behind the glass
    const AMBIENT: Speaker[] = [mkSpk(600, 290, 0.5), mkSpk(640, 340, 0.45), mkSpk(560, 330, 0.4), mkSpk(300, 150, 0.4, true), mkSpk(480, 160, 0.35, true)];
    const AC_POS: [number, number, number][] = [[toWorld(677, 407)[0], 1.0, toWorld(677, 407)[1]], [toWorld(357, 458)[0], 0.8, toWorld(357, 458)[1]], [toWorld(144, 412)[0], 0.6, toWorld(144, 412)[1]]];
    let storyActs: Act[] = [];
    let storyIdx = -1;
    const emitBeat = (b: Beat) => {
      let text = "", who = "", move = "";
      if (b.say) {
        const r = RATIONALE.find((x) => x.id === b.say!.m);
        const qt = r?.quotes.find((x) => x.text.includes(b.say!.has));
        if (r && qt) { text = qt.text; who = qt.who; move = r.title; }
      }
      if (b.note) setCap({ note: b.note, why: b.why ?? "", text, who, move });
      else if (text) setCap((c) => ({ note: c?.note ?? "", why: c?.why ?? "", text, who, move }));
    };
    const startBeat = (a: Act) => {
      const b = a.beats[a.bi];
      if (!b) {
        a.phase = "done";
        if (storyActs.every((x) => x.phase === "done" || x.phase === "wait" && x.bi >= x.beats.length - 1)) setStoryDone(true);
        return;
      }
      if (a.lead && b.note) emitBeat({ note: b.note, why: b.why });
      if (a.lead && b.say && !b.go) emitBeat({ say: b.say });
      a.wait = b.wait ?? 0;
      if (b.go) {
        if (a.sit && a.seat) { const [fx, fy] = findFree(a.seat.x + a.seat.out[0], a.seat.y + a.seat.out[1]); a.x = fx; a.y = fy; }
        a.sit = false;
        const g = b.go;
        if ("seat" in g) {
          const st = SEATS[g.seat];
          a.seat = st;
          a.path = planPath([a.x, a.y], findFree(st.x + st.out[0], st.y + st.out[1]));
        } else { a.seat = null; a.path = planPath([a.x, a.y], g); }
        a.phase = "walk";
      } else a.phase = "wait";
    };
    const stopStory = () => {
      for (const a of pool) a.g.visible = false;
      storyActs = [];
      storyIdx = -1;
      setStoryId(null); setCap(null); setStoryDone(false);
    };
    const playStory = (id: string) => {
      const st = STORIES.find((x) => x.id === id);
      if (!st || mode !== "orbit") return;
      entTarget = 1; entCur = 1; entBlock.splice(0, 4, ...DOOR_OFF); if (entrance.leaf) entrance.leaf.rotation.y = 1.45;
      for (const a of pool) a.g.visible = false;
      setStoryDone(false); setCap(null); setStoryId(id);
      storyIdx = STORIES.indexOf(st);
      storyActs = st.actors.map((d, i) => {
        const a = pool[i];
        a.shirt.color.setHex(d.color);
        a.beats = d.beats; a.bi = 0; a.lead = i === 0; a.talk = d.talk ?? 0; a.path = []; a.sit = false; a.seat = null; a.g.visible = true;
        if ("seat" in d.start) { const sx = SEATS[d.start.seat]; a.x = sx.x; a.y = sx.y; a.face = sx.face; a.sit = true; a.seat = sx; }
        else { a.x = d.start[0]; a.y = d.start[1]; a.face = 0; }
        a.sy = a.sit ? 1 : 0;
        return a;
      });
      for (const a of storyActs) startBeat(a);
      const [mx, mz] = toWorld(st.focus[0], st.focus[1]);
      const z = st.zoom;
      viewApi.current?.flyTo([mx, 0.5, mz], [mx + 3.4 * z, 6.6 * z, mz + 5.6 * z]);
    };
    storyApi.current = { play: playStory, stop: stopStory };
    const stepStory = (dt: number, now: number) => {
      for (const a of storyActs) {
        if (a.phase === "walk") {
          const t = a.path[0];
          if (!t) { a.phase = a.seat ? "seat" : "wait"; if (!a.seat && a.lead) { const sb = a.beats[a.bi]; if (sb?.say) emitBeat({ say: sb.say }); } }
          else {
            const dx = t[0] - a.x, dy = t[1] - a.y, d = Math.hypot(dx, dy), sp = 72 * dt;
            a.face += angDiff(Math.atan2(dx, dy), a.face) * Math.min(1, dt * 10);
            if (d <= sp) { a.x = t[0]; a.y = t[1]; a.path.shift(); } else { a.x += (dx / d) * sp; a.y += (dy / d) * sp; }
          }
        } else if (a.phase === "seat" && a.seat) {
          const k = Math.min(1, dt * 5);
          a.x += (a.seat.x - a.x) * k; a.y += (a.seat.y - a.y) * k;
          a.face += angDiff(a.seat.face, a.face) * k;
          if (Math.hypot(a.seat.x - a.x, a.seat.y - a.y) < 2) { a.sit = true; a.phase = "wait"; const sb = a.beats[a.bi]; if (a.lead && sb?.say) emitBeat({ say: sb.say }); }
        } else if (a.phase === "wait") {
          a.wait -= dt;
          if (a.wait <= 0 && a.bi < a.beats.length) { a.bi++; startBeat(a); }
        }
        a.sy += ((a.sit ? 1 : 0) - a.sy) * Math.min(1, dt * 8);
        const [wx, wz] = toWorld(a.x, a.y);
        a.g.position.set(wx, -0.36 * a.sy, wz);
        a.g.rotation.y = a.face;
        const moving = a.phase === "walk";
        const sw = moving ? Math.sin(now / 120) * 0.7 : 0;
        a.legL.rotation.x = sw * (1 - a.sy) - 1.35 * a.sy;
        a.legR.rotation.x = -sw * (1 - a.sy) - 1.35 * a.sy;
      }
    };
    void storyIdx;

    let lastT = 0;
    const stepYou = (now: number) => {
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
      lastT = now;
      if (mode === "play" || mode === "enter") {
        if (keys.has("ArrowLeft")) me.face += 1.9 * dt;
        if (keys.has("ArrowRight")) me.face -= 1.9 * dt;
        const fwd = sitting ? 0 : (keys.has("w") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("s") || keys.has("ArrowDown") ? 1 : 0);
        const str = sitting ? 0 : (keys.has("d") ? 1 : 0) - (keys.has("a") ? 1 : 0);
        let dx = Math.sin(me.face) * fwd - Math.cos(me.face) * str;
        let dy = Math.cos(me.face) * fwd + Math.sin(me.face) * str;
        const len = Math.hypot(dx, dy);
        me.moving = len > 0;
        if (len > 0) {
          dx /= len; dy /= len;
          const sp = 105 * dt;
          const nx = me.x + dx * sp, ny = me.y + dy * sp;
          if (canStand(nx, ny)) { me.x = nx; me.y = ny; }
          else if (canStand(nx, me.y)) me.x = nx;
          else if (canStand(me.x, ny)) me.y = ny;
        }
      } else {
        me.moving = false;
      }
      if (sitting) {
        const k = Math.min(1, dt * 6);
        me.x += (sitting.x - me.x) * k;
        me.y += (sitting.y - me.y) * k;
        sitT += dt;
        if (sitT < 0.5) me.face += angDiff(sitting.face, me.face) * Math.min(1, dt * 8);
        const rel = angDiff(me.face, sitting.face);
        const lim = 1.9;
        if (rel > lim) me.face = sitting.face + lim;
        else if (rel < -lim) me.face = sitting.face - lim;
        me.moving = false;
      }
      eye += ((sitting ? sitting.eye : EYE) - eye) * Math.min(1, dt * 6);
      if (mode === "play") {
        const what = sitting ? null : nearestInteract();
        const want: "sit" | "stand" | "curtain-close" | "curtain-open" | "door-close" | "door-open" | "ent-close" | "ent-open" | "vac-on" | "vac-off" | "guard" | null = sitting ? "stand" : what?.kind === "vacuum" ? (vac.on ? "vac-off" : "vac-on") : what?.kind === "door" ? (doorTarget > 0.5 ? "door-close" : "door-open") : what?.kind === "guard" ? "guard" : what?.kind === "ent" ? (entTarget > 0.5 ? "ent-close" : "ent-open") : what?.kind === "curtain" ? (what.c.target > 0.5 ? "curtain-open" : "curtain-close") : what?.kind === "seat" ? "sit" : null;
        if (want !== shownHint) { shownHint = want; setHint(want); }
      } else if (shownHint !== null) { shownHint = null; setHint(null); }
      const [wx, wz] = toWorld(me.x, me.y);
      you.position.x = wx;
      you.position.z = wz;
      you.rotation.y = me.face;
      const sw = me.moving ? Math.sin(now / 120) * 0.7 : 0;
      legL.rotation.x = sw;
      legR.rotation.x = -sw;
      stepStory(dt, now);
      const au = audioRef.current;
      if (au && au.on) {
        const inView = mode === "play" || mode === "enter" || mode === "draw";
        const lp: [number, number, number] = inView ? [camera.position.x, camera.position.y, camera.position.z] : [controls.target.x, 1.4, controls.target.z];
        camera.getWorldDirection(audDir);
        const spk: Speaker[] = [];
        if (storyActs.length) {
          for (const a of storyActs) {
            if (!a.talk || !(a.sit || a.phase === "walk")) continue;
            const [sx, sz] = toWorld(a.x, a.y);
            spk.push({ id: spk.length, pos: [sx, 1.3, sz], plan: [a.x, a.y], vol: a.talk, muffled: a.y < 195 });
          }
        } else spk.push(...AMBIENT);
        au.update({ pos: lp, fwd: [audDir.x, audDir.y, audDir.z], plan: [lp[0] / S + CX, lp[2] / S + CZ] }, spk, AC_POS, entTarget > 0.5);
      }
      for (const c of curtains) {
        if (c.cur === c.target) continue;
        c.cur += (c.target - c.cur) * (reduced ? 1 : 0.07);
        if (Math.abs(c.cur - c.target) < 0.002) c.cur = c.target;
        c.update(c.cur);
        c.block.splice(0, 4, ...(c.cur > 0.3 ? c.on : c.off));
      }
      if (vacGroup) {
        if (vac.on) {
          vac.turnIn -= dt;
          if (vac.turnIn <= 0) { vac.h += (Math.random() - 0.5) * 1.2; vac.turnIn = 2.5 + Math.random() * 3; }
          const sp = 26 * dt;
          const nx = vac.x + Math.cos(vac.h) * sp, ny = vac.y + Math.sin(vac.h) * sp;
          if (vacCan(nx, ny)) { vac.x = nx; vac.y = ny; } else { vac.h += 1.1 + Math.random() * 1.6; vac.turnIn = 1.5; }
          if (vacLidar) (vacLidar as THREE.Mesh).rotation.y += dt * 8;
        }
        const [vwx, vwz] = toWorld(vac.x, vac.y);
        (vacGroup as THREE.Group).position.set(vwx, 0, vwz);
        (vacGroup as THREE.Group).rotation.y = -vac.h;
      }
      if (mode === "play" && !sitting) {
        const nb = nearestBoard();
        if ((nb !== null) !== shownDraw) { shownDraw = nb !== null; setDrawHint(shownDraw); }
      } else if (shownDraw && mode !== "draw") { shownDraw = false; setDrawHint(false); }
      if (doorMesh && doorCur !== doorTarget) {
        doorCur += (doorTarget - doorCur) * (reduced ? 1 : 0.1);
        if (Math.abs(doorCur - doorTarget) < 0.003) doorCur = doorTarget;
        const z = doorClosedZ + (doorOpenZ - doorClosedZ) * doorCur;
        (doorMesh as THREE.Mesh).position.z = z;
        if (doorHandle) (doorHandle as THREE.Mesh).position.z = z + handleDz;
        const on = doorCur < 0.6;
        doorBlock.splice(0, 4, ...(on ? DOOR_ON : DOOR_OFF));
      }
      if (entrance.leaf && entCur !== entTarget) {
        entCur += (entTarget - entCur) * (reduced ? 1 : 0.1);
        if (Math.abs(entCur - entTarget) < 0.003) entCur = entTarget;
        entrance.leaf.rotation.y = 1.45 * entCur;
        entBlock.splice(0, 4, ...(entCur < 0.6 ? ENT_ON : DOOR_OFF));
      }
      const wantFov = mode === "orbit" || mode === "exit" ? saved.fov : 72;
      if (Math.abs(camera.fov - wantFov) > 0.05) {
        camera.fov += (wantFov - camera.fov) * Math.min(1, dt * 5);
        camera.updateProjectionMatrix();
      }
      if (mode === "enter") {
        setEyePose();
        const k = Math.min(1, dt * 4.5);
        camera.position.lerp(eyePos, k);
        camera.quaternion.slerp(eyeQuat, k);
        if (camera.position.distanceTo(eyePos) < 0.15) mode = "play";
      } else if (mode === "play") {
        setEyePose();
        const bob = me.moving && !sitting ? Math.sin(now / 120) * 0.025 : 0;
        camera.position.set(eyePos.x, eyePos.y + bob, eyePos.z);
        camera.quaternion.copy(eyeQuat);
      } else if (mode === "draw") {
        const k = Math.min(1, dt * 5);
        camera.position.lerp(drawPos, k);
        camera.quaternion.slerp(drawQuat, k);
      } else if (mode === "exit") {
        const k = Math.min(1, dt * 3.5);
        camera.position.lerp(saved.pos, k);
        camera.quaternion.slerp(saved.quat, k);
        if (camera.position.distanceTo(saved.pos) < 0.08) {
          camera.position.copy(saved.pos);
          camera.quaternion.copy(saved.quat);
          controls.target.copy(saved.target);
          controls.enabled = true;
          mode = "orbit";
        }
      }
    };

    // ---------- size & loop ----------
    const dir0 = camera.position.clone().sub(controls.target).normalize();
    const dist0 = camera.position.distanceTo(controls.target);
    let touched = false;
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      if (!touched && mode === "orbit") {
        const narrow = camera.aspect < 1.9;
        const k = narrow ? Math.min(2.4, 1.9 / camera.aspect) : 1;
        controls.target.set(1.2, 0.2, 2.4);
        camera.position.copy(controls.target).addScaledVector(dir0, dist0 * k);
      }
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    controls.addEventListener("start", () => { touched = true; });
    void touchedByPlay;

    const v = new THREE.Vector3();
    const place = (el: HTMLElement | null, x: number, y: number, h: number) => {
      if (!el) return;
      const [wx, wz] = toWorld(x, y);
      v.set(wx, h, wz).project(camera);
      const w = mount.clientWidth;
      const hh = mount.clientHeight;
      const visible = namesRef.current && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      el.style.opacity = visible ? "1" : "0";
      el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * hh}px) translate(-50%, -50%)`;
    };

    sunApi.current?.set(DATES[0].id, 14 * 60 + 30);

    // fly the camera to a named view
    let fly: { t: THREE.Vector3; p: THREE.Vector3 } | null = null;
    viewApi.current = {
      go: (k) => {
        const vw = VIEWS[k];
        if (!vw) return;
        touched = true;
        fly = { t: new THREE.Vector3(...vw.target), p: new THREE.Vector3(...vw.pos) };
      },
      flyTo: (t, p) => {
        touched = true;
        fly = { t: new THREE.Vector3(t[0], t[1], t[2]), p: new THREE.Vector3(p[0], p[1], p[2]) };
      },
    };

    // review mode: click a surface to leave a note
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let downAt: [number, number] | null = null;
    const cv = renderer.domElement;
    const onDown = (e: PointerEvent) => { downAt = [e.clientX, e.clientY]; };
    const onUp = (e: PointerEvent) => {
      if (!commentingRef.current || !downAt || drawRef.current.on) return;
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
      downAt = null;
      if (moved > 5) return;
      const r = cv.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(scene.children, true).find((h) => {
        const o = h.object as THREE.Mesh;
        const m = o.material as THREE.Material | THREE.Material[];
        const one = Array.isArray(m) ? m[0] : m;
        return o.isMesh && o.visible && one !== ghost && one !== glassMat && one !== frameMat && !one.transparent;
      });
      if (!hit) return;
      setDraftText("");
      setEditId(null);
      setDraft({
        wx: hit.point.x, wy: hit.point.y, wz: hit.point.z,
        sx: e.clientX - r.left, sy: e.clientY - r.top,
        cam: {
          pos: camera.position.toArray().map((n) => Math.round(n * 100) / 100),
          target: controls.target.toArray().map((n) => Math.round(n * 100) / 100),
        },
      });
    };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointerup", onUp);

    // drawing on the whiteboards (review mode): drag on a board; strokes are saved online
    const dray = new THREE.Raycaster();
    const dndc = new THREE.Vector2();
    type Hit = { b: Board; x: number; y: number };
    const hitBoard = (e: PointerEvent): Hit | null => {
      const r = cv.getBoundingClientRect();
      dndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      dray.setFromCamera(dndc, camera);
      const hs = dray.intersectObjects(boards.map((b) => b.mesh), false);
      const h = hs[0];
      if (!h || !h.uv || (h.face?.materialIndex ?? 0) > 1) return null;
      const b = boards.find((x) => x.mesh === h.object);
      return b ? { b, x: h.uv.x * b.canvas.width, y: (1 - h.uv.y) * b.canvas.height } : null;
    };
    let stroke: Hit | null = null;
    const saveTimers: Record<string, number> = {};
    const saveBoard = (b: Board) => {
      if (!reviewRef.current) return;
      window.clearTimeout(saveTimers[b.id]);
      saveTimers[b.id] = window.setTimeout(() => {
        void fetch("/api/treehouse-boards", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: b.id, image: b.canvas.toDataURL("image/png") }) }).catch(() => {});
      }, 1200);
    };
    const mark = (b: Board, x0: number, y0: number, x1: number, y1: number) => {
      const { color, size, eraser } = drawRef.current;
      b.ctx.strokeStyle = eraser ? "#fbfbf8" : color;
      b.ctx.fillStyle = eraser ? "#fbfbf8" : color;
      b.ctx.lineWidth = eraser ? size * 4 : size;
      b.ctx.lineCap = "round";
      b.ctx.beginPath(); b.ctx.moveTo(x0, y0); b.ctx.lineTo(x1, y1); b.ctx.stroke();
      b.tex.needsUpdate = true;
    };
    let pendingSticky: Hit | null = null;
    const wrapText = (c: CanvasRenderingContext2D, text: string, maxW: number) => {
      const words = text.split(/\s+/);
      const lines: string[] = [];
      let cur = "";
      for (const w of words) {
        const t = cur ? cur + " " + w : w;
        if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
      }
      if (cur) lines.push(cur);
      return lines;
    };
    const placeSticky = (text: string, color: string) => {
      const h = pendingSticky;
      pendingSticky = null;
      if (!h || !text.trim()) return;
      const { b } = h;
      const size = Math.round(b.canvas.width < 400 ? b.canvas.width * 0.62 : 110);
      b.ctx.save();
      b.ctx.translate(h.x, h.y);
      b.ctx.rotate((Math.random() - 0.5) * 0.08);
      b.ctx.shadowColor = "rgba(0,0,0,0.25)";
      b.ctx.shadowBlur = 6;
      b.ctx.shadowOffsetY = 3;
      b.ctx.fillStyle = color;
      b.ctx.fillRect(-size / 2, -size / 2, size, size);
      b.ctx.shadowColor = "transparent";
      b.ctx.fillStyle = "#3a3a3a";
      b.ctx.font = `600 ${Math.max(11, Math.round(size * 0.14))}px sans-serif`;
      b.ctx.textBaseline = "top";
      const lines = wrapText(b.ctx, text.trim().slice(0, 80), size - 16);
      const lh = Math.round(size * 0.17);
      lines.slice(0, 6).forEach((ln, i) => b.ctx.fillText(ln, -size / 2 + 8, -size / 2 + 8 + i * lh));
      b.ctx.restore();
      b.tex.needsUpdate = true;
      saveBoard(b);
    };
    const dDown = (e: PointerEvent) => {
      if (!drawRef.current.on || mode !== "draw" || e.button !== 0) return;
      const h = hitBoard(e);
      if (!h) return;
      e.stopImmediatePropagation();
      if (drawRef.current.sticky) {
        pendingSticky = h;
        const r = cv.getBoundingClientRect();
        setStickyText("");
        setStickyAt({ sx: e.clientX - r.left, sy: e.clientY - r.top });
        return;
      }
      controls.enabled = false;
      stroke = h;
      mark(h.b, h.x, h.y, h.x + 0.01, h.y);
    };
    const dMove = (e: PointerEvent) => {
      if (!drawRef.current.on) return;
      if (!stroke) return;
      const h = hitBoard(e);
      if (h && h.b === stroke.b) { mark(h.b, stroke.x, stroke.y, h.x, h.y); stroke = h; }
    };
    const dUp = () => {
      if (!stroke) return;
      saveBoard(stroke.b);
      stroke = null;
      if (mode === "orbit") controls.enabled = true;
    };
    cv.addEventListener("pointerdown", dDown, true);
    window.addEventListener("pointermove", dMove);
    window.addEventListener("pointerup", dUp);
    const loadBoards = async () => {
      try {
        const r = await fetch("/api/treehouse-boards", { cache: "no-store" });
        if (!r.ok) return;
        const d = (await r.json()) as { boards?: Record<string, string> };
        for (const b of boards) {
          const src = d.boards?.[b.id];
          if (!src || stroke?.b === b) continue;
          const img = new Image();
          img.onload = () => { b.ctx.drawImage(img, 0, 0, b.canvas.width, b.canvas.height); b.tex.needsUpdate = true; };
          img.src = src;
        }
      } catch {}
    };
    boardApi.current = {
      place: placeSticky,
      cancel: () => { pendingSticky = null; },
      load: () => { void loadBoards(); },
      clear: () => {
        for (const b of boards) {
          b.ctx.fillStyle = "#fbfbf8"; b.ctx.fillRect(0, 0, b.canvas.width, b.canvas.height);
          b.tex.needsUpdate = true;
          saveBoard(b);
        }
      },
    };

    let raf = 0;
    const tick = () => {
      if (fly && mode === "orbit") {
        controls.target.lerp(fly.t, 0.08);
        camera.position.lerp(fly.p, 0.08);
        if (camera.position.distanceTo(fly.p) < 0.03) fly = null;
      }
      stepYou(performance.now());
      if (mode === "orbit") controls.update();
      if (guardHead && !reduced) (guardHead as THREE.Group).rotation.y = Math.sin(performance.now() / 2600) * 0.45;
      renderer.render(scene, camera);
      for (const z of ZONES) place(zoneRefs.current[z.name], z.x, z.y, z.h);
      if (youRef.current) {
        if (mode === "orbit") {
          const [tx, tz] = toWorld(me.x, me.y);
          v.set(tx, 2.05, tz).project(camera);
          const w = mount.clientWidth, hh = mount.clientHeight;
          youRef.current.style.opacity = "1";
          youRef.current.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * hh}px) translate(-50%, -100%)`;
        } else youRef.current.style.opacity = "0";
      }
      for (const m of RATIONALE) {
        const el = markerRefs.current[m.id];
        if (!el) continue;
        const [mx, mz] = toWorld(m.at[0], m.at[1]);
        v.set(mx, m.h, mz).project(camera);
        const w = mount.clientWidth, hh = mount.clientHeight;
        const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
        el.style.display = vis ? "block" : "none";
        el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * hh}px) translate(-50%, -50%)`;
      }
      for (const n of notesRef.current) {
        const el = pinRefs.current[n.id];
        if (!el) continue;
        v.set(n.wx, n.wy, n.wz).project(camera);
        const w = mount.clientWidth, hh = mount.clientHeight;
        const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
        el.style.opacity = vis ? "1" : "0";
        el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * hh}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      sunApi.current = null;
      viewApi.current = null;
      boardApi.current = null;
      cv.removeEventListener("pointerdown", dDown, true);
      window.removeEventListener("pointermove", dMove);
      window.removeEventListener("pointerup", dUp);
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      acv.removeEventListener("pointerdown", aOnDown);
      window.removeEventListener("pointermove", aOnMove);
      window.removeEventListener("pointerup", aOnUp);
      document.removeEventListener("pointerlockchange", onLockChange);
      avatarApi.current = null;
      storyApi.current = null;
      if (document.pointerLockElement === acv) document.exitPointerLock();
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      disposables.forEach((d) => d.dispose());
      mats.forEach((m) => m.dispose());
      glassMat.dispose();
      frameMat.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  const info = sunPos(DATES[dateIdx].id, minutes);
  const up = info.alt > 0.5;

  return (
    <div ref={rootRef} className="absolute inset-0 select-none [&:fullscreen]:bg-background">
      <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {ZONES.map((z) => (
          <div
            key={z.name}
            ref={(el) => { zoneRefs.current[z.name] = el; }}
            className="absolute left-0 top-0 font-serif text-[15px] italic text-foreground/70 transition-opacity"
            style={{ willChange: "transform" }}
          >
            {z.name}
          </div>
        ))}
        <div
          ref={youRef}
          className="absolute left-0 top-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white shadow"
          style={{ willChange: "transform", opacity: 0 }}
        >
          YOU
        </div>
      </div>

      {review && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {notes.map((n, i) => (
            <div
              key={n.id}
              ref={(el) => { pinRefs.current[n.id] = el; }}
              className="absolute left-0 top-0"
              style={{ willChange: "transform" }}
            >
              <button
                onClick={() => openNote(n)}
                className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border-2 text-[11px] font-bold text-white shadow ${editId === n.id ? "border-foreground" : "border-white"} ${n.done ? "bg-foreground/45" : "bg-accent"}`}
                title={n.text}
                aria-label={`Edit comment ${i + 1}`}
              >
                {n.done ? "✓" : i + 1}
              </button>
            </div>
          ))}
        </div>
      )}
      {review && draft && (
        <div
          className="absolute z-10 w-[240px] rounded-lg border border-border bg-surface p-2 shadow-xl"
          style={{ left: Math.min(Math.max(draft.sx + 12, 8), 9999), top: Math.max(draft.sy - 20, 8) }}
        >
          <textarea
            autoFocus
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Comment on this spot"
            className="h-20 w-full resize-none rounded border border-border bg-background p-2 text-[13px] text-foreground outline-none focus:border-accent"
          />
          <div className="mt-1.5 flex justify-end gap-1.5">
            <button onClick={() => setDraft(null)} className="rounded-full border border-border px-3 py-1 text-[12px] text-foreground hover:border-accent">Cancel</button>
            <button
              onClick={() => {
                if (!draftText.trim()) return;
                const px = draft.wx / S + CX, py = draft.wz / S + CZ;
                const t = DATES[dateRef.current];
                addNote({
                  id: Date.now(), text: draftText.trim(), author: authorName(),
                  wx: draft.wx, wy: draft.wy, wz: draft.wz,
                  zone: zoneAt(px, py), plan: [Math.round(px), Math.round(py)],
                  date: t.label, time: clock(minRef.current), cam: draft.cam,
                });
                setDraft(null);
              }}
              className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white"
            >
              Save
            </button>
          </div>
        </div>
      )}
      {review && (
        <div className="absolute left-4 top-14 flex max-w-[300px] flex-col gap-1.5">
          <button
            onClick={() => { setCommenting((c) => !c); setDraft(null); setDrawOn(false); }}
            className={`self-start rounded-full border px-3 py-1 text-[12px] font-semibold shadow transition-colors ${commenting ? "border-accent bg-accent text-white" : "border-border bg-surface/95 text-foreground hover:border-accent"}`}
          >
            {commenting ? "Commenting: click a surface" : "Add comments"}
          </button>
          {notes.length > 0 && (
            <div className="max-h-[200px] overflow-auto rounded-lg border border-border bg-surface/95 p-2 text-[12px] text-foreground shadow">
              {notes.map((n, i) => (
                <div key={n.id} className={`flex items-start gap-1.5 py-0.5 ${n.done ? "opacity-50" : ""}`}>
                  <span className="font-bold text-accent">{i + 1}</span>
                  <button onClick={() => openNote(n)} className={`flex-1 text-left hover:text-accent ${n.done ? "line-through" : ""}`}><span className="text-foreground/60">{n.zone}{n.author ? ` (${n.author})` : ""}:</span> {n.text}</button>
                  <button onClick={() => { if (window.confirm("Delete this comment?")) removeNote(n.id); }} className="text-foreground/50 hover:text-accent" aria-label="Delete comment">×</button>
                </div>
              ))}
              {editId !== null && notes.some((n) => n.id === editId) && (
                <div className="mt-1.5 rounded border border-accent p-1.5">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="h-16 w-full resize-none rounded border border-border bg-background p-1.5 text-[12px] text-foreground outline-none focus:border-accent"
                  />
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <button
                      onClick={() => { if (editId !== null) editNote(editId, { text: editText.trim() || undefined }); setEditId(null); }}
                      className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => { if (editId !== null) editNote(editId, { done: !notes.find((n) => n.id === editId)?.done }); setEditId(null); }}
                      className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent"
                    >
                      {notes.find((n) => n.id === editId)?.done ? "Reopen" : "Mark done"}
                    </button>
                    <button onClick={() => setEditId(null)} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent">Close</button>
                  </div>
                </div>
              )}
              <div className="mt-1 flex gap-1.5">
                <button
                  onClick={async () => {
                    const out = notes.map((n, i) => ({ n: i + 1, zone: n.zone, plan: n.plan, height_m: Math.round(n.wy * 100) / 100, author: n.author || "", text: n.text, done: !!n.done, sun: `${n.date} ${n.time}`, camera: n.cam }));
                    try { await navigator.clipboard.writeText(JSON.stringify(out, null, 1)); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
                  }}
                  className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white"
                >
                  {copied ? "Copied" : "Copy all"}
                </button>
                <button onClick={() => void pull()} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent">Refresh</button>
              </div>
            </div>
          )}
        </div>
      )}

      {!drawOn && dots && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {RATIONALE.map((m, i) => (
            <div key={m.id} ref={(el) => { markerRefs.current[m.id] = el; }} className="absolute left-0 top-0" style={{ willChange: "transform", display: "none" }}>
              <button
                onClick={() => { if (!why) setWhy(true); pickMarker(sel === i ? null : i); }}
                aria-label={`Why: ${m.title}`}
                title={m.title}
                className="group pointer-events-auto relative flex h-6 w-6 items-center justify-center"
              >
                {sel === i && <span className="absolute h-6 w-6 animate-ping rounded-full bg-[#e11d2e]/50" />}
                <span
                  className={`relative block rounded-full border-2 border-white bg-[#e11d2e] shadow transition-all duration-200 ${sel === i ? "h-4 w-4" : why ? "h-3.5 w-3.5" : "h-3 w-3 group-hover:h-4 group-hover:w-4"}`}
                />
                <span className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-medium text-white group-hover:block">{m.title}</span>
              </button>
            </div>
          ))}
        </div>
      )}
      {storiesOpen && !walking && (
        <div className="absolute bottom-4 left-4 z-10 max-h-[70%] w-[min(92%,400px)] overflow-y-auto rounded-lg border border-border bg-surface p-4 shadow-xl">
          {storyId === null ? (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">People stories</p>
              <p className="mt-1 text-[13px] leading-snug text-foreground/80">Pick a person. They walk through the Treehouse and the card shows what they heard in the interviews.</p>
              <div className="mt-3 flex flex-col gap-1.5">
                {STORIES.map((st, i) => (
                  <button key={st.id} onClick={() => storyApi.current?.play(st.id)} className="rounded-lg border border-border px-3 py-2 text-left hover:border-accent">
                    <span className="block text-[11px] text-foreground/60">{i + 1}. {st.tag}</span>
                    <span className="block font-serif text-[15px] text-foreground">{st.title}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">{STORIES.find((x) => x.id === storyId)?.tag}</p>
              <h3 className="mt-1 font-serif text-lg leading-snug text-foreground">{STORIES.find((x) => x.id === storyId)?.title}</h3>
              <p className="mt-1.5 text-[12px] leading-snug text-foreground/65">{STORIES.find((x) => x.id === storyId)?.situation}</p>
              {cap?.note && (
                <div className="mt-2.5 border-t border-border pt-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground/50">What they do</p>
                  <p className="text-[13px] leading-snug text-foreground">{cap.note}</p>
                </div>
              )}
              {cap?.why && (
                <div className="mt-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">Why</p>
                  <p className="text-[13px] leading-snug text-foreground/85">{cap.why}</p>
                </div>
              )}
              {cap?.text && (
                <figure className="mt-2.5 border-l-2 border-accent/60 pl-3">
                  <blockquote className="text-[13px] leading-snug text-foreground">“{cap.text.replace(/^[“"]|[”"]$/g, "")}”</blockquote>
                  <figcaption className="mt-1 text-[11px] text-foreground/60">{cap.who}</figcaption>
                </figure>
              )}
              {cap?.move && <p className="mt-2 text-[11px] font-semibold text-accent">Design move: {cap.move}</p>}
              <div className="mt-3 flex gap-1.5">
                <button onClick={() => storyApi.current?.play(storyId)} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent">Replay</button>
                <button onClick={() => storyApi.current?.stop()} className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white">{storyDone ? "All stories" : "Stop"}</button>
              </div>
            </>
          )}
        </div>
      )}
      {sel !== null && (
        <div className="absolute bottom-4 left-4 z-10 w-[min(92%,380px)] rounded-lg border border-border bg-surface p-4 shadow-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Design move {sel + 1} of {RATIONALE.length}</p>
          <h3 className="mt-1 font-serif text-lg leading-snug text-foreground">{RATIONALE[sel].title}</h3>
          <p className="mt-1.5 text-[13px] leading-snug text-foreground/80">{RATIONALE[sel].why}</p>
          <div className="mt-3 space-y-2.5">
            {RATIONALE[sel].quotes.map((qt, k) => (
              <figure key={k} className="border-l-2 border-accent/60 pl-3">
                <blockquote className="text-[13px] italic leading-snug text-foreground">{qt.text.startsWith("\u201C") ? qt.text : `\u201C${qt.text}\u201D`}</blockquote>
                <figcaption className="mt-0.5 text-[11px] text-muted">{qt.who}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              <button onClick={() => pickMarker((sel + RATIONALE.length - 1) % RATIONALE.length)} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent hover:text-accent">Previous</button>
              <button onClick={() => pickMarker((sel + 1) % RATIONALE.length)} className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white">Next</button>
            </div>
            <button onClick={() => { setSel(null); setWhy(false); }} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent hover:text-accent">Close</button>
          </div>
        </div>
      )}
      <div className="absolute left-4 top-4 flex max-w-[60%] flex-wrap gap-1.5">
        {Object.entries(VIEWS).map(([k, vw]) => (
          <button
            key={k}
            onClick={() => { setView(k); viewApi.current?.go(k); }}
            className={`rounded-full border px-3 py-1 text-[12px] font-medium shadow transition-colors ${view === k ? "border-accent bg-accent text-white" : "border-border bg-surface/95 text-foreground hover:border-accent hover:text-accent"}`}
          >
            {vw.label}
          </button>
        ))}
      </div>

      <div className="absolute right-4 top-4 flex flex-col items-end gap-2">
        <button
          onClick={() => (walking ? avatarApi.current?.stop() : avatarApi.current?.start())}
          className={`rounded-full border border-border bg-surface/95 font-medium text-foreground shadow transition-colors hover:border-accent hover:text-accent ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
        >
          {walking ? "Exit  ·  Esc" : "Take control of YOU"}
        </button>
        <button
          onClick={toggleSound}
          className={`rounded-full border font-medium shadow transition-colors ${sound ? "border-accent bg-accent text-white" : "border-border bg-surface/95 text-foreground hover:border-accent hover:text-accent"} ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
        >
          Sound: {sound ? "on" : "off"}
        </button>
        <button
          onClick={toggleFull}
          className={`rounded-full border border-border bg-surface/95 font-medium text-foreground shadow transition-colors hover:border-accent hover:text-accent ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
        >
          {full ? "Exit full screen" : "Full screen"}
        </button>
        <button
          onClick={() => { setDots((d) => !d); setSel(null); setWhy(false); }}
          className={`rounded-full border font-medium shadow transition-colors ${dots ? "border-border bg-surface/95 text-foreground hover:border-accent hover:text-accent" : "border-accent bg-accent text-white"} ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
        >
          {dots ? "Hide red dots" : "Show red dots"}
        </button>
        {!walking && (
          <button
            onClick={() => { if (storyId) storyApi.current?.stop(); setStoriesOpen((o) => !o); setSel(null); setWhy(false); }}
            className={`rounded-full border font-medium shadow transition-colors ${storiesOpen || storyId ? "border-accent bg-accent text-white" : "border-border bg-surface/95 text-foreground hover:border-accent hover:text-accent"} ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
          >
            People stories
          </button>
        )}
        {walking && !locked && (
          <p className="max-w-[220px] rounded-md bg-accent px-3 py-2 text-right text-[11px] font-medium leading-relaxed text-white shadow">
            Click the view to capture the mouse, then look around with your trackpad
          </p>
        )}
        {walking && (
          <p className="max-w-[220px] rounded-md bg-surface/90 px-3 py-2 text-right text-[11px] leading-relaxed text-muted shadow">
            W A S D or arrows to move · mouse / trackpad to look · E to sit, work the curtain and door, or start the robot vacuum · R at a whiteboard to draw · F to read why the nearest part looks this way
          </p>
        )}
        <button
          onClick={() => setNames((n) => !n)}
          className={`rounded-full border border-border bg-surface/95 font-medium text-foreground shadow transition-colors hover:border-accent hover:text-accent ${embed ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-sm"}`}
        >
          Names: {names ? "on" : "off"}
        </button>
      </div>

      <div className="absolute bottom-4 right-4 w-[min(92%,340px)] rounded-lg border border-border bg-surface/95 p-3 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1">
            {DATES.map((d, i) => (
              <button
                key={d.id}
                onClick={() => setDateIdx(i)}
                className={`rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors ${i === dateIdx ? "border-accent bg-accent text-white" : "border-border text-foreground hover:border-accent hover:text-accent"}`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="rounded-full border border-border px-3 py-1 text-[12px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            aria-label={playing ? "Pause the sun" : "Play the sun across the day"}
          >
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        <input
          type="range"
          min={420}
          max={1200}
          step={5}
          value={minutes}
          onChange={(e) => { setPlaying(false); setMinutes(Number(e.target.value)); }}
          className="mt-3 w-full accent-[var(--accent,#b5521b)]"
          aria-label="Time of day"
        />
        <p className="mt-1 text-[12px] leading-snug text-foreground/75">
          <span className="font-semibold text-foreground">{clock(minutes)}</span>
          {up
            ? ` · sun ${Math.round(info.alt)}° high, from the ${COMPASS[Math.round(info.az / 45) % 8]}`
            : " · the sun is down"}
        </p>
      </div>
      {drawOn && stickyAt && (
        <div className="absolute z-20 w-[220px] rounded-lg border border-border bg-surface p-2 shadow-xl" style={{ left: Math.max(8, stickyAt.sx - 110), top: Math.max(8, stickyAt.sy + 10) }}>
          <textarea
            autoFocus
            value={stickyText}
            onChange={(e) => setStickyText(e.target.value.slice(0, 80))}
            placeholder="Write on the sticky note"
            className="h-16 w-full resize-none rounded border border-border bg-background p-2 text-[13px] text-foreground outline-none focus:border-accent"
          />
          <div className="mt-1.5 flex justify-end gap-1.5">
            <button onClick={() => { boardApi.current?.cancel(); setStickyAt(null); }} className="rounded-full border border-border px-3 py-1 text-[12px] hover:border-accent">Cancel</button>
            <button onClick={() => { boardApi.current?.place(stickyText, brush.note); setStickyAt(null); }} className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white">Stick it</button>
          </div>
        </div>
      )}
      {drawOn && (
        <div className="absolute bottom-16 left-4 flex max-w-[330px] flex-col gap-2 rounded-lg border border-border bg-surface/95 p-3 shadow-xl">
          <p className="text-[12px] leading-snug text-foreground/80">Drag on the whiteboard to draw, or pick Sticky note and click to stick one. Press R or Esc when you are done.</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {["#222222", "#2a5db0", "#c8402f", "#2c8a55"].map((c) => (
              <button
                key={c}
                onClick={() => setBrush((b) => ({ ...b, color: c, eraser: false, sticky: false }))}
                aria-label={`Pen ${c}`}
                className={`h-6 w-6 rounded-full border-2 ${!brush.eraser && brush.color === c ? "border-accent" : "border-white"} shadow`}
                style={{ background: c }}
              />
            ))}
            <button onClick={() => setBrush((b) => ({ ...b, size: b.size === 7 ? 15 : 7 }))} className="rounded-full border border-border px-2.5 py-1 text-[12px] hover:border-accent">{brush.size === 7 ? "Thin" : "Thick"}</button>
            <button onClick={() => setBrush((b) => ({ ...b, sticky: !b.sticky, eraser: false }))} className={`rounded-full border px-2.5 py-1 text-[12px] ${brush.sticky ? "border-accent bg-accent text-white" : "border-border hover:border-accent"}`}>Sticky note</button>
            {brush.sticky && ["#ffe38a", "#ffb7a3", "#b9e0a5", "#a9d3f2"].map((c) => (
              <button key={c} onClick={() => setBrush((b) => ({ ...b, note: c }))} aria-label={`Note ${c}`} className={`h-6 w-6 rounded-sm border-2 ${brush.note === c ? "border-accent" : "border-white"} shadow`} style={{ background: c }} />
            ))}
            <button onClick={() => setBrush((b) => ({ ...b, eraser: !b.eraser, sticky: false }))} className={`rounded-full border px-2.5 py-1 text-[12px] ${brush.eraser ? "border-accent bg-accent text-white" : "border-border hover:border-accent"}`}>Eraser</button>
            <button onClick={() => { if (window.confirm("Clear all three whiteboards for everyone?")) boardApi.current?.clear(); }} className="rounded-full border border-border px-2.5 py-1 text-[12px] hover:border-accent">Clear</button>
          </div>
        </div>
      )}
      {walking && drawHint && !drawOn && (
        <p className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-foreground/90 px-5 py-2.5 text-sm font-medium text-white shadow-lg">Press R to draw on the whiteboard</p>
      )}
      {guardSay && (
        <p className="absolute left-1/2 top-24 z-20 max-w-[min(90%,420px)] -translate-x-1/2 rounded-lg bg-surface px-4 py-2.5 text-center text-sm text-foreground shadow-lg">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">Guard (scripted)</span>
          {guardSay}
        </p>
      )}
      {walking && hint && (
        <button
          onClick={() => avatarApi.current?.sit()}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-foreground/90 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-accent"
        >
          {hint === "sit" ? "Press E to sit" : hint === "stand" ? "Press E to stand up" : hint === "curtain-close" ? "Press E to draw the curtain" : hint === "curtain-open" ? "Press E to open the curtain" : hint === "door-close" ? "Press E to close the door" : hint === "door-open" ? "Press E to open the door" : hint === "guard" ? "Press E to talk to the guard" : hint === "ent-close" ? "Press E to close the entrance door" : hint === "ent-open" ? "Press E to open the entrance door" : hint === "vac-on" ? "Press E to start the robot vacuum" : "Press E to stop the robot vacuum"}
        </button>
      )}
      {walking && (
        <div className="absolute bottom-4 left-4 grid grid-cols-3 gap-1 sm:hidden" aria-hidden>
          {[["", ""], ["ArrowUp", "\u2191"], ["", ""], ["ArrowLeft", "\u21b6"], ["ArrowDown", "\u2193"], ["ArrowRight", "\u21b7"]].map(([k, label], i) =>
            k ? (
              <button
                key={i}
                onPointerDown={(e) => { e.preventDefault(); avatarApi.current?.press(k, true); }}
                onPointerUp={() => avatarApi.current?.press(k, false)}
                onPointerLeave={() => avatarApi.current?.press(k, false)}
                onPointerCancel={() => avatarApi.current?.press(k, false)}
                className="h-11 w-11 touch-none rounded-lg border border-border bg-surface/90 text-lg text-foreground shadow"
              >
                {label}
              </button>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      )}
    </div>
  );
}
