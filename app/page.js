// ===== FILE 1: app/page.js (Homepage) =====
import AboutSection from "./components/homepage/about";
import ContactSection from "./components/homepage/contact";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Journal from "./components/homepage/journal";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import Services from "./components/homepage/services";
import Photography from "./components/homepage/photography";

export default async function Home() {
  return (
    <div suppressHydrationWarning>
      <HeroSection />
      <Services />
      <Projects />
      <Photography />
      <AboutSection />
      <Experience />
      <Skills />
      <Journal />
      <ContactSection />
    </div>
  );
}
