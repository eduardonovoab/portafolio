export interface Project {
  id: string;
  title: string;
  description: string;
  icon: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  year: number;
  featured?: boolean;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  color: string;
  username: string;
}