import { Rocket, Landmark, Atom, Globe2 } from "lucide-react";

const lessons = [
  {
    icon: Rocket,
    title: "Marsga sayohat",
    desc: "Qizil sayyoraga virtual sayohat — kraterlar, atmosfera va Curiosity rovere bilan.",
    tag: "Astronomiya",
    color: "from-neon-magenta/40 to-neon-cyan/30",
    glow: "magenta",
  },
  {
    icon: Landmark,
    title: "Qadimgi Misr",
    desc: "Piramidalar ichida sayr qiling, fir'avnlar bilan uchrashing, ieroglif o'qing.",
    tag: "Tarix",
    color: "from-neon-cyan/40 to-neon-purple/30",
    glow: "cyan",
  },
  {
    icon: Atom,
    title: "Atom dunyosi",
    desc: "Molekulalar ichiga kiring va kimyoviy reaksiyalarni o'z ko'zingiz bilan ko'ring.",
    tag: "Kimyo · Fizika",
    color: "from-neon-purple/40 to-neon-magenta/30",
    glow: "purple",
  },
  {
    icon: Globe2,
    title: "Okean tubiga",
    desc: "Mariana botig'iga sho'ng'iing, noyob suvosti hayotini kashf eting.",
    tag: "Biologiya",
    color: "from-neon-cyan/40 to-neon-green/30",
    glow: "cyan",
  },
];

const VirtualLessons = () => {
  return (
    <section id="vr" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="container relative">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-xs font-semibold uppercase tracking-widest mb-5">
            <Rocket className="h-3.5 w-3.5 text-neon-cyan" />
            <span className="text-foreground/80">Modul 02</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-4">
            Virtual <span className="text-gradient">Darslar</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            VR/AR texnologiyasi yordamida darsxonadan chiqmasdan koinotga, qadimgi
            sivilizatsiyalarga va atom ichiga sayohat qiling.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {lessons.map((l, i) => {
            const Icon = l.icon;
            return (
              <article
                key={l.title}
                className="group relative neon-border rounded-2xl p-8 overflow-hidden hover:translate-y-[-4px] transition-transform duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`absolute -top-32 -right-32 h-64 w-64 rounded-full bg-gradient-to-br ${l.color} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="relative space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`h-14 w-14 rounded-xl flex items-center justify-center bg-background/60 border border-neon-cyan/30 ${l.glow === "magenta" ? "glow-magenta" : l.glow === "purple" ? "glow-purple" : "glow-cyan"}`}>
                      <Icon className="h-7 w-7 text-neon-cyan" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground border border-neon-cyan/20 rounded-full px-3 py-1">
                      {l.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl mb-2 group-hover:text-neon-cyan transition-colors">
                      {l.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{l.desc}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-neon-cyan/10">
                    <div className="flex items-center gap-2 text-xs text-neon-green">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse" />
                      VR tayyor
                    </div>
                    <button className="text-xs font-semibold text-neon-cyan hover:text-neon-magenta transition-colors">
                      Kirish →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VirtualLessons;
