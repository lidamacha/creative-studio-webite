import { useLanguage } from './LanguageContext';
import { ChevronDown } from 'lucide-react';
import heroImage from 'figma:asset/dbb4760567fb8cd7daddfb449ec088c3c21fc17f.png';

export function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="h-screen flex flex-col items-center justify-center px-6 md:px-12 relative overflow-hidden">
      {/* Hero Video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroImage}
          className="w-full h-full object-cover"
        >
          {/* Add your video source here when ready */}
          {/* Example: <source src="/path/to/your/video.mp4" type="video/mp4" /> */}
        </video>
        {/* Gradient overlay - stronger on left side */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
      </div>

      {/* Right-aligned content */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto">
        <div className="h-screen flex flex-col justify-end items-end pb-32 md:pb-40 px-0">
          {/* Subtitle (above button) */}
          <p className="text-white/90 tracking-[0.25em] text-xs md:text-sm uppercase mb-8">
            {t('heroSubtitle')}
          </p>
          
          {/* Button */}
          <button
            onClick={() => scrollToSection('projects')}
            className="px-10 py-4 border-[0.25px] border-white text-white hover:bg-white/10 transition-all duration-300 uppercase tracking-widest text-sm"
          >
            {t('viewProjects')}
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown size={20} className="text-white/60" />
      </div>
    </section>
  );
}