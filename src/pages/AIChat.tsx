import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Brain, Send, Sparkles } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";

interface Msg {
  from: "ai" | "user";
  text: string;
}

const presets: Record<string, string> = {
  matematika:
    "Matematika — bu naqshlar va mantiq fani. Misol: kvadratik tenglama ax² + bx + c = 0 ni yechish uchun diskriminant D = b² − 4ac ishlatiladi. Ildizlar: x = (−b ± √D) / 2a. Sinab ko'ring! 🧮",
  english:
    "English grammar tip: Present Perfect uses 'have/has + V3'. Example: 'I have learned'. It connects past actions to the present. Use it for experiences and recent changes. ✨",
  fizika:
    "Nyutonning ikkinchi qonuni: F = m × a. Massa qancha katta bo'lsa, jismni harakatga keltirish uchun shuncha ko'p kuch kerak. Kelajakda VR orqali bu qonunlarni kosmosda sinab ko'rasiz! 🚀",
  tarix:
    "Buyuk Ipak yo'li miloddan avvalgi 2-asrda paydo bo'lgan. Samarqand, Buxoro va Toshkent — bu yo'lning eng muhim shaharlari edi. VR sayohatda siz ularning qadimgi ko'rinishini ko'rishingiz mumkin! 🏛️",
};

const suggestions = [
  { label: "Matematika tushuntir", key: "matematika" },
  { label: "English grammar", key: "english" },
  { label: "Fizika qonunlari", key: "fizika" },
  { label: "Tarix sayohati", key: "tarix" },
];

const AIChat = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Msg[]>([
    { from: "ai", text: `Salom, ${user?.name.split(" ")[0]}! Men NEURA-X — sizning AI o'qituvchingiz. Qanday mavzuni o'rganmoqchisiz?` },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!pending) return;
    setTyping(true);
    setDisplayed("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(pending.slice(0, i));
      if (i >= pending.length) {
        clearInterval(id);
        setTyping(false);
        setMessages((m) => [...m, { from: "ai", text: pending }]);
        setPending(null);
        setDisplayed("");
      }
    }, 16);
    return () => clearInterval(id);
  }, [pending]);

  const ask = (q: string) => {
    if (!q.trim() || pending) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setInput("");
    const lower = q.toLowerCase();
    const match = Object.keys(presets).find((k) => lower.includes(k));
    const response =
      (match && presets[match]) ||
      `"${q}" haqida ajoyib savol! 🤖 Demo versiyada to'liq javob uchun "matematika", "english", "fizika" yoki "tarix" so'zlarini ishlating.`;
    setTimeout(() => setPending(response), 400);
  };

  const monitoring = user?.role === "teacher";

  return (
    <div className="space-y-6 animate-fade-in-up">
      <PageHeader
        badge={monitoring ? "AI Monitoring" : "AI Teacher"}
        title={monitoring ? "AI Monitoring" : t("sidebar.aichat")}
        subtitle={monitoring ? "O'quvchilar AI bilan suhbatlari (demo)" : "NEURA-X bilan o'rganishni boshlang"}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="neon-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center glow-cyan">
                <Brain className="h-7 w-7 text-background" />
              </div>
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-neon-green border-2 border-background animate-pulse" />
            </div>
            <div>
              <div className="font-display font-bold">NEURA-X</div>
              <div className="text-xs text-neon-green uppercase tracking-wider">● {t("common.online")}</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            {["Matematika", "Fizika", "Ingliz tili", "Tarix", "Biologiya"].map((s) => (
              <div key={s} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-muted-foreground">{s}</span>
                <span className="text-neon-cyan font-mono text-xs">●●●●●</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 neon-border rounded-2xl p-6 flex flex-col min-h-[520px]">
          <div className="flex-1 space-y-4 mb-4 overflow-y-auto max-h-[480px] pr-2">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-start gap-3 ${m.from === "user" ? "justify-end" : ""}`}>
                {m.from === "ai" && (
                  <div className="h-8 w-8 rounded-lg bg-neon-magenta/20 flex items-center justify-center shrink-0">
                    <Sparkles className="h-4 w-4 text-neon-magenta" />
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm max-w-md ${
                    m.from === "user"
                      ? "bg-neon-cyan/15 border border-neon-cyan/30 rounded-tr-sm"
                      : "bg-muted/30 rounded-tl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {pending && (
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-neon-magenta/20 flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4 text-neon-magenta" />
                </div>
                <div className="bg-muted/30 rounded-2xl rounded-tl-sm px-4 py-3 text-sm max-w-md animate-typing">
                  {displayed}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s.key}
                  onClick={() => ask(s.label)}
                  className="px-3 py-1.5 rounded-full text-xs neon-border hover:border-neon-cyan/60 hover:text-neon-cyan transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={typing}
                placeholder={t("student.askAi")}
                maxLength={300}
                className="flex-1 px-4 py-3 rounded-lg bg-input border border-border focus:border-neon-cyan/60 focus:outline-none text-sm"
              />
              <button
                type="submit"
                disabled={typing}
                className="px-5 rounded-lg bg-neon-cyan text-primary-foreground font-semibold hover:bg-neon-cyan/90 transition-colors glow-cyan disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
