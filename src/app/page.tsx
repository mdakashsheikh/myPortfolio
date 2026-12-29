import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillMarquee from "@/components/SkillMarquee";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Technology from "@/components/Technology";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/animations/ScrollProgress";
import AnimatedBackground from "@/components/animations/AnimatedBackground";
import MotionProvider from "@/components/animations/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
        <ScrollProgress />
        <AnimatedBackground />
        <div className="container mx-auto px-8">
          <header>
            <Navbar />
          </header>
          <main>
            <Hero />
            <SkillMarquee />
            <Stats />
            <About />
            <Technology />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Education />
            <Contact />
          </main>
        </div>
      </div>
    </MotionProvider>
  );
}
