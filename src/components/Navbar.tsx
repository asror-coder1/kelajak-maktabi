import { GraduationCap } from "lucide-react";

const links = [
  { href: "#home", label: "Bosh sahifa" },
  { href: "#ai", label: "AI O'qituvchi" },
  { href: "#vr", label: "VR Darslar" },
  { href: "#assess", label: "Baholash" },
  { href: "#robot", label: "Robot" },
  { href: "#parent", label: "Ota-ona" },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/40 border-b border-neon-cyan/20">
      <nav className="container flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="relative">
            <GraduationCap className="h-7 w-7 text-neon-cyan transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 blur-lg bg-neon-cyan/40 -z-10" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider">
            <span className="text-gradient">FUTURE</span>
            <span className="text-foreground/80 ml-1">2030</span>
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 rounded-md text-muted-foreground hover:text-neon-cyan transition-colors relative"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#ai"
          className="hidden md:inline-flex items-center px-4 py-2 rounded-md text-sm font-semibold text-primary-foreground bg-neon-cyan hover:bg-neon-cyan/90 transition-all glow-cyan"
        >
          Boshlash
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
