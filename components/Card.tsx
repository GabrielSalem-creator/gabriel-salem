
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Project } from '../types';
import Button from './Button';

interface CardProps {
  project: Project;
  index: number;
}

const Card: React.FC<CardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-[#3b0a57] to-[#1f6bff] rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500" />
      
      <div className="relative bg-[#050508]/40 backdrop-blur-xl border border-white/5 p-6 rounded-2xl h-full flex flex-col justify-between overflow-hidden">
        {/* Glossy highlight stripe */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags?.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-widest text-cyan-400/70 border border-cyan-400/20 px-2 py-0.5 rounded-full bg-cyan-400/5">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        <div className="relative z-10">
          <Button href={project.url} className="w-full">
            Visit Project <ExternalLink size={14} />
          </Button>
        </div>
        
        {/* Animated slime pulse */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#1f6bff]/10 rounded-full blur-2xl group-hover:bg-[#ff00c8]/20 transition-all duration-700 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default Card;
