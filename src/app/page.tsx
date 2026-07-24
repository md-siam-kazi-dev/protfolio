import Hero from "@/components/hero";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import EducationTimeline from "@/components/education-timeline";
import ExperienceEditor from "@/components/experience-editor";
import ProjectsSection from "@/components/projects-section";
import ResumeSection from "@/components/resume-section";
import ContactSection from "@/components/contact-form";
// import SplashScreen from "@/components/SplashScreen";

export default function Home() {
  return (
    <>

      <Hero />
      <AboutSection />
      <SkillsSection />
      <EducationTimeline />
      <ExperienceEditor />
      <ProjectsSection />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
