import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      setPos({ x: tx, y: ty });
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor='hover']"));
    };
    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      setRing({ x: rx, y: ry });
      raf = requestAnimationFrame(tick);
    };
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[200] h-2 w-2 rounded-full bg-neon mix-blend-difference transition-opacity"
        style={{
          left: pos.x, top: pos.y,
          transform: "translate(-50%, -50%)",
          opacity: hidden ? 0 : 1,
          boxShadow: "0 0 12px #d4ff3a",
        }}
      />
      <div
        className="pointer-events-none fixed z-[200] rounded-full border border-neon/60 transition-[width,height,opacity] duration-200 ease-out"
        style={{
          left: ring.x, top: ring.y,
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          transform: "translate(-50%, -50%)",
          opacity: hidden ? 0 : 1,
          backdropFilter: hovering ? "invert(1)" : undefined,
        }}
      />
    </>
  );
}