import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import HeaderSection from "./components/HeaderSection";
import AboutSection from "./components/AboutSection";
import TechStack from "./components/TechStack";
import FeaturedProjects from "./components/FeaturedProjects";
import ExperienceSkills from "./components/ExperienceSkills";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

function App() {

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-[#040816] overflow-x-hidden">
      <Navbar />

      <section id="home" className="scroll-mt-24">
        <HeaderSection />
      </section>

      <section id="about" className="scroll-mt-24">

        <AboutSection />

      </section>

      <section className="scroll-mt-24">
        <ScrollReveal direction="right">
          <TechStack />
        </ScrollReveal>
      </section>

      {/* ❌ Projects ko ScrollReveal ke andar mat rakho */}
      <section id="projects" className="scroll-mt-24">
        <FeaturedProjects />
      </section>

      <section id="skills" className="scroll-mt-24">
        <ScrollReveal direction="left">
          <ExperienceSkills />
        </ScrollReveal>
      </section>

      <section id="contact" className="scroll-mt-24">
        <ScrollReveal direction="up">
          <ContactSection />
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}

export default App;




// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Vishwamitrakumar/vishwamitra-dev.git
// git push -u origin main