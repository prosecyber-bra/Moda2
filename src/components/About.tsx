import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="text-studio-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
          {t.tag}
        </span>
        <h2 className="font-serif text-3xl md:text-5xl leading-snug">
          {t.text}
        </h2>
      </div>
    </section>
  );
}
