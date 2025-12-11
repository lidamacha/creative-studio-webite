import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './LanguageContext';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import realImage1 from 'figma:asset/15e2bd7f4285c898f0f1fc1c0e053aa4ad2def39.png';
import realImage2 from 'figma:asset/59dd7285440c7f8812ebc375b4d1b25c06f05643.png';
import realImage3 from 'figma:asset/6f1cb78d44e6a0e574ad93b2f872216396f06d27.png';
import realImage4 from 'figma:asset/ad33740d3850640af4883c451423091f220484f7.png';
import realImage5 from 'figma:asset/cd58ff34d4a892c16d7d90c6e48ccee6736700b1.png';
import realImage6 from 'figma:asset/75f1913c2c0ed3dfc2c8e90ecea89d53c84f588c.png';
import realImage7 from 'figma:asset/f38fb60e5f9121628a0bd1f1bbf16d0964966580.png';
import realImage8 from 'figma:asset/1539c812834f55c2009ca47fbca4b23bf94e090a.png';
import realImage9 from 'figma:asset/c2b864b91572a35fc02c37b444879354d6513b6a.png';
import realImage10 from 'figma:asset/8f5eb0a650f09507532aa03b20d13e3fbba41ccc.png';
import realImage11 from 'figma:asset/c7dc17622fd1a23079d025770dae28903be199a0.png';
import realImage12 from 'figma:asset/d4619bb858189961455dba6fb4cf1289dc14cd7d.png';
import realImage13 from 'figma:asset/a079306d276bb9c1c7111cd59272a342b293c5cb.png';
import realImage14 from 'figma:asset/25315c5e4723c0a9330e077d64fd74926d88113e.png';

// Define different aspect ratios for variety
// Strategy: Most images are regular size, with occasional special sizes distributed to avoid gaps
const aspectRatios = [
  { width: 600, height: 800, label: 'portrait' },      // Portrait
  { width: 800, height: 600, label: 'landscape' },     // Landscape
  { width: 600, height: 600, label: 'square' },        // Small square
  { width: 800, height: 800, label: 'large-square' },  // Large square (2x2)
  { width: 600, height: 1000, label: 'tall' },         // Tall portrait
  { width: 800, height: 600, label: 'landscape' },     // Landscape
  { width: 600, height: 600, label: 'square' },        // Small square
  { width: 600, height: 800, label: 'portrait' },      // Portrait
];

