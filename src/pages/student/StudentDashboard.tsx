import { useTranslation } from "react-i18next";
import { BookOpen, Brain, Trophy, Flame, Clock, ArrowRight } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import PageHeader from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";

const weekData = [
  { d: "Du", v: 80 },
  { d: "Se", v: 95 },
  { d: "Cho", v: 60 },
  { d: "Pa", v: 100 },
  { d: "Ju", v: 88 },
  { d: "Sha", v: 45 },
  { d: "Ya", v: 70 },
];

const todayLessons = [
  { time: "09:00", title: "Matematika · Algebra", color: "neon-cyan" },
  { time: "11:00", title: "Ingliz tili · Grammar", color: "neon-magenta" },
  { time: "14:00", title: "Fizika · Mexanika", color: "neon-purple" },
  { time: "16:00", title: "VR · Marsga sayohat", color: "neon-green" },
];

const StudentDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader
        badge={`${t("roles.student")} · ${t("common.welcome")}, ${user?.name.split(" ")[0]}`}
        title={t("sidebar.dashboard")}
        subtitle={`${t("common.today")} — ${new Date().toLocaleDateString()}`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t("student.completed")} value="24" hint="+3 bu hafta" icon={<Trophy className="h-6 w-6" />} color="cyan" />
        <StatCard title={t("student.streak")} value="12" hint="🔥 ketma-ket" icon={<Flame className="h-6 w-6" />} color="magenta" />
        <StatCard title={t("student.studyTime")} value="2h 15m" hint={t("common.today")} icon={<Clock className="h-6 w-6" />} color="purple" />
        <StatCard title={t("student.yourScore")} value="92%" hint="A+ daraja" icon={<Brain className="h-6 w-6" />} color="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly chart */}
        <div className="lg:col-span-2 neon-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-semibold text-lg">{t("student.weeklyActivity")}</h3>
              <p className="text-xs text-muted-foreground">Daqiqalar / kun</p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-neon-cyan/15 text-neon-cyan">↑ 24%</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={weekData}>
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(var(--neon-cyan))" />
                  <stop offset="100%" stopColor="hsl(var(--neon-magenta))" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--neon-cyan) / 0.3)",
                  borderRadius: 8,
                }}
              />
              <Line type="monotone" dataKey="v" stroke="url(#lg)" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--neon-cyan))" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Today lessons */}
        <div className="neon-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-lg">{t("student.todayLessons")}</h3>
            <BookOpen className="h-4 w-4 text-neon-cyan" />
          </div>
          <div className="space-y-3">
            {todayLessons.map((l, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className={`h-9 w-9 rounded-lg bg-${l.color}/15 flex items-center justify-center text-xs font-mono font-bold text-${l.color}`}>
                  {l.time.split(":")[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.title}</div>
                  <div className="text-xs text-muted-foreground">{l.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress + CTAs */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="neon-border rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg mb-4">{t("student.progress")}</h3>
          {[
            { s: "Matematika", v: 92, c: "neon-cyan" },
            { s: "Fizika", v: 78, c: "neon-magenta" },
            { s: "Ingliz tili", v: 95, c: "neon-purple" },
            { s: "Tarix", v: 64, c: "neon-green" },
          ].map((p) => (
            <div key={p.s} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span>{p.s}</span>
                <span className={`font-mono text-${p.c}`}>{p.v}%</span>
              </div>
              <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${p.v}%`,
                    background: `linear-gradient(90deg, hsl(var(--${p.c})), hsl(var(--${p.c}) / 0.5))`,
                    boxShadow: `0 0 8px hsl(var(--${p.c}) / 0.5)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/ai-chat" className="neon-border rounded-2xl p-6 group hover:border-neon-cyan/60 transition-all">
            <Brain className="h-8 w-8 text-neon-cyan mb-3" />
            <div className="font-display font-bold text-lg mb-1">AI Chat</div>
            <div className="text-xs text-muted-foreground mb-4">Savol bering — javob oling</div>
            <div className="flex items-center gap-1 text-xs text-neon-cyan font-semibold">
              Boshlash <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
          <Link to="/tests" className="neon-border rounded-2xl p-6 group hover:border-neon-magenta/60 transition-all">
            <Trophy className="h-8 w-8 text-neon-magenta mb-3" />
            <div className="font-display font-bold text-lg mb-1">Test</div>
            <div className="text-xs text-muted-foreground mb-4">Bilimingizni sinab ko'ring</div>
            <div className="flex items-center gap-1 text-xs text-neon-magenta font-semibold">
              {t("student.startTest")} <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
          <Link to="/lessons" className="neon-border rounded-2xl p-6 group hover:border-neon-purple/60 transition-all">
            <BookOpen className="h-8 w-8 text-neon-purple mb-3" />
            <div className="font-display font-bold text-lg mb-1">VR Darslar</div>
            <div className="text-xs text-muted-foreground mb-4">Virtual sayohat</div>
            <div className="flex items-center gap-1 text-xs text-neon-purple font-semibold">
              Kirish <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
          <Link to="/statistics" className="neon-border rounded-2xl p-6 group hover:border-neon-green/60 transition-all">
            <Clock className="h-8 w-8 text-neon-green mb-3" />
            <div className="font-display font-bold text-lg mb-1">Statistika</div>
            <div className="text-xs text-muted-foreground mb-4">Natijalaringiz</div>
            <div className="flex items-center gap-1 text-xs text-neon-green font-semibold">
              Ko'rish <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
