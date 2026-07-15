import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="group border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:border-gray-400 dark:hover:border-gray-600 transition-all">
      <div className="mb-4">
        <i className={`${project.icon} text-2xl text-gray-700 dark:text-gray-300`}></i>
      </div>
      <h3 className="text-xl font-semibold mb-2 tracking-tight">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.slice(0, 3).map((tech) => (
          <span key={tech} className="text-xs text-gray-500 dark:text-gray-500">
            {tech}
          </span>
        ))}
        {project.techStack.length > 3 && (
          <span className="text-xs text-gray-400">+{project.techStack.length - 3}</span>
        )}
      </div>
      <div className="flex gap-4">
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium inline-flex items-center gap-1 group/link text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
        >
          GitHub
          <span className="group-hover/link:translate-x-0.5 transition">→</span>
        </a>
        {project.demoUrl && (
          <a 
            href={project.demoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium inline-flex items-center gap-1 group/link text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition"
          >
            Ver Demo
            <span className="group-hover/link:translate-x-0.5 transition">→</span>
          </a>
        )}
      </div>
    </div>
  );
};