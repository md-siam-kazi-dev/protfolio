import Hero from "@/components/hero";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ExperienceEditor from "@/components/experience-editor";
import ProjectsSection from "@/components/projects-section";
import ProblemSolvingSection from "@/components/problem-solving-section";
import EducationTimeline from "@/components/education-timeline";
import ResumeSection from "@/components/resume-section";
import ContactSection from "@/components/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ExperienceEditor />
      <ProjectsSection />
      <ProblemSolvingSection />
      <EducationTimeline />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
