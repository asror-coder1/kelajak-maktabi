import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Server, Database, Cpu, HardDrive, Zap } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";

const RealtimeClock = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="font-mono text-3xl md:text-4xl text-gradient font-display font-bold tracking-widest">
      {now.toLocaleTimeString()}
    </div>
  );
};

const System = () => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge={t("roles.admin")} title={t("sidebar.system")} subtitle="System Control · Live monitoring" />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="neon-border rounded-2xl p-6 text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">System time</div>
          <RealtimeClock />
          <div className="text-xs text-muted-foreground mt-2">UTC+5 · Tashkent</div>
        </div>
        <div className="neon-border rounded-2xl p-6 lg:col-span-2 grid grid-cols-2 gap-4">
          <StatCard title="Uptime" value="99.9%" hint="30 days" icon={<Zap className="h-5 w-5" />} color="green" />
          <StatCard title="Latency" value="42ms" hint="Avg." icon={<Server className="h-5 w-5" />} color="cyan" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: "CPU", v: 42, icon: Cpu, c: "neon-cyan" },
          { l: "Memory", v: 68, icon: HardDrive, c: "neon-magenta" },
          { l: "Database", v: 35, icon: Database, c: "neon-purple" },
          { l: "Network", v: 81, icon: Server, c: "neon-green" },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.l} className="neon-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">{m.l}</span>
                <Icon className={`h-4 w-4 text-${m.c}`} />
              </div>
              <div className={`font-display font-bold text-3xl text-${m.c} mb-2`}>{m.v}%</div>
              <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${m.v}%`,
                    background: `linear-gradient(90deg, hsl(var(--${m.c})), hsl(var(--${m.c}) / 0.5))`,
                    boxShadow: `0 0 8px hsl(var(--${m.c}) / 0.5)`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="neon-border rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg mb-4">System logs</h3>
        <div className="space-y-2 font-mono text-xs max-h-72 overflow-y-auto">
          {[
            { t: "INFO", m: "User session created — Aziz S.", c: "neon-cyan" },
            { t: "OK", m: "AI service responding (42ms)", c: "neon-green" },
            { t: "INFO", m: "VR module 'Mars' loaded for 12 users", c: "neon-cyan" },
            { t: "WARN", m: "High memory usage on node-3", c: "neon-magenta" },
            { t: "OK", m: "Database backup completed (1.2GB)", c: "neon-green" },
            { t: "INFO", m: "New test created by teacher@future2030.uz", c: "neon-cyan" },
            { t: "OK", m: "Auth tokens rotated", c: "neon-green" },
            { t: "INFO", m: "Cron: weekly stats generated", c: "neon-cyan" },
          ].map((log, i) => (
            <div key={i} className="flex items-start gap-3 px-3 py-1.5 rounded hover:bg-muted/20">
              <span className="text-muted-foreground">{new Date(Date.now() - i * 60000).toLocaleTimeString()}</span>
              <span className={`text-${log.c} font-bold w-12`}>[{log.t}]</span>
              <span className="text-foreground/80">{log.m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default System;
