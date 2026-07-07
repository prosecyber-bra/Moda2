import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);

  const translations = {
    PT: { about: 'Sobre', services: 'Serviços', process: 'Processo', quote: 'Orçamento', reqQuote: 'Solicitar Orçamento', projects: 'Projetos', knowledge: 'Conhecimento' },
    EN: { about: 'About', services: 'Services', process: 'Process', quote: 'Quote', reqQuote: 'Request Quote', projects: 'Projects', knowledge: 'Knowledge' },
    ES: { about: 'Nosotros', services: 'Servicios', process: 'Proceso', quote: 'Presupuesto', reqQuote: 'Solicitar Presupuesto', projects: 'Proyectos', knowledge: 'Conocimiento' }
  };

  const t = translations[lang as keyof typeof translations];

  return (
    <nav className="fixed w-full z-50 glass-nav text-white">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-bold tracking-widest flex flex-col uppercase">
          <div className="flex space-x-2">
            <span>ESTÚDIO</span>
            <span className="text-studio-gold">MODA</span>
          </div>
          <span className="text-[0.55rem] md:text-[0.6rem] tracking-[0.3em] font-sans text-gray-400 mt-1">Desenvolvimento de Produto</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-xs uppercase tracking-[0.2em] font-medium">
          <div className="flex items-center space-x-8">
            <a href="#sobre" className="hover:text-studio-gold transition-colors">{t.about}</a>
            <a href="#servicos" className="hover:text-studio-gold transition-colors">{t.services}</a>
            <a href="#processo" className="hover:text-studio-gold transition-colors">{t.process}</a>
            <a href="#portfolio" className="hover:text-studio-gold transition-colors">{t.projects}</a>
            <a href="#contato" className="hover:text-studio-gold transition-colors">Contato</a>
          </div>

          {/* Language Switcher Desktop Dropdown */}
          <div className="flex items-center space-x-2 border-l border-white/20 pl-6 ml-2">
            <Globe className="w-4 h-4 text-gray-400 mr-1 shrink-0" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent text-gray-300 hover:text-white border border-white/10 hover:border-white/30 rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider focus:outline-none cursor-pointer"
            >
              <option value="PT" className="bg-studio-dark text-white">PT</option>
              <option value="EN" className="bg-studio-dark text-white">EN</option>
              <option value="ES" className="bg-studio-dark text-white">ES</option>
            </select>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="lg:hidden text-white focus:outline-none cursor-pointer">
          {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden bg-studio-dark absolute w-full h-screen p-8 flex flex-col space-y-6 text-xl font-serif border-t border-white/10">
          <a href="#sobre" onClick={toggleMenu}>{t.about}</a>
          <a href="#servicos" onClick={toggleMenu}>{t.services}</a>
          <a href="#processo" onClick={toggleMenu}>{t.process}</a>
          <a href="#portfolio" onClick={toggleMenu}>{t.projects}</a>
          <a href="#contato" onClick={toggleMenu}>Contato</a>
          
          {/* Language Switcher Mobile Dropdown */}
          <div className="flex items-center space-x-3 pt-6 border-t border-white/10 mt-4 text-xs font-sans uppercase tracking-widest font-medium">
            <Globe className="w-5 h-5 text-gray-400 mr-1 shrink-0" />
            <select
              value={lang}
              onChange={(e) => {
                setLang(e.target.value as Language);
                toggleMenu();
              }}
              className="bg-studio-dark text-gray-300 border border-white/20 rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wider focus:outline-none cursor-pointer"
            >
              <option value="PT" className="bg-studio-dark text-white">PT</option>
              <option value="EN" className="bg-studio-dark text-white">EN</option>
              <option value="ES" className="bg-studio-dark text-white">ES</option>
            </select>
          </div>
        </div>
      )}
    </nav>
  );
}
