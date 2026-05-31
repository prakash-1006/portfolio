import { useEffect, useState } from "react";

type Phase = "logo" | "band" | "reveal" | "out";

export function Loader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("logo");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("band"), 900);
    const t2 = setTimeout(() => setPhase("reveal"), 2400);
    const t3 = setTimeout(() => setPhase("out"), 3100);
    const t4 = setTimeout(onDone, 3900);
    return () => { [t1, t2, t3, t4].forEach(clearTimeout); };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-all duration-[800ms] ${phase === "out" ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      style={{ background: phase === "logo" ? "#f5f5f5" : "#050505", transition: "background 700ms ease" }}
    >
      {/* PHASE 1 — Logo on white */}
      <div
        className={`absolute top-[12%] flex flex-col items-center transition-all duration-700 ${phase === "logo" ? "opacity-100 scale-100" : "opacity-0 -translate-y-6 scale-90"}`}
      >
        <div className="relative h-20 w-20 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="h-full w-full" fill="none" stroke="#0a0a0a" strokeWidth="3" strokeLinejoin="round">
            <path d="M10 45 L10 15 L25 25 L25 45" />
            <path d="M20 45 L20 22 L35 32 L35 50" />
            <path d="M30 50 L30 28 L45 38 L45 55" />
          </svg>
        </div>
        <div className="mt-4 font-mono text-[10px] tracking-[0.4em] text-black/60">PRAKASH.R</div>
      </div>

      {/* PHASE 2 — Dark band with LOADING PORTFOLIO + horizontal sweep lines */}
      <div
        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 transition-all duration-700 ease-out ${
          phase === "band" ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* horizontal sweep lines */}
        <div
          className={`absolute left-0 top-1/2 h-[2px] bg-white transition-all ease-[cubic-bezier(0.7,0,0.2,1)] ${
            phase === "band" ? "w-[15%] duration-[900ms]" : "w-0 duration-300"
          }`}
          style={{ transform: "translateY(-50%)" }}
        />
        <div
          className={`absolute right-0 top-1/2 h-[2px] bg-white transition-all ease-[cubic-bezier(0.7,0,0.2,1)] ${
            phase === "band" ? "w-[15%] duration-[900ms]" : "w-0 duration-300"
          }`}
          style={{ transform: "translateY(-50%)" }}
        />

        {/* dark band */}
        <div
          className={`mx-auto bg-[#0a0a0a] rounded-3xl overflow-hidden flex items-center justify-center transition-all duration-[900ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
            phase === "band" ? "h-[55vh] max-h-[420px] w-[78%] max-w-5xl opacity-100" : "h-0 w-0 opacity-0"
          }`}
        >
          <div className="relative">
            <h2
              className="font-display font-black text-white tracking-tight text-3xl sm:text-5xl lg:text-6xl whitespace-nowrap"
              style={{
                animation: phase === "band" ? "fade-up 0.7s ease-out 0.45s both" : undefined,
                opacity: 0,
              }}
            >
              LOADING <span className="text-neon">PORTFOLIO</span>
            </h2>
            {/* scanning underline */}
            <div
              className="absolute -bottom-3 left-0 h-[2px] bg-neon"
              style={{
                width: "100%",
                animation: phase === "band" ? "scan-line 1.4s ease-in-out 0.8s both" : undefined,
                boxShadow: "0 0 12px #d4ff3a",
              }}
            />
          </div>
        </div>
      </div>

      {/* PHASE 3 — Reveal flash */}
      <div
        className={`absolute inset-0 bg-neon transition-opacity duration-300 pointer-events-none ${
          phase === "reveal" ? "opacity-100" : "opacity-0"
        }`}
        style={{ animation: phase === "reveal" ? "fade-flash 0.6s ease-out forwards" : undefined }}
      />
    </div>
  );
}