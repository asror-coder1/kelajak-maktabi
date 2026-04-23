import { useTranslation } from "react-i18next";
import { Activity, TrendingUp, Award, BookOpen } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import PageHeader from "@/components/dashboard/PageHeader";

const monthly = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Yan", "Fev", "Mar", "Apr", "May", "Iyu", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"][i],
  v: 50 + Math.round(Math.sin(i / 1.5) * 20 + Math.random() * 15 + i * 3),
}));

const skills = [
  { s: "Matematika", v: 92 },
  { s: "Fizika", v: 78 },
  { s: "Ingliz tili", v: 95 },
  { s: "Tarix", v: 64 },
  { s: "Biologiya", v: 81 },
  { s: "Kimyo", v: 73 },
];

const Statistics = () => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge="Analytics" title={t("sidebar.stats")} subtitle="Bilim taraqqiyoti — real vaqt" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="O'sish" value="↑ 24%" hint="Bu oy" icon={<TrendingUp className="h-6 w-6" />} color="cyan" />
        <StatCard title="O'rtacha" value="86%" hint="Barcha fanlar" icon={<Award className="h-6 w-6" />} color="magenta" />
        <StatCard title="Faollik" value="142h" hint="Bu yil" icon={<Activity className="h-6 w-6" />} color="purple" />
        <StatCard title="Darslar" value="186" hint={t("student.completed")} icon={<BookOpen className="h-6 w-6" />} color="green" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="neon-border rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg mb-1">Yillik taraqqiyot</h3>
          <p className="text-xs text-muted-foreground mb-4">Oylar bo'yicha o'sish</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthly}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--neon-cyan) / 0.3)", borderRadius: 8 }} />
              <Line type="monotone" dataKey="v" stroke="hsl(var(--neon-magenta))" strokeWidth={2.5} dot={{ r: 3, fill: "hsl(var(--neon-magenta))" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="neon-border rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg mb-1">Ko'nikmalar radari</h3>
          <p className="text-xs text-muted-foreground mb-4">Fanlar bo'yicha</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={skills}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="s" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" fontSize={10} />
              <Radar dataKey="v" stroke="hsl(var(--neon-cyan))" fill="hsl(var(--neon-cyan))" fillOpacity={0.3} strokeWidth={2} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--neon-cyan) / 0.3)", borderRadius: 8 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
