import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <header className="relative min-h-screen pt-20 flex flex-col md:flex-row bg-studio-offwhite">
      <div className="w-full md:w-5/12 flex items-center justify-center p-8 md:p-16 lg:p-24 relative z-10">
        <div className="max-w-lg">
          <h1 
            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.1] animate-fade-in text-studio-dark"
            dangerouslySetInnerHTML={{ __html: t.title }}
          />
          <h2 className="text-xs md:text-sm font-sans uppercase tracking-[0.2em] font-bold text-studio-gold mb-6">
            Desenvolvimento de produto para moda<br/>
            Com estratégia, precisão e identidade.
          </h2>
          <p className="text-base md:text-lg text-studio-gray mb-10 leading-relaxed max-w-md">
            {t.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#servicos"
              className="w-full sm:w-auto bg-studio-dark text-white px-8 py-4 text-xs md:text-sm uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft text-center"
            >
              Conheça nossos serviços
            </a>
            <a
              href="#contato"
              className="w-full sm:w-auto border border-studio-dark text-studio-dark px-8 py-4 text-xs md:text-sm uppercase tracking-[0.2em] font-bold hover:bg-studio-dark hover:text-white transition-soft text-center"
            >
              Solicite um orçamento
            </a>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-7/12 relative min-h-[50vh] md:min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000"
          alt="Desenho técnico e tecidos"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Decorative dots */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 hidden md:flex">
          <div className="w-2 h-2 rounded-full bg-studio-gold"></div>
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white"></div>
        </div>
      </div>
    </header>
  );
}
