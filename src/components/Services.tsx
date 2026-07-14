import { useLanguage } from '../context/LanguageContext';
import { PenTool, Scissors, FileText, Target, Lightbulb } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'DESENVOLVIMENTO DE PRODUTO',
      description: 'Do briefing ao produto pronto para produção.',
      icon: PenTool
    },
    {
      title: 'MODELAGEM E ENGENHARIA',
      description: 'Modelagem, graduação e fichas técnicas completas.',
      icon: Scissors
    },
    {
      title: 'CONSULTORIA ESTRATÉGICA',
      description: 'Análise de coleção, custos, processos e fornecedores.',
      icon: Target
    },
    {
      title: 'INOVAÇÃO E PESQUISA',
      description: 'Materiais, tendências e soluções inovadoras.',
      icon: Lightbulb
    }
  ];

  return (
    <section id="servicos" className="py-24 px-6 bg-studio-offwhite border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="mb-6 text-studio-dark">
                  <Icon className="w-10 h-10 stroke-[1px]" />
                </div>
                <h4 className="font-sans text-[11px] md:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 text-studio-dark leading-relaxed">
                  {service.title}
                </h4>
                <p className="text-sm md:text-[14px] text-studio-gray leading-relaxed max-w-[250px]">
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