// Define project details
const projectDetails = [
  {
    id: 1,
    title: { en: 'Urban Metamorphosis', el: 'Αστική Μεταμόρφωση' },
    description: { 
      en: 'A groundbreaking installation exploring the transformation of urban spaces through interactive light and sound. This project merges technology with art to create immersive experiences that challenge perceptions of modern cityscapes.',
      el: 'Μια πρωτοποριακή εγκατάσταση που εξερευνά τον μετασχηματισμό των αστικών χώρων μέσω διαδραστικού φωτός και ήχου. Αυτό το έργο συνδυάζει την τεχνολογία με την τέχνη για να δημιουργήσει immersive εμπειρίες που αμφισβητούν τις αντιλήψεις των σύγχρονων αστικών τοπίων.'
    },
    client: 'Athens Design Week',
    year: '2024'
  },
  {
    id: 2,
    title: { en: 'Fluid Geometry', el: 'Ρευστή Γεωμετρία' },
    description: { 
      en: 'An exploration of organic forms meeting mathematical precision. This commission piece combines traditional craftsmanship with cutting-edge digital fabrication techniques.',
      el: 'Μια εξερεύνηση των οργανικών μορφών που συναντούν μαθηματική ακρίβεια. Αυτό το έργο προμήθειας συνδυάζει την παραδοσιακή χειροτεχνία με τις πιο σύγχρονες τεχνικές ψηφιακής κατασκευής.'
    },
    client: 'Private Collection',
    year: '2023'
  },
  {
    id: 3,
    title: { en: 'Digital Echoes', el: 'Ψηφιακές Ηχώ' },
    description: { 
      en: 'A multi-sensory experience that bridges the gap between physical and digital realms. Using projection mapping and responsive technology, this installation creates a dialogue between visitor and environment.',
      el: 'Μια πολυαισθητηριακή εμπειρία που γεφυρώνει το χάσμα μεταξύ φυσικών και ψηφιακών σφαιρών. Χρησιμοποιώντας projection mapping και responsive τεχνολογία, αυτή η εγκατάσταση δημιουργεί έναν διάλογο μεταξύ επισκέπτη και περιβάλλοντος.'
    },
    client: 'Biennale Exhibition',
    year: '2024'
  },
  {
    id: 4,
    title: { en: 'Sculptural Narratives', el: 'Γλυπτικές Αφηγήσεις' },
    description: { 
      en: 'A series of large-scale sculptures that tell stories through form and materiality. Each piece is designed to interact with its environment, creating unique experiences throughout the day.',
      el: 'Μια σειρά μεγάλης κλίμακας γλυπτών που αφηγούνται ιστορίες μέσω της μορφής και της υλικότητας. Κάθε κομμάτι έχει σχεδιαστεί για να αλληλεπιδρά με το περιβάλλον του, δημιουργώντας μοναδικές εμπειρίες όλη την ημέρα.'
    },
    client: 'Public Art Commission',
    year: '2023'
  },
  {
    id: 5,
    title: { en: 'Temporal Spaces', el: 'Χρονικοί Χώροι' },
    description: { 
      en: 'An investigation into the relationship between time and space through kinetic installations. This project uses movement and light to create ever-changing environments.',
      el: 'Μια έρευνα στη σχέση μεταξύ χρόνου και χώρου μέσω κινητικών εγκαταστάσεων. Αυτό το έργο χρησιμοποιεί την κίνηση και το φως για να δημιουργήσει περιβάλλοντα που αλλάζουν συνεχώς.'
    },
    client: 'Museum of Contemporary Art',
    year: '2024'
  },
  {
    id: 6,
    title: { en: 'Material Dialogues', el: 'Υλικοί Διάλογοι' },
    description: { 
      en: 'Exploring the conversation between traditional and innovative materials. This collection showcases the potential of combining heritage techniques with modern technology.',
      el: 'Εξερευνώντας τη συνομιλία μεταξύ παραδοσιακών και καινοτόμων υλικών. Αυτή η συλλογή αναδεικνύει τη δυναμική του συνδυασμού τεχνικών κληρονομιάς με τη σύγχρονη τεχνολογία.'
    },
    client: 'Design Gallery',
    year: '2023'
  },
  {
    id: 7,
    title: { en: 'Light Studies', el: 'Μελέτες Φωτός' },
    description: { 
      en: 'A research-based project examining how light transforms perception and mood. Through a series of installations, we explore the psychological and aesthetic impact of illumination.',
      el: 'Ένα ερευνητικό έργο που εξετάζει πώς το φως μεταμορφώνει την αντίληψη και τη διάθεση. Μέσα από μια σειρά εγκαταστάσεων, εξερευνούμε τον ψυχολογικό και αισθητικό αντίκτυπο του φωτισμού.'
    },
    client: 'Light Festival',
    year: '2024'
  },
  {
    id: 8,
    title: { en: 'Architectural Interventions', el: 'Αρχιτεκτονικές Παρεμβάσεις' },
    description: { 
      en: 'Site-specific installations that respond to and enhance existing architectural contexts. These works create new relationships between buildings and their inhabitants.',
      el: 'Εγκαταστάσεις ειδικά σχεδιασμένες για χώρους που ανταποκρίνονται και ενισχύουν υπάρχοντα αρχιτεκτονικά πλαίσια. Αυτά τα έργα δημιουργον νέες σχέσεις μεταξύ κτιρίων και κατοίκων το.'
    },
    client: 'Architecture Firm',
    year: '2023'
  }
];

