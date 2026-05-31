import { Reveal } from "./Reveal";
import { Trophy, Medal, Award, Star } from "lucide-react";

const items = [
  { icon: Trophy, title: "SIH 2024 Finalist", sub: "Smart India Hackathon — Round 3", year: "2024" },
  { icon: Medal, title: "CTRL+ALT+HACK Finalist", sub: "Top 15 nationwide", year: "2024" },
  { icon: Award, title: "VIT Ideathon Runner-up", sub: "AI Recruitment Assistant", year: "2024" },
  { icon: Star, title: "IBM Datathon 2024", sub: "Dataset analysis & model evaluation", year: "2024" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 text-center">
            <div className="text-xs font-mono text-neon uppercase tracking-[0.3em] mb-3">// 04 — Achievements</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter">
              Wins & <span className="gradient-text">milestones</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <div className="group relative h-full p-6 rounded-2xl glass overflow-hidden hover:border-neon/40 transition-all duration-500 hover:-translate-y-1">
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-neon/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl glass-pink flex items-center justify-center mb-5 neon-glow">
                    <a.icon className="h-5 w-5 text-neon" />
                  </div>
                  <div className="text-[10px] font-mono text-neon uppercase tracking-widest mb-1">{a.year}</div>
                  <h3 className="font-display text-lg font-semibold mb-1">{a.title}</h3>
                  <p className="text-xs text-muted-foreground">{a.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}