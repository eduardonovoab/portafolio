import { AnimatedSection } from '../ui/AnimatedSection';
import { SkillMatrix } from '../ui/SkillMatrix';

export const About = () => {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-gray-50/50 dark:bg-gray-900/10">
      <div className="container-custom">
        <AnimatedSection direction="left">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Sobre <span className="text-gradient">Mí</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Conoce más sobre mi trayectoria, enfoque y habilidades principales
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Biografía */}
          <div className="md:col-span-6 space-y-6">
            <AnimatedSection direction="right" delay={0.1}>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                ¿Quién soy?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                Soy Ingeniero en Informática enfocado en el desarrollo de aplicaciones web full-stack modernas. Me apasiona construir soluciones eficientes, escalables y con una gran atención al detalle en el diseño y la experiencia de usuario (UX).
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                Mi enfoque técnico se centra en el ecosistema de JavaScript y TypeScript, utilizando frameworks modernos como React y Next.js para el frontend, y tecnologías como Node.js y bases de datos relacionales y no relacionales para el desarrollo de backend duradero.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                Además de programar, valoro el trabajo colaborativo, la integración de flujos de automatización (CI/CD) y el aprendizaje constante de nuevas arquitecturas de software para resolver problemas de negocio de forma óptima.
              </p>
            </AnimatedSection>
          </div>

          {/* Habilidades (Skill Matrix) */}
          <div className="md:col-span-6 space-y-6">
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-bold tracking-tight mb-6">
                Mis Habilidades
              </h3>
              <SkillMatrix />
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};
