import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <header className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000"
          alt="Atelier PRISMA"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-studio-dark/20 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-studio-dark/80 via-studio-dark/20 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6">
        <div className="max-w-2xl">
          <h1 
            className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] animate-fade-in text-white tracking-wide uppercase"
            dangerouslySetInnerHTML={{ __html: t.title }}
          />
          <p 
            className="text-base md:text-lg text-white/80 mb-10 leading-relaxed max-w-md font-sans"
            dangerouslySetInnerHTML={{ __html: t.subtitle }}
          />
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#metodo"
              className="w-full sm:w-auto border border-studio-gold text-studio-gold px-8 py-4 text-xs md:text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold hover:text-white transition-soft text-center"
            >
              Conheça nosso método
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
