import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

const testimonials = [
  {
    name: 'Maria Fernanda',
    role: 'Fundadora de Marca de Luxo',
    text: 'A parceria com o Estúdio de Moda foi fundamental para o lançamento da nossa nova coleção. A precisão na modelagem e a ficha técnica impecável otimizaram nossa produção em 30%.',
  },
  {
    name: 'Carlos Eduardo',
    role: 'Diretor Criativo',
    text: 'As estampas exclusivas desenvolvidas pela equipe trouxeram uma identidade única para nossas peças. Profissionalismo, sensibilidade estética e criatividade em cada etapa do processo.',
  },
  {
    name: 'Juliana Costa',
    role: 'Empreendedora',
    text: 'Graças à consultoria estratégica, conseguimos reposicionar nossa marca no mercado e ajustar nossa precificação com segurança. O acompanhamento foi essencial para o nosso sucesso.',
  },
];

export default function Testimonials() {
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <span className="text-studio-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            {t.tag}
          </span>
          <h3 className="font-serif text-4xl mb-4">{t.title}</h3>
          <div className="h-1 w-20 bg-studio-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-studio-offwhite p-8 border border-gray-100 transition-soft hover:shadow-lg flex flex-col">
              <div className="flex gap-1 mb-6 text-studio-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-studio-gray leading-relaxed mb-8 flex-grow italic">
                "{testimonial.text}"
              </p>
              <div>
                <h5 className="font-serif font-bold text-lg">{testimonial.name}</h5>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
