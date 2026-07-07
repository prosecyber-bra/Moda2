import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export default function Portfolio() {
  const { lang } = useLanguage();
  const t = translations[lang].portfolio;

  const projects = [
    {
      id: 1,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-1.jpg"
      // ou apenas cole o link de uma imagem aqui:
      image: "/foto-1.jpg", 
      title: "Coleção Cápsula Verão",
      category: "Desenvolvimento Completo"
    },
    {
      id: 2,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-2.jpg"
      image: "/foto-2.jpg",
      title: "Modelagem Alta Costura",
      category: "Modelagem Técnica"
    },
    {
      id: 3,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-3.jpg"
      image: "/foto-3.jpg",
      title: "Estamparia Exclusiva",
      category: "Design Visual"
    },
    {
      id: 4,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-4.jpg"
      image: "/foto-4.jpg",
      title: "Sustentabilidade",
      category: "Consultoria Estratégica"
    },
    {
      id: 5,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-5.jpg"
      image: "/foto-5.jpg",
      title: "Vitrine Conceitual",
      category: "Visual Merchandising"
    },
    {
      id: 6,
      // Para trocar a foto, faça o upload de uma imagem chamada "foto-6.jpg"
      image: "/foto-6.jpg",
      title: "Estruturação de Marca",
      category: "Marca Total"
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <span className="text-studio-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            {t.tag}
          </span>
          <h3 className="font-serif text-4xl mb-4">{t.title}</h3>
          <div className="h-1 w-20 bg-studio-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="relative group overflow-hidden bg-studio-offwhite h-80 cursor-pointer">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-studio-gold uppercase tracking-widest text-xs font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.category}
                </p>
                <h4 className="font-serif text-2xl text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a
            href="#contato"
            className="inline-block border border-studio-dark text-studio-dark px-10 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-studio-dark hover:text-white transition-soft"
          >
            {t.btnProject}
          </a>
        </div>
      </div>
    </section>
  );
}
