import { useState } from "react";
import { BarChart3, CheckCircle2, XCircle, RotateCcw } from "lucide-react";

const questions = [
  {
    q: "2030-yilda eng ko'p ishlatiladigan ta'lim texnologiyasi qaysi?",
    options: ["Doska va bo'r", "AI o'qituvchi", "Faqat kitoblar", "Magnitafon"],
    correct: 1,
  },
  {
    q: "VR darslar nima imkonini beradi?",
    options: ["Sport", "Virtual sayohat", "Faqat o'yin", "Ovqat"],
    correct: 1,
  },
  {
    q: "AI baholash tizimi qancha vaqtda natija beradi?",
    options: ["Bir hafta", "Bir kun", "Darhol", "Hech qachon"],
    correct: 2,
  },
];

const Assessment = () => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [done, setDone] = useState(false);

  const handleAnswer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    setShowResult(true);
    if (i === questions[step].correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (step + 1 < questions.length) {
        setStep(step + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        setDone(true);
      }
    }, 1100);
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setDone(false);
  };

  const percent = Math.round((score / questions.length) * 100);

  const stats = [
    { label: "Matematika", v: 92, c: "neon-cyan" },
    { label: "Fizika", v: 87, c: "neon-magenta" },
    { label: "Ingliz tili", v: 95, c: "neon-purple" },
    { label: "Tarix", v: 78, c: "neon-green" },
  ];

  return (
    <section id="assess" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-xs font-semibold uppercase tracking-widest mb-5">
            <BarChart3 className="h-3.5 w-3.5 text-neon-purple" />
            <span className="text-foreground/80">Modul 03</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-4">
            Aqlli <span className="text-gradient">Baholash</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Test toping → AI tahlil qiladi → natijani darhol grafikda ko'ring. Hech qanday
            kutish, faqat real-time bilim tahlili.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Quiz */}
          <div className="neon-border rounded-2xl p-8 min-h-[420px] flex flex-col">
            {!done ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">
                    Savol {step + 1} / {questions.length}
                  </span>
                  <span className="text-xs text-neon-cyan font-mono">SCORE: {score}</span>
                </div>

                <div className="h-1.5 w-full bg-muted/30 rounded-full mb-8 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta transition-all duration-500"
                    style={{ width: `${((step + (showResult ? 1 : 0)) / questions.length) * 100}%` }}
                  />
                </div>

                <h3 className="font-display font-semibold text-xl md:text-2xl mb-6 leading-snug">
                  {questions[step].q}
                </h3>

                <div className="space-y-3 flex-1">
                  {questions[step].options.map((opt, i) => {
                    const isCorrect = i === questions[step].correct;
                    const isSelected = selected === i;
                    let cls = "border-neon-cyan/20 hover:border-neon-cyan/60 hover:bg-neon-cyan/5";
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
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 animate-scale-in">
                <div className="relative h-32 w-32">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" opacity="0.3" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke="url(#g1)"
                      strokeWidth="6"
                      strokeLinecap="round"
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
                <h3 className="font-display font-bold text-2xl">Ajoyib natija! 🎉</h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Siz {questions.length} ta savoldan {score} tasiga to'g'ri javob berdingiz.
                </p>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg neon-border hover:border-neon-cyan/60 text-sm font-semibold"
                >
                  <RotateCcw className="h-4 w-4" /> Qayta urinish
                </button>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="neon-border rounded-2xl p-8 space-y-6">
            <div>
              <h3 className="font-display font-bold text-xl mb-1">Bilim grafigi</h3>
              <p className="text-xs text-muted-foreground">So'nggi 30 kun · AI tahlili</p>
            </div>

            <div className="space-y-5">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-foreground/80">{s.label}</span>
                    <span className={`font-mono font-bold text-${s.c}`}>{s.v}%</span>
                  </div>
                  <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000`}
                      style={{
                        width: `${s.v}%`,
                        background: `linear-gradient(90deg, hsl(var(--${s.c})), hsl(var(--${s.c}) / 0.5))`,
                        boxShadow: `0 0 10px hsl(var(--${s.c}) / 0.6)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neon-cyan/10">
              <div className="text-center">
                <div className="font-display font-bold text-2xl text-neon-cyan">A+</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Umumiy</div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-2xl text-neon-magenta">↑12%</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">O'sish</div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-2xl text-neon-green">#3</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Reyting</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assessment;
