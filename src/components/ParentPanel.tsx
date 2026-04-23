import { Users, Calendar, Award, Activity } from "lucide-react";

const ParentPanel = () => {
  const days = [
    { d: "Du", v: 80 },
    { d: "Se", v: 95 },
    { d: "Cho", v: 60 },
    { d: "Pa", v: 100 },
    { d: "Ju", v: 88 },
    { d: "Sha", v: 45 },
    { d: "Ya", v: 70 },
  ];

  return (
    <section id="parent" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-xs font-semibold uppercase tracking-widest mb-5">
            <Users className="h-3.5 w-3.5 text-neon-cyan" />
            <span className="text-foreground/80">Modul 05</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-4">
            Ota-ona <span className="text-gradient">Paneli</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Farzandingizning bilim olish jarayonini real vaqtda kuzating: davomat,
            baholar va faollik — bir oynada.
          </p>
        </div>

        <div className="neon-border rounded-2xl p-6 md:p-10 relative overflow-hidden">
          <div className="absolute -top-40 right-0 w-96 h-96 rounded-full bg-neon-purple/10 blur-3xl" />

          <div className="relative grid md:grid-cols-3 gap-6 mb-10">
            {/* Child card */}
            <div className="md:col-span-1 flex items-center gap-4 p-4 rounded-xl bg-background/40 border border-neon-cyan/20">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-display font-bold text-xl text-background">
                AS
              </div>
              <div>
                <div className="font-display font-bold">Aziz Salimov</div>
                <div className="text-xs text-muted-foreground">7-sinf · Yosh: 13</div>
              </div>
            </div>

            {/* Quick stats */}
            {[
              { icon: Calendar, label: "Davomat", value: "96%", color: "neon-green" },
              { icon: Award, label: "O'rtacha baho", value: "4.8", color: "neon-cyan" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="p-4 rounded-xl bg-background/40 border border-neon-cyan/20 flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-lg bg-${s.color}/15 flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 text-${s.color}`} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                    <div className={`font-display font-bold text-2xl text-${s.color}`}>{s.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Activity chart */}
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-neon-magenta" />
                <h3 className="font-display font-semibold">Haftalik faollik</h3>
              </div>
              <span className="text-xs text-muted-foreground">daqiqalar</span>
            </div>

            <div className="grid grid-cols-7 gap-3 h-48 items-end">
              {days.map((day, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group">
                  <div className="relative flex-1 w-full flex items-end">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-neon-cyan/40 to-neon-magenta/80 transition-all group-hover:from-neon-cyan/60 group-hover:to-neon-magenta"
                      style={{
                        height: `${day.v}%`,
                        boxShadow: "0 0 20px hsl(var(--neon-magenta) / 0.3)",
                      }}
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-center font-mono pt-1 text-neon-cyan">
                        {day.v}m
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{day.d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subjects breakdown */}
          <div className="mt-10 pt-8 border-t border-neon-cyan/10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { s: "Matematika", g: "5", c: "neon-cyan" },
              { s: "Fizika", g: "4", c: "neon-magenta" },
              { s: "Ingliz tili", g: "5", c: "neon-purple" },
              { s: "Tarix", g: "4", c: "neon-green" },
            ].map((sb) => (
              <div key={sb.s} className="p-4 rounded-xl bg-background/40 border border-neon-cyan/20 flex items-center justify-between">
                <span className="text-sm text-foreground/80">{sb.s}</span>
                <span className={`font-display font-bold text-2xl text-${sb.c}`}>{sb.g}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentPanel;
