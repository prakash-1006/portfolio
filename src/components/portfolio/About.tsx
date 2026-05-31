import { Reveal } from "./Reveal";

const cards = [
  {
    kicker: "Engineering",
    title: "Full Stack",
    sub: "Web Builds",
    desc: "Production-ready MERN apps with clean architecture, modular APIs and snappy frontends.",
  },
  {
    kicker: "Mobile",
    title: "Cross-Platform",
    sub: "Apps",
    desc: "React Native experiences that feel native — fast, fluid and pixel-aware on any device.",
  },
  {
    kicker: "Emerging",
    title: "Web3 &",
    sub: "On-Chain UX",
    desc: "Decentralized flows on OneChain and EVM — transparent workflows wrapped in approachable UI.",
  },
  {
    kicker: "Craft",
    title: "Design",
    sub: "Systems",
    desc: "Figma-first thinking, motion-aware interfaces and micro-interactions that earn delight.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-16">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.4em] mb-4">
              MODERN ERA
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter leading-[0.9]">
              What Sets <span className="italic text-neon">Me</span>
              <br />
              Apart.
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="group relative h-full p-6 rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-neon/50 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(400px circle at 50% 0%, rgba(212,255,58,0.12), transparent 60%)" }}
                />
                <div className="relative flex flex-col h-full min-h-[260px]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-neon mb-6">
                    {c.kicker}
                  </div>
                  <h3 className="font-display text-3xl font-black leading-[0.95] tracking-tight">
                    {c.title}
                  </h3>
                  <h3 className="font-display text-3xl font-black italic leading-[0.95] tracking-tight text-neon mb-6">
                    {c.sub}
                  </h3>
                  <p className="mt-auto text-sm text-muted-foreground leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}