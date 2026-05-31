import { Reveal } from "./Reveal";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    n: "01",
    title: "MemeHub",
    tag: "MERN · Personal",
    desc: "Web-based meme-sharing platform with full frontend & backend integration and user-first content flows.",
    href: "#",
  },
  {
    n: "02",
    title: "OneChain Tasks",
    tag: "Web3 · OneChain",
    desc: "Decentralized task-analysis app exploring transparent on-chain workflow monitoring.",
    href: "#",
  },
  {
    n: "03",
    title: "Historic Quest",
    tag: "Roblox · Gamified Learning",
    desc: "Educational branching-narrative game built in Roblox Studio. CTRL+ALT+HACK '24 Finalist.",
    href: "#",
  },
  {
    n: "04",
    title: "TicketBot",
    tag: "Dialogflow · SIH 2024",
    desc: "Conversational chatbot automating ticket booking and payment-link generation.",
    href: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-20">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.4em] mb-4">
              THE ARTWORKS
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter leading-[0.9]">
              Bring your <span className="italic text-neon">imagination</span>
              <br />
              into reality.
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((p, i) => (
            <Reveal key={p.n} delay={i * 80}>
              <a
                href={p.href}
                className="group relative grid grid-cols-12 items-center gap-6 py-8 px-2 transition-colors hover:bg-white/[0.02]"
              >
                <div className="col-span-2 sm:col-span-1 font-mono text-xs text-muted-foreground tracking-[0.3em]">
                  {p.n}
                </div>
                <div className="col-span-10 sm:col-span-5">
                  <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tighter group-hover:translate-x-2 transition-transform duration-500">
                    {p.title}
                  </h3>
                </div>
                <div className="col-span-12 sm:col-span-4 text-sm text-muted-foreground">
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-neon mb-1">{p.tag}</div>
                  <p className="leading-relaxed">{p.desc}</p>
                </div>
                <div className="col-span-12 sm:col-span-2 flex justify-end">
                  <span className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-muted-foreground group-hover:text-neon transition-colors">
                    VISIT
                    <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                {/* neon underline sweep on hover */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon group-hover:w-full transition-all duration-700" style={{ boxShadow: "0 0 12px #d4ff3a" }} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}