import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { StandardsAndCoverageSection } from './components/StandardsAndCoverageSection';
import { StorySection } from './components/StorySection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('Construction Services');
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setPreselectedNote(`Inquiry regarding ${serviceTitle}.`);
    scrollToContact();
  };

  const handleInquireProject = (projectTitle: string, category: string) => {
    const mappedService =
      category === 'Engineering & Renovation'
        ? 'Renovation and Maintenance'
        : 'Construction Services';
    setPreselectedService(mappedService);
    setPreselectedNote(
      `Interested in a similar project scope to "${projectTitle}". Please advise on feasibility and quote process.`
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onRequestQuote={scrollToContact} />
      <main className="flex-1">
        <Hero onRequestQuote={scrollToContact} />
        <StorySection onRequestQuote={scrollToContact} />
        <AboutSection />
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <ProjectsSection onInquireProject={handleInquireProject} />
        <StandardsAndCoverageSection />
        <ContactSection
          preselectedService={preselectedService}
          preselectedNote={preselectedNote}
        />
      </main>
      <Footer />
    </div>
  );
}
