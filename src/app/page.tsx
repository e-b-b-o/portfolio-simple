import * as React from 'react';
import { HeroSection } from '@/features/hero/HeroSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { ServicesSection } from '@/features/services/ServicesSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { AboutSection } from '@/features/about/AboutSection';
import { ResumeSection } from '@/features/resume/ResumeSection';
import { NotesSection } from '@/features/notes/NotesSection';
import { FaqSection } from '@/features/faq/FaqSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <ExperienceSection />
      <AboutSection />
      <ResumeSection />
      <NotesSection />
      <FaqSection />
    </>
  );
}
