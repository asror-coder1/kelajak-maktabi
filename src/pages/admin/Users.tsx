import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, Plus, Trash2, X, Loader2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import type { Role } from "@/contexts/AuthContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Row {
  id: string;
  username: string | null;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  role: Role;
  created_at: string;
}

const roleColor: Record<Role, string> = {
  admin: "neon-magenta",
  teacher: "neon-cyan",
  student: "neon-purple",
};

const Users = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [busy, setBusy] = useState(false);

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("student");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.functions.invoke("list-users");
    setLoading(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setRows((data as { users: Row[] })?.users ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = rows.filter((r) => {
    const s = q.toLowerCase();
    return (
      (r.full_name ?? "").toLowerCase().includes(s) ||
      (r.username ?? "").toLowerCase().includes(s) ||
      (r.email ?? "").toLowerCase().includes(s) ||
      r.role.includes(s)
    );
  });

  const remove = async (id: string) => {
    if (id === user?.id) {
      toast({ title: "O'zingizni o'chira olmaysiz", variant: "destructive" });
      return;
    }
    const { error } = await supabase.functions.invoke("admin-delete-user", { body: { user_id: id } });
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "O'chirildi ✓" });
    setRows((r) => r.filter((x) => x.id !== id));
  };

  const add = async () => {
    if (!fullName.trim() || !username.trim() || !email.trim() || password.length < 6) {
      toast({ title: "Xato", description: "Barcha maydonlarni to'ldiring (parol ≥ 6)", variant: "destructive" });
      return;
    }
    if (!/^[a-z0-9_]{3,32}$/.test(username.trim().toLowerCase())) {
      toast({ title: "Xato", description: "Username 3-32: a-z, 0-9, _", variant: "destructive" });
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.functions.invoke("admin-create-user", {
      body: {
        full_name: fullName.trim(),
        username: username.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        password,
        role,
      },
    });
    setBusy(false);
    if (error || (data as { error?: string })?.error) {
      const msg = (data as { error?: string })?.error ?? error?.message ?? "Xato";
      toast({ title: "Xato", description: msg, variant: "destructive" });
      return;
    }
    setFullName("");
    setUsername("");
    setEmail("");
    setPassword("");
    setRole("student");
    setShowAdd(false);
    toast({ title: "Foydalanuvchi qo'shildi ✓" });
    load();
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <PageHeader
          badge={t("roles.admin")}
          title={t("sidebar.users")}
          subtitle={`${rows.length} ta foydalanuvchi`}
        />
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 glow-cyan"
        >
          <Plus className="h-4 w-4" /> {t("admin.addUser")}
        </button>
      </div>

      <div className="neon-border rounded-2xl p-6">
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("common.search") + "..."}
            className="w-full pl-10 pr-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="pb-3 font-medium">Foydalanuvchi</th>
                  <th className="pb-3 font-medium">Username</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Rol</th>
                  <th className="pb-3 font-medium text-right">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg overflow-hidden bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center text-xs font-bold text-background shrink-0">
                          {r.avatar_url ? (
                            <img src={r.avatar_url} alt="" className="h-full w-full object-cover" />
                          ) : (
                            (r.full_name || r.username || "U").slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <span className="font-medium">{r.full_name || "—"}</span>
                      </div>
                    </td>
                    <td className="py-3 text-muted-foreground text-xs font-mono">@{r.username}</td>
                    <td className="py-3 text-muted-foreground text-xs font-mono">{r.email}</td>
                    <td className="py-3">
                      <span
                        className={`text-[10px] uppercase tracking-widest font-bold text-${roleColor[r.role]} border border-${roleColor[r.role]}/30 px-2 py-0.5 rounded-full`}
                      >
                        {t(`roles.${r.role}`)}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => remove(r.id)}
                        disabled={r.id === user?.id}
                        className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAdd(false)}
        >
          <div className="neon-border rounded-2xl p-6 max-w-md w-full bg-card" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg">{t("admin.addUser")}</h3>
              <button onClick={() => setShowAdd(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {(["student", "teacher", "admin"] as Role[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                      role === r ? "bg-neon-cyan text-primary-foreground glow-cyan" : "neon-border"
                    }`}
                  >
                    {t(`roles.${r}`)}
                  </button>
                ))}
              </div>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="To'liq ism"
                maxLength={60}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                placeholder="username"
                maxLength={32}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.uz"
                maxLength={120}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Parol (≥6)"
                maxLength={120}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <button
                onClick={add}
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-neon-cyan text-primary-foreground font-semibold glow-cyan disabled:opacity-60"
              >
                {busy ? "..." : t("common.create")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
