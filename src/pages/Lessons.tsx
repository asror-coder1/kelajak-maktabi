import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BookOpen, Plus, Clock, X, Trash2, Loader2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Lesson {
  id: string;
  title: string;
  description: string | null;
  subject: string | null;
  duration_min: number | null;
  created_by: string;
  created_at: string;
}

const Lessons = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);
  const [busy, setBusy] = useState(false);

  const canManage = user?.role === "teacher" || user?.role === "admin";

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setLessons(data ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const addLesson = async () => {
    if (!title.trim() || !user) return;
    setBusy(true);
    const { error } = await supabase.from("lessons").insert({
      title: title.trim().slice(0, 120),
      subject: subject.trim().slice(0, 60) || null,
      description: description.trim().slice(0, 500) || null,
      duration_min: duration,
      created_by: user.id,
    });
    setBusy(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setTitle("");
    setSubject("");
    setDescription("");
    setDuration(30);
    setShowAdd(false);
    toast({ title: "Dars qo'shildi ✓" });
    load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("lessons").delete().eq("id", id);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "O'chirildi" });
    setLessons((l) => l.filter((x) => x.id !== id));
  };

  const colors = ["cyan", "magenta", "purple", "green"];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <PageHeader
          badge="Lessons"
          title={t("sidebar.lessons")}
          subtitle={`${lessons.length} ta dars`}
        />
        {canManage && (
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 transition-all glow-cyan"
          >
            <Plus className="h-4 w-4" /> {t("teacher.newLesson")}
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
        </div>
      ) : lessons.length === 0 ? (
        <div className="neon-border rounded-2xl p-12 text-center text-muted-foreground">
          <BookOpen className="h-10 w-10 mx-auto mb-3 text-neon-cyan/60" />
          <p className="text-sm">Hozircha dars yo'q. {canManage && "Birinchi darsni qo'shing!"}</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons.map((l, i) => {
            const color = colors[i % colors.length];
            const isMine = l.created_by === user?.id;
            return (
              <article
                key={l.id}
                className="group relative neon-border rounded-2xl p-6 overflow-hidden hover:translate-y-[-4px] transition-transform"
              >
                <div className={`absolute -top-20 -right-20 h-44 w-44 rounded-full bg-neon-${color}/20 blur-3xl`} />
                <div className="relative space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`h-12 w-12 rounded-xl bg-background/60 border border-neon-${color}/40 flex items-center justify-center glow-${color}`}
                    >
                      <BookOpen className={`h-6 w-6 text-neon-${color}`} />
                    </div>
                    {l.subject && (
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1">
                        {l.subject}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl mb-1 group-hover:text-neon-cyan transition-colors">
                      {l.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                      {l.description || "—"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" /> {l.duration_min} {t("common.minutes")}
                    </div>
                    {(isMine || user?.role === "admin") && (
                      <button
                        onClick={() => remove(l.id)}
                        className="text-destructive/80 hover:text-destructive p-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAdd(false)}
        >
          <div className="neon-border rounded-2xl p-6 max-w-md w-full bg-card" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg">{t("teacher.newLesson")}</h3>
              <button onClick={() => setShowAdd(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
                placeholder="Sarlavha"
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                maxLength={60}
                placeholder="Fan (Matematika, Fizika...)"
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Tavsif"
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm resize-none"
              />
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1 block">
                  Davomiyligi: {duration} daqiqa
                </label>
                <input
                  type="range"
                  min={5}
                  max={120}
                  step={5}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <button
                onClick={addLesson}
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 glow-cyan disabled:opacity-60"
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

export default Lessons;
