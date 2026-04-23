import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, XCircle, RotateCcw, Plus, Trophy, X, Loader2, FileQuestion, Trash2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Question {
  q: string;
  options: string[];
  correct: number;
}

interface Test {
  id: string;
  title: string;
  description: string | null;
  questions: Question[];
  created_by: string;
}

const Tests = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const isTeacher = user?.role === "teacher" || user?.role === "admin";

  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Test | null>(null);

  // taking
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [done, setDone] = useState(false);

  // create test
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newQ, setNewQ] = useState("");
  const [newOpts, setNewOpts] = useState(["", "", "", ""]);
  const [newCorrect, setNewCorrect] = useState(0);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("tests")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    const mapped: Test[] = (data ?? []).map((d) => ({
      ...d,
      questions: (d.questions as unknown as Question[]) ?? [],
    }));
    setTests(mapped);
  };

  useEffect(() => {
    load();
  }, []);

  const startTest = (test: Test) => {
    if (!test.questions.length) {
      toast({ title: "Bu testda savollar yo'q" });
      return;
    }
    setActive(test);
    setStep(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setDone(false);
  };

  const submitAttempt = async (test: Test, finalScore: number) => {
    if (!user) return;
    await supabase.from("test_attempts").insert({
      test_id: test.id,
      user_id: user.id,
      score: finalScore,
      total: test.questions.length,
    });
  };

  const handleAnswer = (i: number) => {
    if (!active || selected !== null) return;
    setSelected(i);
    setShowResult(true);
    const newScore = i === active.questions[step].correct ? score + 1 : score;
    if (i === active.questions[step].correct) setScore(newScore);
    setTimeout(() => {
      if (step + 1 < active.questions.length) {
        setStep(step + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        setDone(true);
        submitAttempt(active, newScore);
      }
    }, 1100);
  };

  const reset = () => {
    setActive(null);
    setStep(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setDone(false);
  };

  const addQuestion = () => {
    if (!newQ.trim() || newOpts.some((o) => !o.trim())) return;
    setQuestions((q) => [...q, { q: newQ.trim(), options: [...newOpts], correct: newCorrect }]);
    setNewQ("");
    setNewOpts(["", "", "", ""]);
    setNewCorrect(0);
  };

  const saveTest = async () => {
    if (!title.trim() || questions.length === 0 || !user) {
      toast({ title: "Xato", description: "Sarlavha va kamida 1 ta savol kerak", variant: "destructive" });
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("tests").insert({
      title: title.trim().slice(0, 120),
      questions: questions as unknown as never,
      created_by: user.id,
    });
    setBusy(false);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setTitle("");
    setQuestions([]);
    setShowCreate(false);
    toast({ title: "Test yaratildi ✓" });
    load();
  };

  const deleteTest = async (id: string) => {
    const { error } = await supabase.from("tests").delete().eq("id", id);
    if (error) {
      toast({ title: "Xato", description: error.message, variant: "destructive" });
      return;
    }
    setTests((t) => t.filter((x) => x.id !== id));
  };

  const percent = active ? Math.round((score / active.questions.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <PageHeader
          badge={isTeacher ? "Test Management" : "Assessment"}
          title={t("sidebar.tests")}
          subtitle={`${tests.length} ta test`}
        />
        {isTeacher && (
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-magenta text-secondary-foreground font-semibold hover:bg-neon-magenta/90 transition-all glow-magenta"
          >
            <Plus className="h-4 w-4" /> {t("teacher.createTest")}
          </button>
        )}
      </div>

      {active ? (
        <div className="neon-border rounded-2xl p-8 min-h-[440px] flex flex-col">
          {!done ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {active.title} · {step + 1}/{active.questions.length}
                </span>
                <button onClick={reset} className="text-xs text-muted-foreground hover:text-foreground">
                  ← Orqaga
                </button>
              </div>
              <div className="h-1.5 w-full bg-muted/30 rounded-full mb-8 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta transition-all duration-500"
                  style={{ width: `${((step + (showResult ? 1 : 0)) / active.questions.length) * 100}%` }}
                />
              </div>
              <h3 className="font-display font-semibold text-xl md:text-2xl mb-6 leading-snug">
                {active.questions[step].q}
              </h3>
              <div className="space-y-3 flex-1">
                {active.questions[step].options.map((opt, i) => {
                  const isCorrect = i === active.questions[step].correct;
                  const isSelected = selected === i;
                  let cls = "border-border hover:border-neon-cyan/60 hover:bg-neon-cyan/5";
                  if (showResult) {
                    if (isCorrect) cls = "border-neon-green/60 bg-neon-green/10 text-neon-green";
                    else if (isSelected) cls = "border-destructive/60 bg-destructive/10 text-destructive";
                    else cls = "border-muted/20 opacity-50";
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={selected !== null}
                      className={`w-full text-left px-4 py-3 rounded-lg border ${cls} transition-all flex items-center justify-between text-sm`}
                    >
                      <span>{opt}</span>
                      {showResult && isCorrect && <CheckCircle2 className="h-4 w-4" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative h-32 w-32">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" opacity="0.3" />
                  <circle
                    cx="50" cy="50" r="42" fill="none" stroke="url(#g1)" strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={`${(percent / 100) * 264} 264`}
                  />
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--neon-cyan))" />
                      <stop offset="100%" stopColor="hsl(var(--neon-magenta))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display font-bold text-3xl text-gradient">
                  {percent}%
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl">Natija saqlandi! 🎉</h3>
              <p className="text-muted-foreground text-sm">
                {score} / {active.questions.length} to'g'ri javob
              </p>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg neon-border hover:border-neon-cyan/60 text-sm font-semibold"
              >
                <RotateCcw className="h-4 w-4" /> Boshqa testga
              </button>
            </div>
          )}
        </div>
      ) : loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
        </div>
      ) : tests.length === 0 ? (
        <div className="neon-border rounded-2xl p-12 text-center text-muted-foreground">
          <FileQuestion className="h-10 w-10 mx-auto mb-3 text-neon-cyan/60" />
          <p className="text-sm">Hozircha test yo'q. {isTeacher && "Birinchi testni yarating!"}</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tests.map((test) => (
            <div key={test.id} className="neon-border rounded-2xl p-6 space-y-4 hover:border-neon-magenta/60 transition-colors">
              <div className="flex items-center justify-between">
                <Trophy className="h-8 w-8 text-neon-magenta" />
                <span className="text-xs text-muted-foreground">{test.questions.length} savol</span>
              </div>
              <h3 className="font-display font-bold text-lg">{test.title}</h3>
              {test.description && <p className="text-xs text-muted-foreground line-clamp-2">{test.description}</p>}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => startTest(test)}
                  className="flex-1 py-2 rounded-lg bg-neon-cyan text-primary-foreground text-sm font-semibold hover:bg-neon-cyan/90 glow-cyan"
                >
                  {t("student.startTest")}
                </button>
                {(test.created_by === user?.id || user?.role === "admin") && (
                  <button
                    onClick={() => deleteTest(test.id)}
                    className="p-2 rounded-lg text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="neon-border rounded-2xl p-6 max-w-2xl w-full bg-card max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg">{t("teacher.createTest")}</h3>
              <button onClick={() => setShowCreate(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
                placeholder="Test sarlavhasi"
                className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />

              {questions.length > 0 && (
                <div className="space-y-2 border border-border rounded-lg p-3 bg-muted/10">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Qo'shilgan savollar ({questions.length})
                  </div>
                  {questions.map((q, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <span className="text-neon-cyan font-mono">{idx + 1}.</span>
                      <span className="flex-1">{q.q}</span>
                      <button
                        onClick={() => setQuestions((qs) => qs.filter((_, i) => i !== idx))}
                        className="text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="border border-border rounded-lg p-3 space-y-3">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Yangi savol</div>
                <input
                  value={newQ}
                  onChange={(e) => setNewQ(e.target.value)}
                  placeholder="Savol matni"
                  maxLength={300}
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                />
                {newOpts.map((o, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setNewCorrect(i)}
                      className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        newCorrect === i ? "bg-neon-green text-background" : "bg-muted/40"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </button>
                    <input
                      value={o}
                      onChange={(e) => setNewOpts((opts) => opts.map((v, j) => (j === i ? e.target.value : v)))}
                      placeholder={`Variant ${i + 1}`}
                      maxLength={120}
                      className="flex-1 px-3 py-2 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
                    />
                  </div>
                ))}
                <button
                  onClick={addQuestion}
                  className="w-full py-2 rounded-lg neon-border hover:border-neon-cyan/60 text-sm font-semibold"
                >
                  + {t("teacher.addQuestion")}
                </button>
              </div>

              <button
                onClick={saveTest}
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-neon-magenta text-secondary-foreground font-semibold glow-magenta disabled:opacity-60"
              >
                {busy ? "..." : t("common.save")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tests;
