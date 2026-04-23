import { Bot, Clock, Bell, BookOpen, Coffee } from "lucide-react";

const reminders = [
  { icon: BookOpen, text: "Bugun matematika darsi — 14:00", color: "neon-cyan", time: "10 daqiqa" },
  { icon: Clock, text: "Siz bugun 2 soat o'qidingiz 🎯", color: "neon-green", time: "Hozir" },
  { icon: Bell, text: "Ingliz tili testi yaqinlashmoqda", color: "neon-magenta", time: "Ertaga" },
  { icon: Coffee, text: "5 daqiqa tanaffus qilishingiz kerak", color: "neon-purple", time: "1 soat" },
];

const RobotAssistant = () => {
  return (
    <section id="robot" className="relative py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Orbiting rings */}
              <div className="absolute inset-0 rounded-full border border-neon-cyan/20" />
              <div className="absolute inset-6 rounded-full border border-neon-magenta/20 animate-pulse-glow" />
              <div className="absolute inset-12 rounded-full border border-neon-purple/20" />

              {/* Robot core */}
              <div className="absolute inset-1/4 rounded-3xl bg-gradient-to-br from-neon-cyan/30 via-background to-neon-magenta/30 border border-neon-cyan/40 flex items-center justify-center backdrop-blur-xl glow-cyan">
                <Bot className="h-24 w-24 text-neon-cyan animate-float" strokeWidth={1.2} />
              </div>

              {/* Orbiting dots */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative h-0 w-0">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute h-3 w-3 rounded-full bg-neon-cyan glow-cyan"
                      style={{
                        animation: `orbit 12s linear infinite`,
                        animationDelay: `${-i * 3}s`,
                        transformOrigin: "center",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Voice waves */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-1 h-8">
                {[3, 6, 4, 8, 5, 7, 4, 6, 3].map((h, i) => (
                  <div
                    key={i}
                    className="w-1 bg-neon-cyan rounded-full animate-pulse"
                    style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s`, animationDuration: "1s" }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-xs font-semibold uppercase tracking-widest mb-5">
              <Bot className="h-3.5 w-3.5 text-neon-green" />
              <span className="text-foreground/80">Modul 04</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-4">
              Robot <span className="text-gradient">Yordamchi</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              ARIA — sizning shaxsiy robotingiz. Eslatadi, motivatsiya beradi va kuningizni
              eng samarali tarzda rejalashtirishga yordam beradi.
            </p>

            <div className="space-y-3">
              {reminders.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl neon-border hover:border-neon-cyan/60 transition-all group"
                  >
                    <div className={`h-10 w-10 rounded-lg bg-${r.color}/15 flex items-center justify-center shrink-0`}>
                      <Icon className={`h-5 w-5 text-${r.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{r.text}</p>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono shrink-0">{r.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RobotAssistant;
