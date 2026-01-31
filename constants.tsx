
import React from 'react';
import { Github, Linkedin, Youtube, ExternalLink, Mail, MapPin } from 'lucide-react';
import { Project, SkillCategory, SocialLink } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Nocturn (Main Platform)",
    description: "Experimental digital platform exploring immersive design and dark-themed interfaces.",
    url: "https://www.nocturnlb.com/",
    tags: ["Platform", "Design", "Experimental"]
  },
  {
    title: "NewsLens",
    description: "AI-style news interface and information display platform.",
    url: "https://newslens-sage.vercel.app/",
    tags: ["AI", "News", "Interface"]
  },
  {
    title: "Findr-IO",
    description: "Search and discovery-oriented web platform.",
    url: "https://findr-io.vercel.app/",
    tags: ["Search", "Discovery", "Web"]
  },
  {
    title: "Woodwork p5.js Portfolio",
    description: "Creative coding and visual experimentation portfolio.",
    url: "https://gabriel-salem-s-woodwork-p5-js-portfolio-774838838059.us-west1.run.app/",
    tags: ["Creative Coding", "p5.js", "Visuals"]
  },
  {
    title: "VestralB",
    description: "Web platform experiment focused on interface structure and layout design.",
    url: "https://vestralb.lovable.app/",
    tags: ["Experimental", "Layout", "UX"]
  },
  {
    title: "Clip-by-Gag",
    description: "Media / clipping platform experiment.",
    url: "https://clip-by-gag.lovable.app/",
    tags: ["Media", "Video", "Clipping"]
  },
  {
    title: "Deep Scraper",
    description: "Automation / data extraction experiment and API platform.",
    url: "https://deep-scraper-96.created.app/",
    tags: ["Automation", "API", "Data"]
  },
  {
    title: "Roger A Car",
    description: "Commercial-style website project for car rentals.",
    url: "https://www.rogeracar.com/",
    tags: ["Commercial", "E-commerce"]
  },
  {
    title: "Levi de Beirut",
    description: "Brand / presentation website for specialized ventures.",
    url: "https://levidebeirut.com/",
    tags: ["Brand", "Presentation"]
  },
  {
    title: "Nocturn Sepia",
    description: "A different aesthetic take on the Nocturn ecosystem.",
    url: "https://nocturn-sepia.vercel.app/",
    tags: ["Design", "Variant"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Development",
    skills: ["JavaScript", "Python", "React", "Three.js", "HTML / CSS", "Node.js"]
  },
  {
    name: "AI / Data",
    skills: ["NLP", "Model Fine-Tuning", "Automation", "OCR Workflows"]
  },
  {
    name: "Creative Tech",
    skills: ["p5.js", "Visual Design", "Interactive Interfaces", "Experimental UX"]
  }
];

export const SOCIALS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/GabrielSalem-creator", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/gabrielsalem/", icon: "linkedin" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCe3K5knAtojoI9U5MZOyB9w", icon: "youtube" }
];
