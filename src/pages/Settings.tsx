import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Sun, Moon, Bell, Languages, ServerCog } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";

const Settings = () => {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(() => localStorage.getItem("future2030_notif") !== "off");

  const toggleNotif = () => {
    const next = !notifications;
    setNotifications(next);
    localStorage.setItem("future2030_notif", next ? "on" : "off");
  };

  const langs = [
    { code: "uz", label: "🇺🇿 O'zbek" },
    { code: "en", label: "🇬🇧 English" },
    { code: "ru", label: "🇷🇺 Русский" },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge={t("settings.preferences")} title={t("sidebar.settings")} subtitle="Tizim sozlamalari" />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="neon-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <Languages className="h-5 w-5 text-neon-cyan" />
            <h3 className="font-display font-semibold text-lg">{t("settings.language")}</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => i18n.changeLanguage(l.code)}
                className={`py-3 rounded-lg text-sm font-semibold transition-all ${
                  i18n.language === l.code
                    ? "bg-neon-cyan text-primary-foreground glow-cyan"
                    : "neon-border hover:border-neon-cyan/60"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="neon-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            {theme === "dark" ? <Moon className="h-5 w-5 text-neon-purple" /> : <Sun className="h-5 w-5 text-neon-cyan" />}
            <h3 className="font-display font-semibold text-lg">{t("settings.theme")}</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setTheme("light")}
              className={`py-4 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                theme === "light" ? "bg-neon-cyan text-primary-foreground glow-cyan" : "neon-border hover:border-neon-cyan/60"
              }`}
            >
              <Sun className="h-4 w-4" /> {t("settings.light")}
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`py-4 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                theme === "dark" ? "bg-neon-purple text-secondary-foreground glow-purple" : "neon-border hover:border-neon-purple/60"
              }`}
            >
              <Moon className="h-4 w-4" /> {t("settings.dark")}
            </button>
          </div>
        </div>

        <div className="neon-border rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-neon-magenta" />
              <div>
                <h3 className="font-display font-semibold text-lg">{t("settings.notifications")}</h3>
                <p className="text-xs text-muted-foreground">Eslatmalar va xabarlar</p>
              </div>
            </div>
            <button
              onClick={toggleNotif}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                notifications ? "bg-neon-cyan glow-cyan" : "bg-muted/50"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-background transition-transform ${
                  notifications ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {user?.role === "admin" && (
          <div className="neon-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <ServerCog className="h-5 w-5 text-neon-green" />
              <h3 className="font-display font-semibold text-lg">{t("settings.system")}</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("admin.defaultLang")}</span><span className="font-mono text-neon-cyan">UZ</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("admin.defaultTheme")}</span><span className="font-mono text-neon-cyan">DARK</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">DB version</span><span className="font-mono text-neon-cyan">v3.2.1</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="font-mono text-neon-green">● HEALTHY</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
