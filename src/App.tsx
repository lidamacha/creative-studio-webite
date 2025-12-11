import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Studio } from './components/Studio';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { LanguageProvider } from './components/LanguageContext';
import { SectionWrapper } from './components/SectionWrapper';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-stone-50 text-white">
        <Navigation />
        <Hero />
        <SectionWrapper id="studio">
          <Studio />
        </SectionWrapper>
        <SectionWrapper id="projects">
          <Projects />
        </SectionWrapper>
        <SectionWrapper id="services">
          <Services />
        </SectionWrapper>
        <SectionWrapper id="contact">
          <Contact />
        </SectionWrapper>
      </div>
    </LanguageProvider>
  );
}