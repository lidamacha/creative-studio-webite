import { Palette, Monitor, Compass, Video, ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Palette,
      title: t('service1'),
      description: t('service1Desc'),
      number: '01',
    },
    {
      icon: Monitor,
      title: t('service2'),
      description: t('service2Desc'),
      number: '02',
    },
    {
      icon: Compass,
      title: t('service3'),
      description: t('service3Desc'),
      number: '03',
    },
    {
      icon: Video,
      title: t('service4'),
      description: t('service4Desc'),
      number: '04',
    },
  ];

  return (
    <section className="min-h-screen flex items-center px-6 pt-32 pb-20 bg-stone-50">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-24">
          <h2 className="mb-6 text-black tracking-tight">{t('servicesTitle')}</h2>
          <div className="flex items-center gap-8">
            <div className="h-[1px] w-24 bg-black" />
            <p className="text-xl text-black/60 max-w-2xl">{t('servicesSubtitle')}</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-1 bg-black/10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-12 bg-stone-50 hover:bg-white transition-all duration-500 cursor-pointer"
              >
                {/* Number */}
                <div className="absolute top-8 right-8 text-6xl font-light text-black/5 group-hover:text-black/10 transition-colors">
                  {service.number}
                </div>

                {/* Icon */}
                <div className="mb-8 relative">
                  <div className="w-16 h-16 flex items-center justify-center">
                    <Icon 
                      size={32} 
                      className="text-black/40 group-hover:text-black transition-all duration-300 group-hover:scale-110" 
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="mb-4 text-black tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-black/60 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Arrow indicator */}
                  <div className="flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                    <span className="text-xs uppercase tracking-widest">Explore</span>
                    <ArrowUpRight 
                      size={16} 
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" 
                    />
                  </div>
                </div>

                {/* Hover line */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 pt-12 border-t border-black/10 text-center">
          <p className="text-black/60 mb-8">
            Looking for something specific? Let's discuss your project.
          </p>
          <button className="px-10 py-4 border border-black text-black hover:bg-black/10 transition-all duration-300 uppercase tracking-widest text-sm">
            Start a Conversation
          </button>
        </div>
      </div>
    </section>
  );
}