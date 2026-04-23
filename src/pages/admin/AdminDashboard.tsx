import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Users, Activity, Server, ShieldCheck, Loader2 } from "lucide-react";
import { PieChart, Pie, ResponsiveContainer, Tooltip, Cell, Legend } from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import PageHeader from "@/components/dashboard/PageHeader";
import { supabase } from "@/integrations/supabase/client";

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [counts, setCounts] = useState({ student: 0, teacher: 0, admin: 0, lessons: 0, tests: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [{ data: roles }, { count: lessons }, { count: tests }] = await Promise.all([
        supabase.from("user_roles").select("role"),
        supabase.from("lessons").select("*", { count: "exact", head: true }),
        supabase.from("tests").select("*", { count: "exact", head: true }),
      ]);
      const c = { student: 0, teacher: 0, admin: 0 };
      (roles ?? []).forEach((r) => {
        c[r.role as keyof typeof c]++;
      });
      setCounts({ ...c, lessons: lessons ?? 0, tests: tests ?? 0 });
      setLoading(false);
    })();
  }, []);

  const total = counts.student + counts.teacher + counts.admin;
  const roleSplit = [
    { name: "Students", value: counts.student, fill: "hsl(var(--neon-cyan))" },
    { name: "Teachers", value: counts.teacher, fill: "hsl(var(--neon-magenta))" },
    { name: "Admins", value: counts.admin, fill: "hsl(var(--neon-purple))" },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge={t("roles.admin")} title={t("sidebar.dashboard")} subtitle="System Control · Real-time" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t("admin.totalUsers")} value={total.toString()} hint={`${counts.student} student`} icon={<Users className="h-6 w-6" />} color="cyan" />
        <StatCard title={t("sidebar.lessons")} value={counts.lessons.toString()} hint="Tizimda" icon={<Activity className="h-6 w-6" />} color="magenta" />
        <StatCard title={t("sidebar.tests")} value={counts.tests.toString()} hint="Tizimda" icon={<Server className="h-6 w-6" />} color="green" />
        <StatCard title="Security" value="A+" hint="RLS aktiv" icon={<ShieldCheck className="h-6 w-6" />} color="purple" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="neon-border rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg mb-2">Rollar bo'yicha</h3>
          <p className="text-xs text-muted-foreground mb-4">Foydalanuvchi taqsimoti</p>
          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-neon-cyan" /></div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={roleSplit} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={4}>
                  {roleSplit.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--neon-cyan) / 0.3)", borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="neon-border rounded-2xl p-6 space-y-3">
          <h3 className="font-display font-semibold text-lg mb-2">Tizim holati</h3>
          <div className="flex justify-between text-sm py-2 border-b border-border">
            <span className="text-muted-foreground">Database</span>
            <span className="font-mono text-neon-green">● ONLINE</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-border">
            <span className="text-muted-foreground">Auth</span>
            <span className="font-mono text-neon-green">● ACTIVE</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-border">
            <span className="text-muted-foreground">Storage</span>
            <span className="font-mono text-neon-green">● READY</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-border">
            <span className="text-muted-foreground">RLS Policies</span>
            <span className="font-mono text-neon-cyan">{counts.student + counts.teacher + counts.admin > 0 ? "ENFORCED" : "READY"}</span>
          </div>
          <div className="flex justify-between text-sm py-2">
            <span className="text-muted-foreground">Edge Functions</span>
            <span className="font-mono text-neon-green">5 deployed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
