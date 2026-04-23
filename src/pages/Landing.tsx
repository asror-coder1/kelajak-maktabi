import Loader from "@/components/Loader";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AITeacher from "@/components/AITeacher";
import VirtualLessons from "@/components/VirtualLessons";
import Assessment from "@/components/Assessment";
import RobotAssistant from "@/components/RobotAssistant";
import ParentPanel from "@/components/ParentPanel";
import Footer from "@/components/Footer";

const Landing = () => {
  return (
    <div className="relative min-h-screen">
      <Loader />
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <AITeacher />
        <VirtualLessons />
        <Assessment />
        <RobotAssistant />
        <ParentPanel />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
