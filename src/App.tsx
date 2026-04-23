import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense } from "react";

import "./i18n";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import AIChat from "./pages/AIChat";
import Lessons from "./pages/Lessons";
import Tests from "./pages/Tests";
import Statistics from "./pages/Statistics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Students from "./pages/teacher/Students";
import Users from "./pages/admin/Users";
import System from "./pages/admin/System";

const queryClient = new QueryClient();

const Protected = ({ children, allow }: { children: React.ReactNode; allow?: ("admin" | "teacher" | "student")[] }) => (
  <ProtectedRoute allow={allow}>
    <DashboardLayout>{children}</DashboardLayout>
  </ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Suspense fallback={null}>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
                <Route path="/ai-chat" element={<Protected><AIChat /></Protected>} />
                <Route path="/lessons" element={<Protected><Lessons /></Protected>} />
                <Route path="/tests" element={<Protected><Tests /></Protected>} />
                <Route path="/statistics" element={<Protected><Statistics /></Protected>} />
                <Route path="/profile" element={<Protected><Profile /></Protected>} />
                <Route path="/settings" element={<Protected><Settings /></Protected>} />

                <Route path="/students" element={<Protected allow={["teacher", "admin"]}><Students /></Protected>} />
                <Route path="/users" element={<Protected allow={["admin"]}><Users /></Protected>} />
                <Route path="/system" element={<Protected allow={["admin"]}><System /></Protected>} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </Suspense>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
