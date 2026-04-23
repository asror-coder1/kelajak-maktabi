import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Landing from "./Landing";

const Index = () => {
  const { user } = useAuth();
  return (
    <div className="relative">
      {/* Floating action: open dashboard if logged in */}
      <div className="fixed top-4 right-4 z-[60] flex gap-2">
        {user ? (
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg bg-neon-cyan text-primary-foreground text-xs font-semibold glow-cyan hover:bg-neon-cyan/90 transition-all"
          >
            Boshqaruvga →
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg neon-border text-xs font-semibold hover:border-neon-cyan/60 backdrop-blur-xl transition-all"
            >
              Kirish
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-lg bg-neon-cyan text-primary-foreground text-xs font-semibold glow-cyan hover:bg-neon-cyan/90 transition-all"
            >
              Boshlash
            </Link>
          </>
        )}
      </div>
      <Landing />
    </div>
  );
};

export default Index;
