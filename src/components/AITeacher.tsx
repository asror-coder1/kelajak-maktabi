import { useState, useEffect } from "react";
import { Brain, Send, Sparkles } from "lucide-react";

const presetAnswers: Record<string, string> = {
  "matematika tushuntir":
    "Matematika — bu naqshlar va mantiq fani. Misol uchun: 2 + 3 = 5. Bu yerda biz ikkita raqamni qo'shdik. Kelajakda matematika AI yordamida shaxsiy darajangizga moslashtiriladi — siz qanchalik tez o'rgansangiz, dars shunchalik tezlashadi. 🧮",
  "english grammar":
    "English grammar uses tenses to show time. Present Simple: 'I learn'. Past Simple: 'I learned'. Future Simple: 'I will learn'. AI tutors detect your mistakes instantly and create custom exercises just for you. ✨",
  "fizika qonunlari":
    "Nyutonning birinchi qonuni: jism o'z holatini tashqi kuch ta'sir qilmaguncha o'zgartirmaydi. Kelajak maktabida bu qonunlarni VR orqali kosmosda sinab ko'rishingiz mumkin! 🚀",
  "tarix haqida":
    "Tarix — bu insoniyatning xotirasi. Qadimgi Misr piramidalaridan tortib bugungi kungacha — har bir davr o'z saboqlarini qoldirgan. Virtual sayohat orqali siz o'sha davrlarga 'borishingiz' mumkin! 🏛️",
};

const suggestions = [
  "Matematika tushuntir",
  "English grammar",
  "Fizika qonunlari",
  "Tarix haqida",
];

const AITeacher = () => {
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!answer) return;
    setDisplayed("");
    setIsTyping(true);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(answer.slice(0, i));
      if (i >= answer.length) {
        clearInterval(id);
        setIsTyping(false);
      }
    }, 18);
    return () => clearInterval(id);
  }, [answer]);

  const handleAsk = (q?: string) => {
    const query = (q ?? input).trim().toLowerCase();
    if (!query) return;
    const match = Object.keys(presetAnswers).find((k) => query.includes(k));
    const response =
      (match && presetAnswers[match]) ||
      `"${q ?? input}" haqida ajoyib savol! 🤖 Kelajak AI o'qituvchisi sizning savolingizni tahlil qilmoqda. Demo versiyada to'liq javob berish uchun yuqoridagi tavsiyalardan birini tanlang yoki "matematika", "english", "fizika", "tarix" kabi mavzularni so'rang.`;
    setAnswer(response);
    if (q) setInput(q);
  };

  return (
    <section id="ai" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-xs font-semibold uppercase tracking-widest mb-5">
            <Brain className="h-3.5 w-3.5 text-neon-magenta" />
            <span className="text-foreground/80">Modul 01</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-4">
            AI <span className="text-gradient">O'qituvchi</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Har qanday savolga zudlik bilan javob beruvchi shaxsiy sun'iy intellekt mentor.
            Sabr-toqatli, 24/7 hozir, faqat sizga moslashgan.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Avatar / status */}
          <div className="lg:col-span-2 neon-border rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-neon-magenta/20 blur-3xl" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center glow-cyan">
                    <Brain className="h-10 w-10 text-background" />
                  </div>
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-neon-green border-2 border-background animate-pulse" />
                </div>
                <div>
                  <div className="font-display font-bold text-xl">NEURA-X</div>
                  <div className="text-xs text-neon-green uppercase tracking-wider">● Online · Tayyor</div>
                </div>
              </div>

              <div className="space-y-2">
                {["Matematika", "Ingliz tili", "Fizika", "Tarix", "Biologiya"].map((s) => (
                  <div key={s} className="flex items-center justify-between text-sm py-2 border-b border-neon-cyan/10">
                    <span className="text-muted-foreground">{s}</span>
                    <span className="text-neon-cyan font-mono text-xs">●●●●●</span>
                  </div>
                ))}
              </div>

              <div className="text-xs text-muted-foreground italic">
                "Men har bir o'quvchi uchun shaxsiy dars yarataman."
              </div>
            </div>
          </div>

          {/* Chat */}
          <div className="lg:col-span-3 neon-border rounded-2xl p-6 md:p-8 flex flex-col min-h-[480px]">
            <div className="flex-1 space-y-4 mb-6 overflow-y-auto">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4 text-neon-cyan" />
                </div>
                <div className="flex-1 bg-muted/30 rounded-2xl rounded-tl-sm px-4 py-3 text-sm">
                  Salom! Men NEURA-X — sizning AI o'qituvchingizman. Qanday mavzuni o'rganmoqchisiz?
                </div>
              </div>

              {answer && (
                <>
                  <div className="flex items-start gap-3 justify-end">
                    <div className="bg-neon-cyan/10 border border-neon-cyan/30 rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-md">
                      {input}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-neon-magenta/20 flex items-center justify-center shrink-0">
                      <Brain className="h-4 w-4 text-neon-magenta" />
                    </div>
                    <div className={`flex-1 bg-muted/30 rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed ${isTyping ? "animate-typing" : ""}`}>
                      {displayed}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleAsk(s)}
                    className="px-3 py-1.5 rounded-full text-xs neon-border hover:border-neon-cyan/60 hover:text-neon-cyan transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAsk();
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Savolingizni yozing..."
                  className="flex-1 px-4 py-3 rounded-lg bg-input border border-neon-cyan/20 focus:border-neon-cyan/60 focus:outline-none text-sm placeholder:text-muted-foreground/60"
                />
                <button
                  type="submit"
                  className="px-5 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 transition-colors glow-cyan"
                  aria-label="Yuborish"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITeacher;