// Map gallery images to projects (multiple images per project)
const galleryToProjectMap = [
  1, 1, 2, 3, 1, 4, 2, 5,  // First 8 images
  3, 6, 4, 7, 5, 8, 6, 1,  // Images 9-16
  7, 2, 8, 3, 1, 4, 5, 2,  // Images 17-24
  6, 3, 7, 8, 4, 1, 5, 6,  // Images 25-32
  2, 7, 3, 8, 1, 4, 6, 5,  // Images 33-40
  7, 2, 8, 1, 3, 5, 4, 6,  // Images 41-48
  8, 1, 2, 7, 3, 4, 6, 5,  // Images 49-56
  1, 8, 2, 3, 7, 4, 5, 6   // Images 57-64
];

// Generate gallery with 64 projects for better coverage
// Some items will be videos instead of images
const projects = Array.from({ length: 64 }, (_, i) => {
  const seed = 1000 + i;
  const ratio = aspectRatios[i % aspectRatios.length];
  const projectId = galleryToProjectMap[i];
  
  // Every 7th item is a video (distributed throughout)
  const isVideo = (i + 1) % 7 === 0;
  
  // Different video URLs for variety - replace with your actual video files
  // Using "ForBigger" series which are short, bright promotional videos
  const videoUrls = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4'
  ];
  
  const videoIndex = Math.floor(i / 7) % videoUrls.length;
  
  // Use real images at various positions
  let actualImage = `https://picsum.photos/seed/${seed}/${ratio.width}/${ratio.height}`;
  let actualType = isVideo ? 'video' : 'image';
  let actualRatio = ratio.label;
  
  // Position 1: User's Dropbox video (landscape)
  if (i === 0) {
    actualImage = 'https://www.dropbox.com/scl/fi/t2m1gezoo31wmihfloaas/theshapeshifters_cinematic_hyper-photorealistic_minimal_-ar__42a14db8-2126-44c8-b6a7-71baa50dd3de_1.mp4?rlkey=oahpzasclmvha3994vskq264g&st=970dkn7v&dl=1';
    actualType = 'video';
    actualRatio = 'landscape';
  }
  
  // Position 5: User's second Dropbox video (tall - 2 rows)
  if (i === 4) {
    actualImage = 'https://www.dropbox.com/scl/fi/mn88dodig4pm4e93bkpc1/theshapeshifters_httpss.mj.runCWeL-oSFMmU_slow_360_-ar_17125_3961f16c-81d1-4864-977f-a3aa9262e957_0.mp4?rlkey=sqohauvfdywvcf3we7sbdj7ao&st=40ogumly&dl=1';
    actualType = 'video';
    actualRatio = 'tall';
  }
  
  // Position 8: User's third Dropbox video (landscape)
  if (i === 7) {
    actualImage = 'https://www.dropbox.com/scl/fi/7o4kql348v04h4wg6rbyo/theshapeshifters_httpss.mj.run96JdY5yWOjo_leaves_move_slowly__1d17ac82-823a-4a0b-ba16-fa7ad103c320_2.mp4?rlkey=zh5um1s9fpt5scgvdj86hrcdq&st=k49za7mk&dl=1';
    actualType = 'video';
    actualRatio = 'landscape';
  }
  
  if (i === 19) {
    actualImage = realImage1;
    actualType = 'image';
    actualRatio = 'tall';
  }
  
  // Position 35: User's fourth Dropbox video (large-square - 2x2 grid, maximum impact)
  if (i === 34) {
    actualImage = 'https://www.dropbox.com/scl/fi/t2kgk0yl4biezr2v0fg9j/theshapeshifters_httpss.mj.runb6TyEeLYk0o_slow_cinematic_pan__ba2d8a85-a35f-4281-a6d5-2bfe103ce1b0_0.mp4?rlkey=k5ad3wklvb3cvz2u71s08auac&st=czdx05cb&dl=1';
    actualType = 'video';
    actualRatio = 'large-square';
  }
  
  if (i === 49) {
    actualImage = realImage3;
    actualType = 'image';
    actualRatio = 'tall';
  }
  
  // Position 50: User's fifth Dropbox video (tall - 2 rows)
  if (i === 50) {
    actualImage = 'https://www.dropbox.com/scl/fi/ntosx28iwxjsjmbnlg7h3/theshapeshifters_httpss.mj.runNDXkeATA3XM_ultra-realistic_mac_98e593fa-b2e5-495c-af84-df15973e7c68_0.mp4?rlkey=xr3kjp87rvz30hwuij4q0hoov&st=kkmyw6hx&dl=1';
    actualType = 'video';
    actualRatio = 'tall';
  }
  
  if (i === 54) {
    actualImage = realImage4;
    actualType = 'image';
    actualRatio = 'landscape';
  }
  
  if (i === 59) {
    actualImage = realImage5;
    actualType = 'image';
    actualRatio = 'square';
  }
  
  if (i === 63) {
    actualImage = realImage6;
    actualType = 'image';
    actualRatio = 'landscape';
  }
  
  if (i === 64) {
    actualImage = realImage7;
    actualType = 'image';
    actualRatio = 'portrait';
  }
  
  if (i === 11) {
    actualImage = realImage8;
    actualType = 'image';
    actualRatio = 'tall';
  }
  
  if (i === 26) {
    actualImage = realImage11;
    actualType = 'image';
    actualRatio = 'portrait';
  }
  
  if (i === 44) {
    actualImage = realImage10;
    actualType = 'image';
    actualRatio = 'tall';
  }
  
  if (i === 55) {
    actualImage = realImage12;
    actualType = 'image';
    actualRatio = 'tall';
  }
  
  if (i === 60) {
    actualImage = realImage13;
    actualType = 'image';
    actualRatio = 'landscape';
  }
  
  if (i === 10) {
    actualImage = realImage14;
    actualType = 'image';
    actualRatio = 'square';
  }
  
  return {
    id: i + 1,
    projectId: projectId,
    title: `Project ${i + 1}`,
    image: actualImage,
    video: (i === 0 || i === 4 || i === 7 || i === 34 || i === 49) ? actualImage : videoUrls[videoIndex],
    aspectRatio: actualRatio,
    type: actualType,
  };
});

