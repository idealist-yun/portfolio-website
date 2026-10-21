import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Pendleton Revolution — Ian Lee" };

export default function PendletonPlayPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link href="/toy" className="font-mono text-[11px] uppercase tracking-wider text-muted hover:text-accent">← Toy</Link>
      <div className="mt-6">
        <PageHeader wide eyebrow="Fan game · In development" title="Pendleton Revolution" lede="Play it here. Pick a character, then use the arrow keys to walk around the academy." />
      </div>
      <p className="mb-4 rounded-lg border border-border px-4 py-3 text-sm text-foreground/80 md:hidden">
        This game needs a keyboard. Please open this page on a computer.
      </p>
      <div className="overflow-hidden rounded-lg border border-border bg-black">
        <iframe
          src="/games/pendleton/index.html"
          title="Pendleton Revolution (playable)"
          className="block h-[70vh] min-h-[420px] w-full"
          allow="autoplay; fullscreen"
        />
      </div>
      <p className="mt-3 text-sm text-muted">
        A work in progress, made as a fan of the novel. It loads about 10 MB the first time. Click inside the game once so the keys work.
      </p>
    </div>
  );
}
