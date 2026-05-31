import { Reveal } from "./Reveal";
import { Github, Linkedin, Instagram, Twitter, Mail, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute inset-0 grid-bg radial-fade opacity-30" />
      <div className="relative mx-auto max-w-4xl">
        <Reveal>
          <div className="mb-12 text-center">
            <div className="text-xs font-mono text-neon uppercase tracking-[0.3em] mb-3">// 06 — Contact</div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tighter">
              Let's build something <span className="gradient-text text-glow">unreal</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Got a project, role or wild idea? Drop a message — I usually reply within a day.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <form
            className="glass rounded-3xl p-6 sm:p-10 space-y-5"
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! I'll get back to you soon."); }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm focus:outline-none focus:border-neon focus:bg-white/[0.05] transition-colors"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm focus:outline-none focus:border-neon focus:bg-white/[0.05] transition-colors"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm focus:outline-none focus:border-neon focus:bg-white/[0.05] transition-colors resize-none"
            />
            <button
              type="submit"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neon text-primary-foreground font-medium neon-glow hover:scale-[1.03] transition-transform"
            >
              Send Message
              <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <a href="mailto:prakash.27csb@licet.ac.in" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-neon transition-colors">
              <Mail className="h-4 w-4" />
              <span>prakash.27csb@licet.ac.in</span>
            </a>
            <div className="flex items-center gap-3">
              {[Github, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-neon hover:text-primary-foreground hover:neon-glow hover:scale-110 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="relative mt-24 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground font-mono">
        © 2026 Prakash R · Crafted with ◆ and lots of pink glow
      </footer>
    </section>
  );
}