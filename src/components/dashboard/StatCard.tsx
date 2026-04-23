import { ReactNode } from "react";

interface Props {
  title: string;
  value: string | number;
  hint?: string;
  icon: ReactNode;
  color?: "cyan" | "magenta" | "purple" | "green";
}

const colorMap = {
  cyan: "neon-cyan",
  magenta: "neon-magenta",
  purple: "neon-purple",
  green: "neon-green",
};

const StatCard = ({ title, value, hint, icon, color = "cyan" }: Props) => {
  const c = colorMap[color];
  return (
    <div className="relative neon-border rounded-2xl p-6 overflow-hidden group hover:translate-y-[-2px] transition-transform">
      <div className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-${c}/20 blur-3xl`} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
          <div className={`font-display font-bold text-3xl md:text-4xl mt-2 text-${c}`}>{value}</div>
          {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
        </div>
        <div className={`h-12 w-12 rounded-xl bg-${c}/15 flex items-center justify-center text-${c}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
