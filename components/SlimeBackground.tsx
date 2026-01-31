
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const SlimeBackground: React.FC = () => {
  const blobs = useMemo(() => [
    { color: '#3b0a57', size: 'w-96 h-96', top: '10%', left: '15%', duration: 45 },
    { color: '#1f6bff', size: 'w-[30rem] h-[30rem]', top: '40%', left: '60%', duration: 55 },
    { color: '#ff00c8', size: 'w-80 h-80', top: '70%', left: '20%', duration: 40 },
    { color: '#00f0ff', size: 'w-64 h-64', top: '20%', left: '70%', duration: 50 },
  ], []);

  return (
    <div className="fixed inset-0 -z-10 bg-[#050508] overflow-hidden">
      {/* Base Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#120a1f] to-[#000000] opacity-80" />

      {/* SVG Gooey Filter */}
      <svg className="hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Animated Blobs */}
      <div className="absolute inset-0 filter blur-[80px] opacity-40 mix-blend-screen pointer-events-none" style={{ filter: 'url(#goo)' }}>
        {blobs.map((blob, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${blob.size}`}
            style={{
              backgroundColor: blob.color,
              top: blob.top,
              left: blob.left,
            }}
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -100, 50, 0],
              scale: [1, 1.2, 0.9, 1],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: blob.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`p-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
      
      {/* Subtle Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};

export default SlimeBackground;
