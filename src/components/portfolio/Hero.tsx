import heroImg from "@/assets/prakash-hero.png";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "./Magnetic";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = portraitRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (py - 0.5) * -14, y: (px - 0.5) * 18 });
  };
  const onLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24 pb-16">
      {/* animated grid backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg radial-fade opacity-40" />
      {/* noise grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.6%22/></svg>')" }}
      />

      {/* faint giant outline word in background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04] select-none"
      >
        <span
          className="font-display font-black tracking-tighter text-[28vw] leading-none animate-float-slow"
          style={{
            WebkitTextStroke: "1px #ffffff",
            color: "transparent",
          }}
        >
          DEV
        </span>
      </div>

      {/* vertical right-side label */}
      <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-4 text-[10px] tracking-[0.5em] text-muted-foreground font-mono">
        {["DESIGN", "BUILD", "DEPLOY"].map((w, i) => (
          <div key={w} className="flex flex-col items-center gap-3">
            <span className="[writing-mode:vertical-rl] rotate-180">{w}</span>
            {i < 2 && <span className="h-1 w-1 rounded-full bg-neon" />}
          </div>
        ))}
      </div>

      <div
        className={`relative mx-auto max-w-7xl px-6 grid grid-cols-12 gap-6 items-center min-h-[78vh] transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* LEFT — name + status */}
        <div className="col-span-12 lg:col-span-3 order-2 lg:order-1 space-y-6">
          <div className="text-xs font-mono text-muted-foreground tracking-wider">
            <span className="text-neon">👋</span> HI, MY NAME IS
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black leading-[0.95] tracking-tighter">
            <span className="text-neon">P</span>RAKASH
            <br />
            R.
          </h1>

          <div className="pt-8">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.3em] mb-3">
              CURRENT STATUS
            </div>
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-full border border-neon/40 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-neon animate-pulse" style={{ boxShadow: "0 0 12px #d4ff3a" }} />
              </div>
              <div className="text-sm">
                <div className="text-muted-foreground">Available for</div>
                <div className="text-neon font-semibold italic">Projects</div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER — portrait */}
        <div className="col-span-12 lg:col-span-5 order-1 lg:order-2 flex justify-center">
          <div
            ref={portraitRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative w-[280px] sm:w-[380px] lg:w-[460px] aspect-[3/4]"
            style={{ perspective: "1200px" }}
          >
            {/* rotating ring */}
            <div className="absolute -inset-6 rounded-full border border-neon/20 animate-[spin-slow_22s_linear_infinite] pointer-events-none" />
            <div className="absolute -inset-12 rounded-full border border-white/5 animate-[spin-slow-rev_30s_linear_infinite] pointer-events-none" />
            {/* faux big outlined letter behind */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span
                className="font-display font-black text-[18rem] leading-none opacity-20 select-none"
                style={{ WebkitTextStroke: "1px #ffffff20", color: "transparent" }}
              >
                P
              </span>
            </div>
            <div
              className="relative h-full w-full transition-transform duration-300 ease-out group"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={heroImg}
                alt="Prakash R"
                className="h-full w-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(212,255,58,0.18)] transition-all duration-500 group-hover:drop-shadow-[0_40px_80px_rgba(212,255,58,0.45)]"
              />
              {/* scan line overlay */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute left-0 right-0 h-[3px] bg-neon/70" style={{ animation: "scan-vert 2.5s linear infinite", boxShadow: "0 0 24px #d4ff3a" }} />
              </div>
              {/* cursor reticle */}
              <div className="absolute top-[28%] left-[42%] h-10 w-10 rounded-full border-2 border-neon/80 pointer-events-none animate-pulse">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-neon" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — DEVELOPER / & DESIGNER stack */}
        <div className="col-span-12 lg:col-span-4 order-3 space-y-4 text-right lg:text-left">
          <div className="font-mono text-[10px] text-neon tracking-[0.4em]">0 1</div>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
            DEVELOP<span className="text-neon">ER</span>
          </h2>
          <div className="font-mono text-[10px] text-muted-foreground tracking-[0.4em] pt-4">0 2</div>
          <h2
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] italic"
            style={{ WebkitTextStroke: "1.5px #d4ff3a", color: "transparent" }}
          >
            & DESIGNER
          </h2>
        </div>
      </div>

      {/* marquee strip */}
      <div className="relative mt-12 border-y border-white/10 bg-black/40 py-4 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[marquee_28s_linear_infinite] font-display text-3xl sm:text-5xl font-black tracking-tighter">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 items-center">
              {["FULL STACK", "✦", "MOBILE", "✦", "WEB3", "✦", "DESIGN", "✦", "MOTION", "✦", "REACT", "✦", "NODE", "✦"].map((w, i) => (
                <span key={i} className={i % 2 === 1 ? "text-neon" : "text-white/90"} style={i % 2 === 0 ? { WebkitTextStroke: "1px #ffffff80", color: "transparent" } : undefined}>{w}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* bottom CTA bar */}
      <div className="relative mx-auto max-w-7xl px-6 mt-8 flex items-center justify-between">
        <div className="flex gap-6 text-[10px] font-mono tracking-[0.3em] text-muted-foreground">
          <a href="#contact" className="hover:text-neon transition-colors">INSTAGRAM</a>
          <a href="#contact" className="hover:text-neon transition-colors">LINKEDIN</a>
          <a href="#contact" className="hover:text-neon transition-colors">GITHUB</a>
        </div>
        <Magnetic strength={0.4}>
          <a href="#contact" data-cursor="hover" className="group flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] font-mono text-muted-foreground tracking-[0.3em]">GET IN TOUCH</div>
              <div className="font-display text-xl font-bold">LET'S TALK</div>
            </div>
            <div className="h-14 w-14 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-neon transition-all duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" />
            </div>
          </a>
        </Magnetic>
      </div>
    </section>
  );
}