import { Lightbulb, Pyramid, Layers, Scissors, CheckCircle } from 'lucide-react';

export default function Concept() {
  const steps = [
    { name: "IDEIA", icon: Lightbulb },
    { name: "ANÁLISE", icon: Pyramid },
    { name: "DESENVOLVIMENTO", icon: Layers },
    { name: "PRODUÇÃO", icon: Scissors },
    { name: "RESULTADO", icon: CheckCircle }
  ];

  return (
    <section id="processo" className="bg-studio-dark text-white py-24 px-6">
      <div className="max-w-[1000px] mx-auto flex flex-col gap-16 md:gap-24">
        
        {/* Top Section */}
        <div className="w-full flex flex-col justify-center items-center text-center">
          <p className="text-2xl md:text-4xl font-serif leading-relaxed text-white max-w-3xl">
            Método, visão e conhecimento para<br className="hidden md:block"/> transformar inspiração em realidade.
          </p>
        </div>

        {/* Bottom Section (Icons) */}
        <div className="w-full flex flex-col justify-end">
          <div className="w-full h-px bg-studio-gold/30 mb-12"></div>
          <div className="flex justify-between items-center w-full">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <Icon className="w-10 h-10 md:w-14 md:h-14 text-studio-gold mb-4 md:mb-6 stroke-[1.25px]" />
                  <span className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-white/80 text-center">
                    {step.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
