import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="bg-studio-dark py-12 border-t border-white/10 text-white">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="mb-8 md:mb-0">
          <a href="#" className="font-serif text-xl font-bold tracking-widest flex flex-col uppercase">
            <div className="flex space-x-2 justify-center md:justify-start">
              <span>ESTÚDIO</span>
              <span className="text-studio-gold">MODA</span>
            </div>
            <span className="text-[0.45rem] tracking-[0.3em] font-sans text-gray-400 mt-1">Desenvolvimento de Produto</span>
          </a>
          <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">© {new Date().getFullYear()} Estúdio Moda. {t.rights}</p>
        </div>
        
        <div className="flex space-x-8 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
          <a href="#" className="hover:text-studio-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-studio-gold transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-studio-gold transition-colors">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}
