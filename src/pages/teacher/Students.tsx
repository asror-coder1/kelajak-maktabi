import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, Loader2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import type { Role } from "@/contexts/AuthContext";

interface Row {
  id: string;
  full_name: string | null;
  username: string | null;
  email: string | null;
  avatar_url: string | null;
  role: Role;
}

const Students = () => {
  const { t } = useTranslation();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.functions.invoke("list-users");
      setLoading(false);
      if (error) {
        toast({ title: "Xato", description: error.message, variant: "destructive" });
        return;
      }
      const all = ((data as { users: Row[] })?.users ?? []).filter((u) => u.role === "student");
      setRows(all);
    })();
  }, []);

  const filtered = rows.filter(
    (s) =>
      (s.full_name ?? "").toLowerCase().includes(q.toLowerCase()) ||
      (s.username ?? "").toLowerCase().includes(q.toLowerCase()) ||
      (s.email ?? "").toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader
        badge={t("roles.teacher")}
        title={t("sidebar.students")}
        subtitle={`${rows.length} ta o'quvchi`}
      />

      <div className="neon-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("common.search") + "..."}
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
            />
          </div>
          <span className="text-xs text-muted-foreground">{filtered.length} ta natija</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-sm text-muted-foreground">
            Hozircha o'quvchilar yo'q
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="pb-3 font-medium">O'quvchi</th>
                  <th className="pb-3 font-medium">Username</th>
                  <th className="pb-3 font-medium">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg overflow-hidden bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center text-xs font-bold text-background shrink-0">
                          {s.avatar_url ? (
                            <img src={s.avatar_url} alt="" className="h-full w-full object-cover" />
                          ) : (
                            (s.full_name || s.username || "U").slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <span className="font-medium">{s.full_name || "—"}</span>
                      </div>
                    </td>
                    <td className="py-3 font-mono text-xs">@{s.username}</td>
                    <td className="py-3 text-xs text-muted-foreground">{s.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
