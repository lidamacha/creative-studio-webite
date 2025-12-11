import { useState } from 'react';
import { useLanguage } from './LanguageContext';

type Category = 'art-design' | 'commission' | 'technology' | 'installation' | 'production' | 'rental-collection' | null;

export function Studio() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<Category>('art-design');
  const [hoveredCategory, setHoveredCategory] = useState<Category>(null);

  const categories = [
    { id: 'art-design' as Category, label: 'art + design' },
    { id: 'commission' as Category, label: 'commission' },
    { id: 'technology' as Category, label: 'technology' },
    { id: 'installation' as Category, label: 'installation' },
    { id: 'production' as Category, label: 'production' },
    { id: 'rental-collection' as Category, label: 'rental collection' },
  ];

  const content: Record<string, { en: string; el: string }> = {
    'art-design': {
      en: 'After the briefing and requirements are defined, the team presents a series of alternative creative proposals. Each concept is digitally rendered, offering a clear preview of both the creative rationale and the anticipated outcome, allowing for the most suitable direction to be selected for production.',
      el: 'Αφού οριστούν οι απαιτήσεις και το briefing, η ομάδα παρουσιάζει μια σειρά από εναλλακτικές δημιουργικές προτάσεις. Κάθε concept αποδίδεται ψηφιακά, προσφέροντας μια σαφή εικόνα τόσο της δημιουργικής λογικής όσο και του αναμενόμενου αποτελέσματος, επιτρέποντας την επιλογή της πιο κατάλληλης κατεύθυνσης για παραγωγή.',
    },
    'commission': {
      en: 'Content for commission services...',
      el: 'Περιεχόμενο για υπηρεσίες προμήθειας...',
    },
    'technology': {
      en: 'Content for technology solutions...',
      el: 'Περιεχόμενο για τεχνολογικές λύσεις...',
    },
    'installation': {
      en: 'Content for installation services...',
      el: 'Περιεχόμενο για υπηρεσίες εγκατάστασης...',
    },
    'production': {
      en: 'Content for production services...',
      el: 'Περιεχόμενο για υπηρεσίες παραγωγής...',
    },
    'rental-collection': {
      en: 'Content for rental collection...',
      el: 'Περιεχόμενο για συλλογή ενοικίασης...',
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-32 bg-stone-50 text-zinc-900">
      <div className="max-w-[1400px] w-full">
        {/* Title */}
        <h2 className="mb-24 md:mb-32 text-center text-3xl md:text-5xl tracking-wide font-extralight">
          A <em className="italic">contemporary</em> creative studio
        </h2>

        {/* Two column layout */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left side - Menu with uneven alignment */}
          <div className="space-y-2 flex flex-col">
            {categories.map((category, index) => {
              const offsets = [120, 200, 150, 180, 110, 190]; // Pushed more to the right
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`block text-left transition-all duration-200 ${
                    selectedCategory === category.id || hoveredCategory === category.id
                      ? 'font-bold'
                      : ''
                  }`}
                  style={{
                    paddingLeft: `${offsets[index] + 80}px`,
                  }}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Right side - Content */}
          <div className="flex items-start pt-8 md:pt-0">
            {selectedCategory && (
              <p className="text-gray-600 leading-relaxed max-w-md">
                {content[selectedCategory][language]}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}