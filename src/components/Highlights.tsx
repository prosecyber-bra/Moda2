import { useLanguage } from '../context/LanguageContext';

export default function Highlights() {
  const { lang } = useLanguage();

  return (
    <section className="py-24 px-6 bg-studio-offwhite border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1 */}
          <div className="flex flex-col h-full">
            <h3 className="font-serif text-2xl md:text-3xl mb-6 text-studio-dark uppercase">
              Projetos<br/>Que contam histórias
            </h3>
            <p className="text-sm md:text-base text-studio-gray mb-10 leading-relaxed">
              Veja exemplos de coleções, fichas técnicas, estampas e desenvolvimento completo.
            </p>
            <a href="#portfolio" className="inline-block bg-studio-dark text-white px-8 py-3 text-xs md:text-[13px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft self-start mb-10">
              Ver Projetos
            </a>
            <div className="mt-auto relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&q=80&w=800" 
                alt="Projetos" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col h-full">
            <h3 className="font-serif text-2xl md:text-3xl mb-6 text-studio-dark uppercase">
              Conhecimento<br/>Que gera valor
            </h3>
            <p className="text-sm md:text-base text-studio-gray mb-10 leading-relaxed">
              Artigos, guias e conteúdos sobre moda, processos, sustentabilidade e gestão.
            </p>
            <a href="#conhecimento" className="inline-block bg-studio-dark text-white px-8 py-3 text-xs md:text-[13px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft self-start mb-10">
              Acessar Conteúdos
            </a>
            <div className="mt-auto relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800" 
                alt="Conhecimento" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col h-full">
            <h3 className="font-serif text-2xl md:text-3xl mb-6 text-studio-dark uppercase">
              Sobre o<br/>Estúdio Moda
            </h3>
            <p className="text-sm md:text-base text-studio-gray mb-10 leading-relaxed">
              Mais de 20 anos de experiência no desenvolvimento de produtos para a indústria da moda.
            </p>
            <a href="#sobre" className="inline-block bg-studio-dark text-white px-8 py-3 text-xs md:text-[13px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft self-start mb-10">
              Conheça nossa história
            </a>
            <div className="mt-auto relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551368940-272e700a0b67?auto=format&fit=crop&q=80&w=800" 
                alt="Sobre o Estúdio" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
