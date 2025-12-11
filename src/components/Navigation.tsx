import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOnWhiteSection, setIsOnWhiteSection] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Check if we're on a white background section (only Studio)
      const studioSection = document.getElementById('studio');
      const projectsSection = document.getElementById('projects');
      const servicesSection = document.getElementById('services');
      const contactSection = document.getElementById('contact');
      
      if (studioSection || projectsSection || servicesSection || contactSection) {
        const studioRect = studioSection?.getBoundingClientRect();
        const projectsRect = projectsSection?.getBoundingClientRect();
        const servicesRect = servicesSection?.getBoundingClientRect();
        const contactRect = contactSection?.getBoundingClientRect();
        
        // Check if navigation area overlaps with white sections
        const navHeight = 100; // Approximate navigation height
        const isOverStudio = studioRect && studioRect.top < navHeight && studioRect.bottom > 0;
        const isOverProjects = projectsRect && projectsRect.top < navHeight && projectsRect.bottom > 0;
        const isOverServices = servicesRect && servicesRect.top < navHeight && servicesRect.bottom > 0;
        const isOverContact = contactRect && contactRect.top < navHeight && contactRect.bottom > 0;
        
        setIsOnWhiteSection(isOverStudio || isOverProjects || isOverServices || isOverContact);
      }

      // Determine active section
      const sections = ['hero', 'studio', 'projects', 'services', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top + window.scrollY;
          const elementBottom = elementTop + rect.height;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    
    handleScroll(); // Check initial state
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'el' : 'en');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12 py-8 flex items-start justify-between">
        {/* Left side - Title */}
        <div className="flex flex-col items-start">
          <button
            onClick={() => scrollToSection('hero')}
            className={`tracking-[0.3em] hover:opacity-70 transition-all duration-300 uppercase text-xl md:text-2xl font-bold ${
              isOnWhiteSection ? 'text-black' : 'text-stone-100'
            }`}
          >
            {t('heroTitle')}
          </button>
        </div>

        {/* Right side menu - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('studio')} className={`hover:opacity-50 hover:scale-105 transition-all duration-300 uppercase tracking-wide text-sm ${
            isOnWhiteSection ? 'text-black' : 'text-stone-100'
          } ${activeSection === 'studio' ? 'font-semibold' : ''}`}>
            {t('studio')}
          </button>
          <button onClick={() => scrollToSection('projects')} className={`hover:opacity-50 hover:scale-105 transition-all duration-300 uppercase tracking-wide text-sm ${
            isOnWhiteSection ? 'text-black' : 'text-stone-100'
          } ${activeSection === 'projects' ? 'font-semibold' : ''}`}>
            {t('projects')}
          </button>
          <button onClick={() => scrollToSection('services')} className={`hover:opacity-50 hover:scale-105 transition-all duration-300 uppercase tracking-wide text-sm ${
            isOnWhiteSection ? 'text-black' : 'text-stone-100'
          } ${activeSection === 'services' ? 'font-semibold' : ''}`}>
            {t('services')}
          </button>
          <button onClick={() => scrollToSection('contact')} className={`hover:opacity-50 hover:scale-105 transition-all duration-300 uppercase tracking-wide text-sm ${
            isOnWhiteSection ? 'text-black' : 'text-stone-100'
          } ${activeSection === 'contact' ? 'font-semibold' : ''}`}>
            {t('contact')}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            isOnWhiteSection ? 'text-black' : 'text-stone-100'
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Language Toggle - Bottom Right */}
      <div className="hidden md:block fixed bottom-8 right-8 z-50">
        <button
          onClick={toggleLanguage}
          className={`px-4 py-2 border transition-all duration-300 uppercase tracking-wider backdrop-blur-sm text-sm ${
            isOnWhiteSection 
              ? 'border-black/30 text-black hover:bg-black hover:text-white' 
              : 'border-stone-100/30 text-stone-100 hover:bg-stone-100 hover:text-black'
          }`}
        >
          {language === 'en' ? 'EL' : 'EN'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-sm">
          <div className="px-6 py-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('studio')} className={`text-left hover:opacity-70 transition-opacity uppercase tracking-wide ${activeSection === 'studio' ? 'font-semibold' : ''}`}>
              {t('studio')}
            </button>
            <button onClick={() => scrollToSection('projects')} className={`text-left hover:opacity-70 transition-opacity uppercase tracking-wide ${activeSection === 'projects' ? 'font-semibold' : ''}`}>
              {t('projects')}
            </button>
            <button onClick={() => scrollToSection('services')} className={`text-left hover:opacity-70 transition-opacity uppercase tracking-wide ${activeSection === 'services' ? 'font-semibold' : ''}`}>
              {t('services')}
            </button>
            <button onClick={() => scrollToSection('contact')} className={`text-left hover:opacity-70 transition-opacity uppercase tracking-wide ${activeSection === 'contact' ? 'font-semibold' : ''}`}>
              {t('contact')}
            </button>
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 border border-white/20 hover:bg-white hover:text-black transition-colors text-left"
            >
              {language === 'en' ? 'Ελληνικά' : 'English'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}