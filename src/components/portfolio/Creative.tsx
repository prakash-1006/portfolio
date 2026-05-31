import { Reveal } from "./Reveal";

const tiles = [
  { title: "Mobile Banking UI", tag: "Concept · Figma", grad: "from-[#d4ff3a]/30 to-[#e9ff7a]/10" },
  { title: "Music Player", tag: "Glassmorphism", grad: "from-[#e9ff7a]/30 to-[#d4ff3a]/5" },
  { title: "Travel App", tag: "Onboarding flow", grad: "from-[#d4ff3a]/25 to-purple-500/10" },
  { title: "Dashboard System", tag: "Design system", grad: "from-fuchsia-500/20 to-[#d4ff3a]/10" },
  { title: "Landing Page", tag: "Brand identity", grad: "from-[#e9ff7a]/20 to-[#d4ff3a]/20" },
  { title: "Watch OS", tag: "Wearable UI", grad: "from-[#d4ff3a]/30 to-rose-500/10" },
];

export function Creative() {
  return (
    <section id="creative" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-neon uppercase tracking-[0.3em] mb-3">// 05 — Creative Zone</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter">
                Design <span className="gradient-text">explorations</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm">
              Visual studies and UI/UX experiments from my Figma playground.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tiles.map((t, i) => (
            <Reveal key={t.title} delay={i * 80}>
              <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden glass cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${t.grad}`} />
                <div className="absolute inset-0" style={{
                  backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1), transparent 50%), radial-gradient(circle at 70% 80%, rgba(212,255,58,0.2), transparent 50%)"
                }} />
                {/* mock UI rectangles */}
                <div className="absolute inset-6 flex flex-col gap-2">
                  <div className="h-2 w-12 rounded-full bg-white/30" />
                  <div className="h-2 w-20 rounded-full bg-white/15" />
                  <div className="flex-1 mt-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10" />
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <div className="h-8 rounded-lg bg-white/10" />
                    <div className="h-8 rounded-lg bg-neon/40" />
                    <div className="h-8 rounded-lg bg-white/10" />
                  </div>
                </div>
                {/* overlay info */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background via-background/60 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-neon mb-1">{t.tag}</div>
                  <h3 className="font-display text-lg font-semibold">{t.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}