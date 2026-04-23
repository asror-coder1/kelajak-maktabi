import { useState } from "react";
import { NavLink as RouterNavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard, BookOpen, FileQuestion, Bot, BarChart3, User, Settings, LogOut,
  GraduationCap, Users, ServerCog, Globe2, Menu, X, Bell, Sun, Moon, Languages,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import type { Role } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

interface NavItem {
  to: string;
  labelKey: string;
  icon: typeof LayoutDashboard;
}

const navByRole: Record<Role, NavItem[]> = {
  student: [
    { to: "/dashboard", labelKey: "sidebar.dashboard", icon: LayoutDashboard },
    { to: "/lessons", labelKey: "sidebar.lessons", icon: BookOpen },
    { to: "/tests", labelKey: "sidebar.tests", icon: FileQuestion },
    { to: "/ai-chat", labelKey: "sidebar.aichat", icon: Bot },
    { to: "/statistics", labelKey: "sidebar.stats", icon: BarChart3 },
    { to: "/profile", labelKey: "sidebar.profile", icon: User },
    { to: "/settings", labelKey: "sidebar.settings", icon: Settings },
  ],
  teacher: [
    { to: "/dashboard", labelKey: "sidebar.dashboard", icon: LayoutDashboard },
    { to: "/students", labelKey: "sidebar.students", icon: Users },
    { to: "/lessons", labelKey: "sidebar.lessons", icon: BookOpen },
    { to: "/tests", labelKey: "sidebar.tests", icon: FileQuestion },
    { to: "/ai-chat", labelKey: "sidebar.monitoring", icon: Bot },
    { to: "/statistics", labelKey: "sidebar.stats", icon: BarChart3 },
    { to: "/profile", labelKey: "sidebar.profile", icon: User },
    { to: "/settings", labelKey: "sidebar.settings", icon: Settings },
  ],
  admin: [
    { to: "/dashboard", labelKey: "sidebar.dashboard", icon: LayoutDashboard },
    { to: "/users", labelKey: "sidebar.users", icon: Users },
    { to: "/system", labelKey: "sidebar.system", icon: ServerCog },
    { to: "/lessons", labelKey: "sidebar.lessons", icon: BookOpen },
    { to: "/tests", labelKey: "sidebar.tests", icon: FileQuestion },
    { to: "/statistics", labelKey: "sidebar.stats", icon: BarChart3 },
    { to: "/settings", labelKey: "sidebar.settings", icon: Settings },
  ],
};

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const langs = [
    { code: "uz", label: "UZ", name: "O'zbek" },
    { code: "en", label: "EN", name: "English" },
    { code: "ru", label: "RU", name: "Русский" },
  ];
  const current = langs.find((l) => l.code === i18n.language) || langs[0];
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg neon-border text-xs font-semibold hover:border-neon-cyan/60 transition-colors"
      >
        <Languages className="h-3.5 w-3.5 text-neon-cyan" />
        {current.label}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-36 neon-border rounded-lg p-1 z-50 bg-card">
          {langs.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                i18n.changeLanguage(l.code);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-md text-sm hover:bg-neon-cyan/10 transition-colors ${
                l.code === i18n.language ? "text-neon-cyan font-semibold" : ""
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg neon-border hover:border-neon-cyan/60 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun className="h-4 w-4 text-neon-cyan" /> : <Moon className="h-4 w-4 text-neon-purple" />}
    </button>
  );
};

const RoleBadge = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  if (!user) return null;
  return (
    <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg neon-border text-xs font-semibold">
      <span className="text-neon-magenta">●</span> {t(`roles.${user.role}`)}
    </div>
  );
};

const Notifications = () => {
  const [open, setOpen] = useState(false);
  const items = [
    "🎯 Bugungi maqsad bajarildi!",
    "📚 Yangi VR dars: Marsga sayohat",
    "🤖 AI sizga xabar yubordi",
  ];
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-lg neon-border hover:border-neon-cyan/60 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4 text-neon-cyan" />
        <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-neon-magenta text-[10px] font-bold flex items-center justify-center text-background">
          {items.length}
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-72 neon-border rounded-lg p-2 z-50 bg-card">
          <div className="px-2 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
            Bildirishnomalar
          </div>
          {items.map((it, i) => (
            <div key={i} className="px-3 py-2 rounded-md text-sm hover:bg-neon-cyan/10">
              {it}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return <>{children}</>;

  const items = navByRole[user.role];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-sidebar border-r border-sidebar-border z-40 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-sidebar-border">
          <RouterNavLink to="/dashboard" className="flex items-center gap-2">
            <div className="relative">
              <GraduationCap className="h-6 w-6 text-neon-cyan" />
              <div className="absolute inset-0 blur-md bg-neon-cyan/40 -z-10" />
            </div>
            <div className="font-display font-bold text-sm tracking-wider">
              <span className="text-gradient">FUTURE</span>
              <span className="text-sidebar-foreground/80 ml-1">2030</span>
            </div>
          </RouterNavLink>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-3 py-2 mt-2">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent">
            <div className="h-10 w-10 rounded-lg overflow-hidden bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-display font-bold text-sm text-background shrink-0">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                user.avatar
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate text-sidebar-foreground">{user.name}</div>
              <div className="text-[10px] uppercase tracking-widest text-neon-cyan">
                {t(`roles.${user.role}`)}
              </div>
            </div>
          </div>
        </div>

        <nav className="p-3 space-y-1">
          {items.map((it) => {
            const Icon = it.icon;
            const active = location.pathname === it.to;
            return (
              <RouterNavLink
                key={it.to}
                to={it.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-neon-cyan/20 to-neon-magenta/10 text-neon-cyan border border-neon-cyan/30 glow-cyan"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t(it.labelKey)}
              </RouterNavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-3 left-3 right-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            {t("common.logout")}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 backdrop-blur-xl bg-background/60 border-b border-border flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2">
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden md:block">
              <div className="text-xs text-muted-foreground">{t("common.welcome")},</div>
              <div className="font-display font-semibold text-sm">{user.name.split(" ")[0]} 👋</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RoleBadge />
            <Notifications />
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
