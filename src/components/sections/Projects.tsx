import { projects } from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { AnimatedSection } from '../ui/AnimatedSection';

export const Projects = () => {
  return (
    <section id="proyectos" className="py-24 px-6">
      <div className="container-custom">
        <AnimatedSection direction="left">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Proyectos
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Algunos de mis trabajos más recientes
            </p>
          </div>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} direction="up" delay={index * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};