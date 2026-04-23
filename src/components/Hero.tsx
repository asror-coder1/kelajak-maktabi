import { Sparkles, ArrowRight, Brain, BarChart3 } from "lucide-react";
import heroImg from "@/assets/hero-school.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Kelajak maktabi 2030 — futuristik sinfxona"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 grid-bg" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-neon-cyan/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-neon-magenta/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center py-20">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neon-border text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-neon-cyan" />
            <span className="text-gradient">Ta'lim 4.0 — Kelajak shu yerda</span>
          </div>

          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
            <span className="block text-foreground">Kelajak</span>
            <span className="block text-gradient">Maktabi</span>
            <span className="block text-foreground/90">2030</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Sun'iy intellekt o'qituvchilar, virtual darslar va aqlli baholash tizimlari bilan
            o'qishning yangi avlodi. <span className="text-neon-cyan">Ertangi maktab — bugun</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#ai"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-primary-foreground bg-neon-cyan hover:bg-neon-cyan/90 transition-all animate-pulse-glow"
            >
              Darsni boshlash
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#ai"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-foreground neon-border hover:border-neon-magenta/60 transition-all"
            >
              <Brain className="h-4 w-4 text-neon-magenta" />
              AI bilan suhbat
            </a>
            <a
              href="#assess"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-foreground neon-border hover:border-neon-purple/60 transition-all"
            >
              <BarChart3 className="h-4 w-4 text-neon-purple" />
              Statistika
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neon-cyan/15 max-w-xl">
            {[
              { v: "10K+", l: "AI darslar" },
              { v: "98%", l: "Aniqlik" },
              { v: "24/7", l: "Yordam" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-bold text-2xl md:text-3xl text-gradient">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual: holographic card stack */}
        <div className="relative hidden lg:block animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <div className="relative h-[500px] w-full">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-neon-cyan/30 animate-pulse-glow" />
            <div className="absolute inset-8 rounded-full border border-neon-magenta/20" />
            <div className="absolute inset-16 rounded-full border border-neon-purple/20" />

            {/* Center glow */}
            <div className="absolute inset-1/3 rounded-full bg-gradient-to-br from-neon-cyan/40 via-neon-purple/30 to-neon-magenta/40 blur-2xl animate-pulse-glow" />

            {/* Floating chips */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg neon-border text-sm font-medium animate-float">
              <span className="text-neon-cyan">⚡</span> AI Aktiv
            </div>
            <div className="absolute bottom-12 left-8 px-4 py-2 rounded-lg neon-border text-sm font-medium animate-float" style={{ animationDelay: "1s" }}>
              🥽 VR Online
            </div>
            <div className="absolute top-1/2 right-4 px-4 py-2 rounded-lg neon-border text-sm font-medium animate-float" style={{ animationDelay: "2s" }}>
              🤖 Robot Hozir
            </div>
            <div className="absolute bottom-20 right-12 px-4 py-2 rounded-lg neon-border text-sm font-medium animate-float" style={{ animationDelay: "1.5s" }}>
              📊 100% Baho
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scan line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50" />
    </section>
  );
};

export default Hero;
