import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GraduationCap, User as UserIcon, Lock, ArrowRight, Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

const Login = () => {
  const { t } = useTranslation();
  const { loginWithUsername, loginWithEmail } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) return;
    setBusy(true);
    const isEmail = identifier.includes("@");
    const { error } = isEmail
      ? await loginWithEmail(identifier, password)
      : await loginWithUsername(identifier, password);
    setBusy(false);
    if (error) {
      toast({ title: "Xato", description: error, variant: "destructive" });
      return;
    }
    toast({ title: "Xush kelibsiz!" });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-neon-cyan/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-neon-magenta/20 blur-3xl animate-float" />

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
            <h1 className="font-display font-bold text-2xl mb-1">{t("auth.loginTitle")}</h1>
            <p className="text-sm text-muted-foreground">{t("auth.loginSubtitle")}</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
                Username yoki Email
              </label>
              <div className="relative">
                {identifier.includes("@") ? (
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                ) : (
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                )}
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  maxLength={120}
                  placeholder="username yoki email@example.uz"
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
                  maxLength={120}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 transition-all glow-cyan disabled:opacity-60"
            >
              {busy ? "..." : t("common.login")} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t("auth.noAccount")}{" "}
            <Link to="/register" className="text-neon-cyan hover:text-neon-magenta font-semibold transition-colors">
              {t("common.register")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
