import { AnimatedSection } from '../ui/AnimatedSection';

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    title: "Desarrollador de Aplicación Web Comercial",
    company: "Ecofor / Ecotec (Presencial)",
    period: "Noviembre 2025 – Diciembre 2025",
    description: [
      "Desarrollo de aplicación web comercial utilizando React y TypeScript, creando componentes reutilizables y gestionando el estado de la aplicación.",
      "Integración de APIs para la obtención de información dinámica e implementación de diseño responsive.",
      "Aplicación de buenas prácticas de interfaz de usuario (UI) para mejorar la usabilidad del producto."
    ],
    technologies: ["React", "TypeScript", "APIs", "Responsive Design", "UI/UX"]
  },
  {
    id: 2,
    title: "Webmaster (Práctica Profesional)",
    company: "Inversiones Last Don SPA (Remoto)",
    period: "Agosto 2024 – Octubre 2024",
    description: [
      "Responsable de insertar datos de forma masiva en MercadoLibre y en Jumpseller para publicar los productos hacia una futura venta."
    ],
    technologies: ["MercadoLibre", "Jumpseller", "E-Commerce", "Carga Masiva"]
  },
  {
    id: 3,
    title: "Webmaster (Práctica Laboral)",
    company: "Inversiones Last Don SPA (Remoto)",
    period: "Agosto 2023 – Septiembre 2023",
    description: [
      "Responsable de insertar datos de productos en MercadoLibre para publicar los productos hacia una futura venta."
    ],
    technologies: ["MercadoLibre", "E-Commerce", "Data Entry"]
  }
];

export const Experience = () => {
  return (
    <section id="experiencia" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/30">
      <div className="container-custom">
        <AnimatedSection direction="left">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Experiencia <span className="text-gradient">Profesional</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Mi trayectoria en el mundo del desarrollo de software
            </p>
          </div>
        </AnimatedSection>

        <div className="relative">
          {/* Línea de tiempo vertical */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
          
          {experiences.map((exp, index) => (
            <AnimatedSection key={exp.id} direction={index % 2 === 0 ? 'right' : 'left'} delay={index * 0.1}>
              <div className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Círculo en la línea de tiempo */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                
                {/* Contenido */}
                <div className="flex-1 md:w-1/2 ml-12 md:ml-0">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition">
                    <div className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                      {exp.period}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">{exp.company}</p>
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <i className="fas fa-check-circle text-green-500 mt-0.5 text-xs"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Espacio vacío para el otro lado */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};