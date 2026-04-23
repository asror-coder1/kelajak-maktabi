import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GraduationCap, User, Mail, Lock, ArrowRight, AtSign } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

type Role = "student" | "teacher";

const Register = () => {
  const { t } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast({ title: "Xato", description: "Parol kamida 6 ta belgi", variant: "destructive" });
      return;
    }
    if (!/^[a-z0-9_]{3,32}$/.test(username.trim().toLowerCase())) {
      toast({
        title: "Xato",
        description: "Username 3-32 ta belgi: a-z, 0-9, _",
        variant: "destructive",
      });
      return;
    }
    setBusy(true);
    const { error } = await register(name, username, email, password, role);
    setBusy(false);
    if (error) {
      toast({ title: "Xato", description: error, variant: "destructive" });
      return;
    }
    toast({ title: "Hisob yaratildi ✓", description: "Tizimga kiring" });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-neon-purple/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 rounded-full bg-neon-cyan/20 blur-3xl animate-float" />

      <div className="relative w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <GraduationCap className="h-8 w-8 text-neon-cyan" />
          <span className="font-display font-black text-2xl tracking-wider">
            <span className="text-gradient">FUTURE</span>
            <span className="text-foreground/80 ml-1">2030</span>
          </span>
        </Link>

        <div className="neon-border rounded-2xl p-8 space-y-6 animate-fade-in-up">
          <div>
            <h1 className="font-display font-bold text-2xl mb-1">{t("auth.registerTitle")}</h1>
            <p className="text-sm text-muted-foreground">{t("auth.registerSubtitle")}</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                {t("auth.selectRole")}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["student", "teacher"] as Role[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                      role === r
                        ? "bg-neon-cyan text-primary-foreground glow-cyan"
                        : "neon-border hover:border-neon-cyan/60"
                    }`}
                  >
                    {t(`roles.${r}`)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                {t("common.name")}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  maxLength={60}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                Username
              </label>
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase())}
                  required
                  maxLength={32}
                  placeholder="username"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                {t("common.email")}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  maxLength={120}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                {t("common.password")}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  maxLength={120}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 transition-all glow-cyan disabled:opacity-60"
            >
              {busy ? "..." : t("common.register")} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t("auth.haveAccount")}{" "}
            <Link to="/login" className="text-neon-cyan hover:text-neon-magenta font-semibold transition-colors">
              {t("common.login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
