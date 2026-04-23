import { useState, useRef, ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { User as UserIcon, Lock, Save, Camera, Loader2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const Profile = () => {
  const { t } = useTranslation();
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const onPickFile = () => fileInput.current?.click();

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast({ title: "Xato", description: "JPG/PNG/WEBP yuklang", variant: "destructive" });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast({ title: "Xato", description: "Maks 2 MB", variant: "destructive" });
      return;
    }
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${user.id}/avatar-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from("avatars").upload(path, file, {
      cacheControl: "3600",
      upsert: true,
    });
    if (upErr) {
      setUploading(false);
      toast({ title: "Yuklash xatosi", description: upErr.message, variant: "destructive" });
      return;
    }
    const { data: pub } = supabase.storage.from("avatars").getPublicUrl(path);
    const { error: updErr } = await supabase
      .from("profiles")
      .update({ avatar_url: pub.publicUrl })
      .eq("id", user.id);
    setUploading(false);
    if (updErr) {
      toast({ title: "Xato", description: updErr.message, variant: "destructive" });
      return;
    }
    await refreshUser();
    toast({ title: "Avatar yangilandi ✓" });
  };

  const saveProfile = async () => {
    if (!name.trim()) {
      toast({ title: "Xato", description: "Ism bo'sh bo'lmasligi kerak", variant: "destructive" });
      return;
    }
    if (name.length > 60) {
      toast({ title: "Xato", description: "Juda uzun", variant: "destructive" });
      return;
    }
    setSavingProfile(true);
    const { error } = await supabase.from("profiles").update({ full_name: name }).eq("id", user.id);
    setSavingProfile(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    await refreshUser();
    toast({ title: "Saqlandi ✓" });
  };

  const changePassword = async () => {
    if (password.length < 6) {
      toast({ title: "Xato", description: "Parol kamida 6 ta belgi", variant: "destructive" });
      return;
    }
    setSavingPwd(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSavingPwd(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setPassword("");
    toast({ title: "Parol yangilandi ✓" });
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader badge={t("roles." + user.role)} title={t("sidebar.profile")} subtitle="Shaxsiy ma'lumotlar" />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="neon-border rounded-2xl p-6 text-center">
          <div className="relative inline-block mb-4">
            <div className="h-32 w-32 rounded-2xl overflow-hidden bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-display font-black text-4xl text-background glow-cyan">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                user.avatar
              )}
            </div>
            <button
              onClick={onPickFile}
              disabled={uploading}
              className="absolute bottom-2 right-2 h-9 w-9 rounded-full bg-neon-cyan text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform glow-cyan disabled:opacity-60"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            </button>
            <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={onFile} />
          </div>
          <div className="font-display font-bold text-xl">{user.name}</div>
          <div className="text-xs text-neon-cyan uppercase tracking-widest mt-1">@{user.username}</div>
          <div className="text-sm text-muted-foreground mt-2">{user.email}</div>
          <div className="text-[10px] uppercase tracking-widest text-neon-magenta mt-1">
            {t(`roles.${user.role}`)}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="neon-border rounded-2xl p-6 space-y-5">
            <h3 className="font-display font-semibold text-lg">Ma'lumotlarni tahrirlash</h3>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">
                {t("common.name")}
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>

            <button
              onClick={saveProfile}
              disabled={savingProfile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 glow-cyan disabled:opacity-60"
            >
              {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{" "}
              {t("common.save")}
            </button>
          </div>

          <div className="neon-border rounded-2xl p-6 space-y-5">
            <h3 className="font-display font-semibold text-lg">Parolni o'zgartirish</h3>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">
                Yangi {t("common.password")}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Kamida 6 ta belgi"
                  maxLength={120}
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
              </div>
            </div>
            <button
              onClick={changePassword}
              disabled={savingPwd || !password}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neon-magenta text-secondary-foreground font-semibold hover:bg-neon-magenta/90 glow-magenta disabled:opacity-60"
            >
              {savingPwd ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Yangilash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
