import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function Process() {
  const { lang } = useLanguage();
  const t = translations[lang].process;

  return (
    <section id="processo" className="py-24 bg-studio-dark text-white relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-24">
          <h3 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-white mb-4">
            NOSSO PROCESSO
          </h3>
          <p className="text-studio-gray uppercase tracking-[0.2em] text-[10px] font-bold">
            METODOLOGIA QUE TRANSFORMA IDEIAS EM RESULTADOS
          </p>
        </div>

        <div className="relative">
          {/* Horizontal connecting line for desktop */}
          <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-[1px] bg-studio-gold/30"></div>
          
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12">
            {t.steps.map((item, index) => (
              <div key={index} className="text-center group relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border border-studio-gold bg-studio-dark text-studio-gold flex items-center justify-center mb-8 group-hover:bg-studio-gold group-hover:text-studio-dark transition-soft text-base md:text-lg font-serif">
                  {index + 1}
                </div>
                <h5 className="font-sans text-xs md:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 text-white">
                  {item.title}
                </h5>
                <p className="text-[13px] md:text-sm text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
