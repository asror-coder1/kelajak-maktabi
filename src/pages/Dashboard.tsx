import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import StudentDashboard from "./student/StudentDashboard";
import TeacherDashboard from "./teacher/TeacherDashboard";
import AdminDashboard from "./admin/AdminDashboard";

const Dashboard = () => {
  useTranslation();
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === "student") return <StudentDashboard />;
  if (user.role === "teacher") return <TeacherDashboard />;
  return <AdminDashboard />;
};

export default Dashboard;
