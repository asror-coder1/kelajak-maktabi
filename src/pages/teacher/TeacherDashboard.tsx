import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Users, Trophy, FileQuestion, BookOpen, Plus } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import PageHeader from "@/components/dashboard/PageHeader";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const TeacherDashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState({ students: 0, tests: 0, lessons: 0, avg: 0 });

  useEffect(() => {
    (async () => {
      const [{ data: roles }, { count: tests }, { count: lessons }, { data: attempts }] = await Promise.all([
        supabase.from("user_roles").select("role").eq("role", "student"),
        supabase.from("tests").select("*", { count: "exact", head: true }),
        supabase.from("lessons").select("*", { count: "exact", head: true }),
        supabase.from("test_attempts").select("score, total"),
      ]);
      const totalPct = (attempts ?? []).reduce(
        (acc, a) => acc + (a.total > 0 ? (Number(a.score) / a.total) * 100 : 0),
        0
      );
      const avg = attempts && attempts.length ? Math.round(totalPct / attempts.length) : 0;
      setStats({ students: roles?.length ?? 0, tests: tests ?? 0, lessons: lessons ?? 0, avg });
    })();
  }, []);

  const classData = [
    { c: "Hafta 1", v: Math.max(60, stats.avg - 10) },
    { c: "Hafta 2", v: Math.max(70, stats.avg - 5) },
    { c: "Hafta 3", v: stats.avg || 80 },
    { c: "Hafta 4", v: Math.min(100, (stats.avg || 80) + 5) },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge={t("roles.teacher")} title={t("sidebar.dashboard")} subtitle="Sinflar va o'quvchilar holati" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t("teacher.totalStudents")} value={stats.students.toString()} hint="Tizimda" icon={<Users className="h-6 w-6" />} color="cyan" />
        <StatCard title={t("teacher.avgScore")} value={`${stats.avg}%`} hint="Test natijalari" icon={<Trophy className="h-6 w-6" />} color="magenta" />
        <StatCard title={t("teacher.activeTests")} value={stats.tests.toString()} hint="Yaratilgan" icon={<FileQuestion className="h-6 w-6" />} color="purple" />
        <StatCard title={t("sidebar.lessons")} value={stats.lessons.toString()} hint="Yaratilgan" icon={<BookOpen className="h-6 w-6" />} color="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 neon-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-semibold text-lg">Haftalik o'rtacha</h3>
              <p className="text-xs text-muted-foreground">Foiz hisobida</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={classData}>
              <defs>
                <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--neon-cyan))" />
                  <stop offset="100%" stopColor="hsl(var(--neon-magenta))" stopOpacity={0.3} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="c" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--neon-cyan) / 0.3)", borderRadius: 8 }} />
              <Bar dataKey="v" fill="url(#bg1)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          <Link to="/lessons" className="block neon-border rounded-2xl p-5 hover:border-neon-cyan/60 transition-all">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-neon-cyan/15 flex items-center justify-center">
                <Plus className="h-5 w-5 text-neon-cyan" />
              </div>
              <div className="font-display font-bold">{t("teacher.newLesson")}</div>
            </div>
            <p className="text-xs text-muted-foreground">Jadvalga yangi dars qo'shing</p>
          </Link>
          <Link to="/tests" className="block neon-border rounded-2xl p-5 hover:border-neon-magenta/60 transition-all">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-neon-magenta/15 flex items-center justify-center">
                <Plus className="h-5 w-5 text-neon-magenta" />
              </div>
              <div className="font-display font-bold">{t("teacher.createTest")}</div>
            </div>
            <p className="text-xs text-muted-foreground">Test va savollar yarating</p>
          </Link>
          <Link to="/students" className="block neon-border rounded-2xl p-5 hover:border-neon-purple/60 transition-all">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-neon-purple/15 flex items-center justify-center">
                <Users className="h-5 w-5 text-neon-purple" />
              </div>
              <div className="font-display font-bold">{t("teacher.studentList")}</div>
            </div>
            <p className="text-xs text-muted-foreground">{stats.students} o'quvchi</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
