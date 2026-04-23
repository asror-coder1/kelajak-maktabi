import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative border-t border-neon-cyan/20 py-12 mt-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-6 w-6 text-neon-cyan" />
            <div>
              <div className="font-display font-bold tracking-wider">
                <span className="text-gradient">FUTURE</span>
                <span className="text-foreground/80 ml-1">2030</span>
              </div>
              <div className="text-xs text-muted-foreground">Kelajak maktabi loyihasi</div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground text-center max-w-md italic">
            "Bizning loyiha kelajakdagi maktab modelini ko'rsatadi — sun'iy intellekt,
            virtual darslar va aqlli tizimlar bilan."
          </p>

          <div className="text-xs text-muted-foreground font-mono">
            © 2030 · v1.0 · Made with <span className="text-neon-magenta">⚡</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
