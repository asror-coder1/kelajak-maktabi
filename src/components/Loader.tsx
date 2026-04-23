import { useEffect, useState } from "react";

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(() => setDone(true), 400);
          return 100;
        }
        return p + 4;
      });
    }, 30);
    return () => clearInterval(id);
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500"
      style={{ opacity: progress >= 100 ? 0 : 1 }}
    >
      <div className="font-display font-black text-3xl md:text-5xl mb-8 tracking-widest text-gradient animate-pulse">
        FUTURE 2030
      </div>
      <div className="w-64 h-1 bg-muted/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta transition-all duration-100"
          style={{ width: `${progress}%`, boxShadow: "0 0 12px hsl(var(--neon-cyan))" }}
        />
      </div>
      <div className="mt-3 text-xs font-mono text-neon-cyan tracking-widest">
        BOOTING NEURA-X · {progress}%
      </div>
    </div>
  );
};

export default Loader;
