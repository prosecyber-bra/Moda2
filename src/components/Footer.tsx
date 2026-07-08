import Logo from './Logo';

export default function Footer() {
  const bottomItems = [
    "FOCO EM RESULTADOS",
    "PROCESSOS ESTRUTURADOS",
    "EQUIPE ESPECIALIZADA",
    "SOLUÇÕES PERSONALIZADAS",
    "PARCERIAS DE CONFIANÇA"
  ];

  return (
    <footer className="bg-studio-dark text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 text-center flex flex-col items-center">
        <Logo className="w-16 h-16 text-studio-gold mb-6" />
        <h2 className="font-serif text-5xl md:text-6xl tracking-[0.2em] uppercase mb-2">PRISMA</h2>
        <p className="text-studio-gold text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium mb-12">
          Desenvolvimento de Produto para Moda
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-4 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/80 mb-24">
          <span>Estratégia</span> <span className="text-studio-gold">|</span>
          <span>Criatividade</span> <span className="text-studio-gold">|</span>
          <span>Técnica</span> <span className="text-studio-gold">|</span>
          <span>Inovação</span> <span className="text-studio-gold">|</span>
          <span>Resultado</span>
        </div>

        <div className="max-w-2xl text-center space-y-4 mb-24">
          <h3 className="text-lg md:text-xl font-bold font-sans">PRISMA – Desenvolvimento de Produto para Moda</h3>
          <p className="text-sm md:text-base text-white/70">Transformamos ideias em produtos prontos para produção.</p>
          <p className="text-xs text-white/50 pt-4">São Paulo, Brasil • www.prismalab.com.br</p>
        </div>
      </div>

      <div className="w-full border-t border-white/10 mt-12 bg-[#0F1115]">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-x-8 gap-y-4 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            {bottomItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8">
                <span>{item}</span>
                {idx !== bottomItems.length - 1 && (
                  <div className="hidden md:block w-3 h-3 border border-studio-gold rotate-45 transform"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
