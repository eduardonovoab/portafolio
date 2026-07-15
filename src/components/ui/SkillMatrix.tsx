import { AnimatedSection } from './AnimatedSection';

interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
  color: string;
}

const skills: Skill[] = [
  { name: "React/Next.js", level: 90, icon: "fa-brands fa-react", color: "bg-cyan-500" },
  { name: "TypeScript", level: 85, icon: "fa-brands fa-js", color: "bg-blue-600" },
  { name: "Node.js", level: 80, icon: "fa-brands fa-node", color: "bg-green-500" },
  { name: "Python", level: 75, icon: "fa-brands fa-python", color: "bg-yellow-500" },
  { name: "Docker", level: 70, icon: "fa-brands fa-docker", color: "bg-blue-400" },
  { name: "Git/GitHub", level: 85, icon: "fa-brands fa-github", color: "bg-gray-600" },
  { name: "Tailwind CSS", level: 90, icon: "fa-brands fa-css3", color: "bg-teal-500" },
  { name: "MongoDB", level: 75, icon: "fas fa-database", color: "bg-green-600" },
];

export const SkillMatrix = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {skills.map((skill, index) => (
        <AnimatedSection key={skill.name} direction="up" delay={index * 0.05}>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <i className={`${skill.icon} text-lg`}></i>
                <span className="font-medium">{skill.name}</span>
              </div>
              <span className="text-sm text-gray-500">{skill.level}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: `${skill.level}%` }}
              >
                <div className="h-full w-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
};