import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { Session, User as SupaUser } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type Role = "admin" | "teacher" | "student";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  username: string;
  role: Role;
  avatar?: string;       // initials
  avatarUrl?: string;    // image url
}

interface AuthContextValue {
  user: AppUser | null;
  session: Session | null;
  loading: boolean;
  loginWithUsername: (username: string, password: string) => Promise<{ error: string | null }>;
  loginWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  register: (
    fullName: string,
    username: string,
    email: string,
    password: string,
    role: Exclude<Role, "admin">
  ) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const initials = (name: string) =>
  (name || "U")
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();

const buildAppUser = async (supaUser: SupaUser): Promise<AppUser> => {
  // Fetch profile + role in parallel
  const [{ data: profile }, { data: roleRow }] = await Promise.all([
    supabase.from("profiles").select("username, full_name, avatar_url").eq("id", supaUser.id).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", supaUser.id).order("role").limit(1).maybeSingle(),
  ]);

  const role: Role = (roleRow?.role as Role) ?? "student";
  const name = profile?.full_name || supaUser.email?.split("@")[0] || "User";
  return {
    id: supaUser.id,
    email: supaUser.email ?? "",
    username: profile?.username ?? supaUser.email?.split("@")[0] ?? "",
    name,
    role,
    avatar: initials(name),
    avatarUrl: profile?.avatar_url ?? undefined,
  };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrate = useCallback(async (sess: Session | null) => {
    setSession(sess);
    if (sess?.user) {
      try {
        const appUser = await buildAppUser(sess.user);
        setUser(appUser);
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    // 1. Subscribe FIRST
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      // Avoid awaiting inside the callback; defer with setTimeout
      setTimeout(() => {
        hydrate(sess);
      }, 0);
    });
    // 2. THEN check existing session
    supabase.auth.getSession().then(({ data }) => {
      hydrate(data.session).finally(() => setLoading(false));
    });
    return () => sub.subscription.unsubscribe();
  }, [hydrate]);

  const refreshUser = async () => {
    const { data } = await supabase.auth.getSession();
    await hydrate(data.session);
  };

  const loginWithEmail: AuthContextValue["loginWithEmail"] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    return { error: error?.message ?? null };
  };

  const loginWithUsername: AuthContextValue["loginWithUsername"] = async (username, password) => {
    const uname = username.trim().toLowerCase();
    // Resolve username -> email via edge function
    const { data, error } = await supabase.functions.invoke("resolve-username", {
      body: { username: uname },
    });
    if (error) return { error: error.message };
    const email = (data as { email: string | null })?.email;
    if (!email) return { error: "User not found" };
    return loginWithEmail(email, password);
  };

  const register: AuthContextValue["register"] = async (fullName, username, email, password, role) => {
    const uname = username.trim().toLowerCase();
    if (uname === "afayzullayev") return { error: "Reserved username" };
    if (role === ("admin" as Role)) return { error: "Admin registration disabled" };

    const redirectUrl = `${window.location.origin}/dashboard`;
    const { error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
          username: uname,
          role,
        },
      },
    });
    return { error: error?.message ?? null };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, session, loading, loginWithUsername, loginWithEmail, register, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
