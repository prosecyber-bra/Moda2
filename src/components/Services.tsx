import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { Lightbulb, Scissors, FileText, Palette, Store, Briefcase, GraduationCap, Building2 } from 'lucide-react';

const icons = [
  Lightbulb,
  Scissors,
  FileText,
  Palette,
  Briefcase,
  Store,
  Building2,
  GraduationCap
];

export default function Services() {
  const { lang } = useLanguage();
  const t = translations[lang].services;

  return (
    <section id="servicos" className="py-24 px-6 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20 text-center">
          <span className="text-studio-gold uppercase tracking-[0.25em] text-[10px] font-bold mb-4 block">
            O QUE FAZEMOS
          </span>
          <h3 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-studio-dark">
            Soluções completas para marcas de moda
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {t.list.map((service, index) => {
            const Icon = icons[index];
            return (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="mb-6 text-studio-dark">
                  <Icon className="w-12 h-12 stroke-[1px]" />
                </div>
                <h4 className="font-sans text-xs md:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 text-studio-dark leading-relaxed">
                  {service.title}
                </h4>
                <p className="text-sm md:text-[15px] text-studio-gray leading-relaxed max-w-xs">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
