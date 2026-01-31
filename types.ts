
export interface Project {
  title: string;
  description: string;
  url: string;
  category?: string;
  tags?: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
