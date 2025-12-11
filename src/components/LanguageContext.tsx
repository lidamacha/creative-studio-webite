import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'el';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    studio: 'Studio',
    projects: 'Projects',
    services: 'Services',
    contact: 'Contact',
    heroTitle: 'THE SHAPESHIFTERS',
    heroSubtitle: 'Contemporary Creative Studio',
    viewProjects: 'VIEW PROJECTS',
    heroDescription: 'A creative design studio crafting unique brand identities, innovative digital experiences, and captivating visual stories.',
    studioTitle: 'About Our Studio',
    studioDescription: 'We are THE SHAPESHIFTERS, a collective of passionate designers, strategists, and creative thinkers. Our mission is to transform brands through bold, innovative design that challenges conventions and creates lasting impressions.',
    studioDescription2: 'With expertise spanning brand identity, digital design, and creative direction, we collaborate with forward-thinking clients to bring their visions to life. Every project is an opportunity to push boundaries and redefine what\'s possible.',
    projectsTitle: 'Selected Projects',
    projectsSubtitle: 'Explore our recent work',
    servicesTitle: 'Our Services',
    servicesSubtitle: 'What we do best',
    service1: 'Brand Identity',
    service1Desc: 'Comprehensive brand strategy, logo design, and visual identity systems that make your brand unforgettable.',
    service2: 'Digital Design',
    service2Desc: 'Websites, apps, and digital experiences that engage users and drive results.',
    service3: 'Creative Direction',
    service3Desc: 'Strategic guidance and artistic vision to ensure your brand tells a cohesive, compelling story.',
    service4: 'Motion Graphics',
    service4Desc: 'Dynamic animations and video content that bring your brand to life.',
    contactTitle: 'Let\'s Create Together',
    contactSubtitle: 'Ready to transform your brand?',
    contactEmail: 'Email',
    contactPhone: 'Phone',
    contactLocation: 'Location',
    contactForm: 'Get in Touch',
    nameField: 'Name',
    emailField: 'Email',
    messageField: 'Message',
    sendButton: 'Send Message',
    footerText: '© 2025 The Shapeshifters. All rights reserved.',
  },
  el: {
    studio: 'Στουντιο',
    projects: 'Projects',
    services: 'Υπηρεσιες',
    contact: 'Επικοινωνια',
    heroTitle: 'THE SHAPESHIFTERS',
    heroSubtitle: 'Συγχρονο Δημιουργικο Στουντιο',
    viewProjects: 'ΔΕΙΤΕ ΤΑ PROJECTS',
    heroDescription: 'Ένα δημιουργικό στούντιο σχεδιασμού που δημιουργεί μοναδικές ταυτότητες επωνυμίας, καινοτόμες ψηφιακές εμπειρίες και συναρπαστικές οπτικές ιστορίες.',
    studioTitle: 'Σχετικά με το Στούντιο',
    studioDescription: 'Είμαστε οι SHAPESHIFTERS, μια ομάδα παθιασμένων σχεδιαστών, στρατηγών και δημιουργικών στοχαστών. Η αποστολή μας είναι να μετασχηματίσουμε τις επωνυμίες μέσω τολμηρού, καινοτόμου σχεδιασμού που προκαλεί τις συμβάσεις και δημιουργεί διαχρονικές εντυπώσεις.',
    studioDescription2: 'Με εμπειρογνωσία που εκτείνεται στην ταυτότητα επωνυμίας, τον ψηφιακό σχεδιασμό και τη δημιουργική διεύθυνση, συνεργαζόμαστε με προοδευτικούς πελάτες για να ζωντανέψουμε τα οράματά τους. Κάθε έργο είναι μια ευκαιρία να ξεπεράσουμε τα όρια και να επαναπροσδιορίσουμε το δυνατό.',
    projectsTitle: 'Επιλεγμένα Έργα',
    projectsSubtitle: 'Εξερευνήστε τις πρόσφατες δουλειές μας',
    servicesTitle: 'Οι Υπηρεσίες μας',
    servicesSubtitle: 'Αυτό που κάνουμε καλύτερα',
    service1: 'Ταυτότητα Επωνυμίας',
    service1Desc: 'Ολοκληρωμένη στρατηγική επωνυμίας, σχεδιασμός λογότυπου και συστήματα οπτικής ταυτότητας που κάνουν την επωνυμία σας αξέχαστη.',
    service2: 'Ψηφιακός Σχεδιασμός',
    service2Desc: 'Ιστοσελίδες, εφαρμογές και ψηφιακές εμπειρίες που συμμετέχουν τους χρήστες και οδηγούν σε αποτελέσματα.',
    service3: 'Δημιουργική Διεύθυνση',
    service3Desc: 'Στρατηγική καθοδήγηση και καλλιτεχνικό όραμα για να διασφαλίσουμε ότι η επωνυμία σας διηγείται μια συνεκτική, συναρπαστική ιστορία.',
    service4: 'Κινούμενα Γραφικά',
    service4Desc: 'Δυναμικά κινούμενα σχέδια και βίντεο περιεχόμενο που ζωντανεύουν την επωνυμία σας.',
    contactTitle: 'Ας Δημιουργήσουμε Μαζί',
    contactSubtitle: 'Έτοιμοι να μετασχηματίσετε την επωνυμία σας;',
    contactEmail: 'Email',
    contactPhone: 'Τηλέφωνο',
    contactLocation: 'Τοποθεσία',
    contactForm: 'Επικοινωνήστε',
    nameField: 'Όνομα',
    emailField: 'Email',
    messageField: 'Μήνυμα',
    sendButton: 'Αποστολή Μηνύματος',
    footerText: '© 2025 The Shapeshifters. Με την επιφύλαξη παντός δικαιώματος.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Load language from localStorage on initial render
    const savedLanguage = localStorage.getItem('language');
    return (savedLanguage === 'el' || savedLanguage === 'en') ? savedLanguage : 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}