import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="min-h-screen flex items-center px-6 pt-32 pb-20 bg-stone-50">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-20">
          <h2 className="mb-6 text-black tracking-tight">{t('contactTitle')}</h2>
          <div className="h-[1px] w-24 bg-black" />
        </div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Side - Info */}
          <div className="space-y-16">
            {/* Introduction */}
            <div>
              <p className="text-2xl leading-relaxed text-black/80">
                {t('contactSubtitle')}
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  <Mail size={18} className="text-black/40" />
                  <span className="uppercase text-xs tracking-widest text-black/40">{t('contactEmail')}</span>
                </div>
                <a href="mailto:hello@theshapeshifters.studio" className="text-xl text-black group-hover:text-black/60 transition-colors">
                  hello@theshapeshifters.studio
                </a>
              </div>

              <div className="group cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  <Phone size={18} className="text-black/40" />
                  <span className="uppercase text-xs tracking-widest text-black/40">{t('contactPhone')}</span>
                </div>
                <a href="tel:+302101234567" className="text-xl text-black group-hover:text-black/60 transition-colors">
                  +30 210 123 4567
                </a>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={18} className="text-black/40" />
                  <span className="uppercase text-xs tracking-widest text-black/40">{t('contactLocation')}</span>
                </div>
                <p className="text-xl text-black">Athens, Greece</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-black/10">
              <p className="uppercase text-xs tracking-widest text-black/40 mb-6">Follow Us</p>
              <div className="flex gap-6">
                <a 
                  href="#" 
                  className="w-12 h-12 border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:pl-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    placeholder={t('nameField')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-4 bg-transparent border-b border-black/20 text-black placeholder:text-zinc-400 focus:border-black focus:outline-none transition-colors"
                  />
                </div>
                <div className="relative group">
                  <input
                    type="email"
                    name="email"
                    placeholder={t('emailField')}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-4 bg-transparent border-b border-black/20 text-black placeholder:text-zinc-400 focus:border-black focus:outline-none transition-colors"
                  />
                </div>
                <div className="relative group">
                  <textarea
                    name="message"
                    placeholder={t('messageField')}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-0 py-4 bg-transparent border-b border-black/20 text-black placeholder:text-zinc-400 focus:border-black focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group px-12 py-5 border border-black text-black hover:bg-black/10 transition-all duration-300 uppercase tracking-widest text-sm flex items-center gap-3"
              >
                {t('sendButton')}
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-32 pt-12 border-t border-black/10">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-sm">
            <p className="text-black/40">© 2025 The Shapeshifters. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
}