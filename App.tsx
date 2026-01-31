
import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Github, Linkedin, Youtube, Mail, MapPin, ArrowDown, ChevronRight, Globe, Layers, Zap, Phone } from 'lucide-react';
import SlimeBackground from './components/SlimeBackground';
import Button from './components/Button';
import Card from './components/Card';
import { PROJECTS, SKILLS, SOCIALS } from './constants';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen">
      <SlimeBackground />
      
      {/* Custom Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff00c8] via-[#1f6bff] to-[#00f0ff] z-50 origin-left" style={{ scaleX }} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 text-center max-w-4xl"
        >
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f6bff]/10 border border-[#1f6bff]/20 text-[#00f0ff] text-xs uppercase tracking-[0.2em] mb-6"
          >
            <Zap size={12} className="fill-current" /> Creative Technologist
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
            Gabriel Salem
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            I design, code, and experiment with <span className="text-white">intelligent systems</span>, <span className="text-white">interactive platforms</span>, and <span className="text-[#00f0ff]">digital experiences</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => scrollToSection('projects')}>View Creations</Button>
            <Button variant="secondary" onClick={() => scrollToSection('about')}>
              About Me
            </Button>
          </div>
        </motion.div>

        {/* Hero Slime Blob Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3b0a57]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <ArrowDown size={24} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
              <div className="w-12 h-1 bg-[#ff00c8] rounded-full" /> Digital Alchemy
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I am a developer focused on building <span className="text-white">intelligent applications</span>, experimental platforms, and creative digital tools.
              </p>
              <p>
                My work spans AI systems, web platforms, interactive design, and automation tools. I focus on creating functional products while exploring futuristic interfaces and intelligent workflows.
              </p>
              <div className="pt-6 flex gap-6">
                <div className="flex flex-col">
                  <span className="text-white font-bold text-2xl">10+</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Live Projects</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-2xl">AI</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Focused Architect</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-2xl">LB</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Based Creative</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Visual Glass Representation of Slime Panel */}
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-3xl flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1f6bff]/5 to-transparent" />
              <div className="text-6xl md:text-8xl font-black text-white/5 absolute -bottom-10 -right-10 pointer-events-none select-none uppercase italic">
                SALEM
              </div>
              <div className="relative z-10 p-12 text-center">
                 <Layers size={64} className="mx-auto mb-6 text-[#1f6bff] group-hover:text-[#00f0ff] transition-colors duration-500" />
                 <h3 className="text-2xl font-bold text-white mb-2">Architecting the Void</h3>
                 <p className="text-gray-500 text-sm">Where code meets intelligence</p>
              </div>
              
              {/* Animated Floating Glow */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[40px] border-transparent border-t-[#3b0a57]/5 rounded-full pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-4"
          >
            Curated Creations
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-[#1f6bff] to-[#00f0ff] mx-auto rounded-full mb-6"
          />
          <p className="text-gray-500 max-w-xl mx-auto">
            A selection of platforms, experiments, and digital infrastructures built to challenge existing UI paradigms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <Card key={project.title} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-[#120a1f]/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {SKILLS.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl relative group"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#1f6bff] rounded-b-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <h3 className="text-2xl font-bold text-white mb-8 text-center">{cat.name}</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm hover:border-[#1f6bff] hover:text-[#00f0ff] transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-[#050508]/40 border border-white/10 backdrop-blur-2xl rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Synthesize</h2>
            <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
              Open to collaborations, research projects, and creative technology ventures. Reach out if you want to build the future together.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <Button href="mailto:gabriel.salem2008@outlook.com" className="gap-3">
                <Mail size={18} /> gabriel.salem2008@outlook.com
              </Button>
              <Button href="tel:+96171831770" variant="secondary" className="gap-3">
                <Phone size={18} /> +961 71 831 770
              </Button>
              <Button variant="secondary" className="gap-3">
                <MapPin size={18} /> Lebanon
              </Button>
            </div>

            <div className="flex justify-center gap-8 border-t border-white/10 pt-10">
              {SOCIALS.map(social => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="text-gray-500 hover:text-[#00f0ff] transition-colors"
                  title={social.name}
                >
                  {social.icon === 'github' && <Github size={24} />}
                  {social.icon === 'linkedin' && <Linkedin size={24} />}
                  {social.icon === 'youtube' && <Youtube size={24} />}
                </motion.a>
              ))}
            </div>
            
            <p className="mt-16 text-gray-600 text-xs uppercase tracking-widest font-medium">
              © {new Date().getFullYear()} Gabriel Salem • Liquid Slime Tech v3.0
            </p>
          </div>
        </div>
        
        {/* Slime settle animation */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#3b0a57]/20 to-transparent pointer-events-none" />
      </footer>
    </div>
  );
};

export default App;
