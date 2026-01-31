
import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, href, variant = 'primary', className = '' }) => {
  const baseStyles = "relative px-6 py-3 rounded-full font-medium transition-all duration-500 overflow-hidden flex items-center justify-center gap-2 group";
  
  const variants = {
    primary: "bg-[#1f6bff]/10 border border-[#1f6bff]/30 text-white hover:border-[#00f0ff] hover:shadow-[0_0_20px_rgba(31,107,255,0.4)]",
    secondary: "bg-[#3b0a57]/10 border border-[#3b0a57]/30 text-white hover:border-[#ff00c8] hover:shadow-[0_0_20px_rgba(255,0,200,0.3)]",
  };

  const Component = href ? 'a' : 'button';

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-block ${className}`}
    >
      <Component
        href={href}
        onClick={onClick}
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${baseStyles} ${variants[variant]}`}
      >
        {/* Slime Surface Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
        
        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)]" />
        
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Component>
    </motion.div>
  );
};

export default Button;