export function Projects() {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const currentProject = selectedProject ? projectDetails.find(p => p.id === selectedProject) : null;

  return (
    <section className="min-h-screen bg-stone-50">
      <div className="pt-32">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 auto-rows-[250px] md:auto-rows-[300px]" style={{ gridAutoFlow: 'dense' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project.projectId)}
              className={`group relative overflow-hidden bg-zinc-900 cursor-pointer ${
                project.aspectRatio === 'large-square' ? 'col-span-2 row-span-2' : ''
              } ${
                project.aspectRatio === 'tall' ? 'row-span-2' : ''
              }`}
            >
              {project.type === 'video' ? (
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  style={{ pointerEvents: 'none' }}
                />
              ) : (
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                />
              )}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Popup Modal - Rendered via Portal */}
      {currentProject && createPortal(
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '120px',
            paddingLeft: '24px',
            paddingRight: '24px'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white p-8 md:p-12 relative overflow-auto" 
            style={{ 
              width: '80vw', 
              height: '80vh',
              maxWidth: '80vw',
              maxHeight: '80vh'
            }} 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 px-4 py-2 hover:opacity-50 hover:scale-105 transition-all duration-300 uppercase tracking-wide text-sm"
              aria-label="Close"
            >
              CLOSE
            </button>

            {/* Content */}
            <div className="pr-12">
              <h3 className="mb-6">{currentProject.title[language]}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {currentProject.description[language]}
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p><span className="font-medium">Client:</span> {currentProject.client}</p>
                <p><span className="font-medium">Year:</span> {currentProject.year}</p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}