"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// touch devices: phones and tablets
export const isTouch = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

// tells a render loop whether its canvas is on screen, so models that are scrolled away cost nothing
export function watchOnScreen(el: Element) {
  const state = { on: true, stop: () => {} };
  const io = new IntersectionObserver(([e]) => { state.on = e.isIntersecting; }, { rootMargin: "100px" });
  io.observe(el);
  state.stop = () => io.disconnect();
  return state;
}

// builds a 3D model only when the reader gets close to it; on a phone it is also dropped again once far away
export function LazyScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const drop = isTouch();
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShow(true); }, { rootMargin: "600px" });
    const far = new IntersectionObserver(([e]) => { if (drop && !e.isIntersecting && !document.fullscreenElement) setShow(false); }, { rootMargin: "1600px" });
    near.observe(el);
    far.observe(el);
    return () => { near.disconnect(); far.disconnect(); };
  }, []);
  return <div ref={ref} className="absolute inset-0">{show ? children : null}</div>;
}
