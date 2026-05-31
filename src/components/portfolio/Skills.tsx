import { Reveal } from "./Reveal";

const skills = [
  "React", "JavaScript", "Java", "Python", "React Native", "MongoDB",
  "Node.js", "AWS", "Git", "Figma", "UI/UX",
];

export function Skills() {
  // distribute into 2 orbital rings
  const inner = skills.slice(0, 5);
  const outer = skills.slice(5);

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-16 text-center">
            <div className="text-xs font-mono text-neon uppercase tracking-[0.3em] mb-3">// 02 — Skills</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter">
              Tools in my <span className="gradient-text">orbit</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Orbit visual */}
          <Reveal>
            <div className="relative mx-auto h-[420px] w-[420px] max-w-full">
              <div className="absolute inset-0 rounded-full border border-neon/15" />
              <div className="absolute inset-[60px] rounded-full border border-neon/25" />
              <div className="absolute inset-[120px] rounded-full border border-neon/40" />
              {/* center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 rounded-full glass-pink neon-glow flex items-center justify-center font-display font-bold text-2xl gradient-text">
                  PR
                </div>
              </div>
              {/* outer orbit */}
              <div
                className="absolute inset-0"
                style={{ animation: "spin 30s linear infinite" }}
              >
                {outer.map((s, i) => {
                  const angle = (i / outer.length) * Math.PI * 2;
                  const r = 210;
                  const x = (Math.cos(angle) * r).toFixed(2);
                  const y = (Math.sin(angle) * r).toFixed(2);
                  return (
                    <div
                      key={s}
                      className="absolute top-1/2 left-1/2 px-3 py-1.5 rounded-full glass text-xs font-mono"
                      style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
                    >
                      <span style={{ animation: "spin 30s linear infinite reverse", display: "inline-block" }}>{s}</span>
                    </div>
                  );
                })}
              </div>
              {/* inner orbit (reverse) */}
              <div
                className="absolute inset-0"
                style={{ animation: "spin 20s linear infinite reverse" }}
              >
                {inner.map((s, i) => {
                  const angle = (i / inner.length) * Math.PI * 2;
                  const r = 130;
                  const x = (Math.cos(angle) * r).toFixed(2);
                  const y = (Math.sin(angle) * r).toFixed(2);
                  return (
                    <div
                      key={s}
                      className="absolute top-1/2 left-1/2 px-3 py-1.5 rounded-full glass-pink text-xs font-mono text-neon-soft"
                      style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
                    >
                      <span style={{ animation: "spin 20s linear infinite", display: "inline-block" }}>{s}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <h3 className="font-display text-2xl font-semibold mb-4">A polyglot toolbelt</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From spinning up scalable backends on AWS to crafting smooth React Native interfaces and pixel-perfect Figma systems — every tool earns its place by shipping real product.
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full text-xs glass hover:border-neon/40 hover:text-neon transition-colors cursor-default">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}