"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { nav, profile, type NavItem } from "@/data/profile";

// The one header for every page, home included, so the logo and menu never move between pages.
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const groupActive = (item: NavItem) => !!item.children?.some((c) => isActive(c.href));
  const linkClass = (active: boolean) =>
    `font-mono text-[11px] uppercase tracking-wider transition-colors ${
      active ? "text-accent" : "text-muted hover:text-foreground"
    }`;

  const linkedin = profile.linkedin ? (
    <a
      href={profile.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass(false)}
    >
      LinkedIn ↗
    </a>
  ) : null;

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group pt-1.5"
          title="Everything starts from a dot"
          onClick={() => setOpen(false)}
        >
          <Logo className="text-[1.8rem]" />
        </Link>

        <nav ref={navRef} className="hidden items-center gap-8 md:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() => setMenu((v) => (v === item.label ? null : item.label))}
                  aria-expanded={menu === item.label}
                  aria-haspopup="menu"
                  className={linkClass(groupActive(item) || menu === item.label)}
                >
                  {item.label} {menu === item.label ? "▴" : "▾"}
                </button>
                {menu === item.label && (
                  <div role="menu" className="absolute left-1/2 top-full z-50 mt-3 min-w-[9.5rem] -translate-x-1/2 rounded-lg border border-border bg-surface py-2 shadow-[0_14px_30px_-18px_rgba(29,27,24,0.6)]">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        role="menuitem"
                        onClick={() => setMenu(null)}
                        className={`block px-4 py-2 ${linkClass(isActive(c.href))}`}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className={linkClass(isActive(item.href!))}>
                {item.label}
              </Link>
            )
          )}
          {linkedin}
        </nav>

        <button
          className="text-sm text-muted md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-3 md:hidden">
          {nav.flatMap((item) =>
            item.children
              ? item.children.map((c) => ({ href: c.href, label: `${item.label} · ${c.label}` }))
              : [{ href: item.href!, label: item.label }]
          ).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`py-2 ${linkClass(isActive(item.href))}`}
            >
              {item.label}
            </Link>
          ))}
          {linkedin && <span className="py-2">{linkedin}</span>}
        </nav>
      )}
    </header>
  );
}
