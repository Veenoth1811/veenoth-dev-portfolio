'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, MousePointer2 } from 'lucide-react';


export default function Hero() {
  // --- 3D Tilt Logic for Information Div ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Add springs to smooth out the movement and prevent glitching
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  // Transform the smooth spring values instead of raw mouse values
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [25, -25]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-25, 25]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate mouse position relative to center (range -0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Reset to center when mouse leaves
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center px-4 sm:px-6 md:px-8 lg:px-16 overflow-hidden bg-[#050511] transition-colors duration-300 py-12">
      
      {/* --- Background Elements --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none opacity-20" />
      <div className="absolute top-[-20%] right-[10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />

      {/* --- Main Content Container --- */}
      <div className="relative z-10 w-full max-w-7xl mx-auto lg:flex lg:gap-12 lg:items-center perspective-1000">
        
        {/* --- LEFT SIDE: Information Div (With Smoother 3D Slope) --- */}
        <motion.div 
          style={{ 
            rotateX, 
            rotateY, 
            transformStyle: "preserve-3d" 
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:w-1/2 p-4 cursor-default perspective-container"
        >
          
          {/* Tech Stack Pills */}
          <motion.div
            style={{ transform: "translateZ(20px)" }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {['next.js', 'tailwindcss', 'typescript'].map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1 text-[10px] font-semibold tracking-wide text-blue-200 bg-blue-500/10 border border-blue-500/20 rounded-full uppercase"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            style={{ transform: "translateZ(40px)" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white text-left"
          >
            Hello, I'm
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Veenoth M.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            style={{ transform: "translateZ(30px)" }}
            className="text-base sm:text-lg text-slate-400 mb-8 leading-relaxed text-left max-w-lg"
          >
            An experienced full-stack website developer crafting unique, scalable digital experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            style={{ transform: "translateZ(50px)" }}
            className="flex flex-col sm:flex-row gap-4 justify-start items-start sm:items-center"
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all duration-300"
              onClick={(e) => e.stopPropagation()} 
            >
              Get in touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex items-center gap-3">
              <a
                href="./Veenoth_Resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-transparent text-slate-300 text-sm border border-slate-700 rounded-lg font-medium hover:border-slate-500 hover:text-white hover:bg-slate-800 transition-all duration-300"
                onClick={(e) => e.stopPropagation()}
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
              
              <div className="flex gap-2">
                <a 
                  href="https://github.com/Veenoth1811" 
                  target="_blank" 
                  className="p-3 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 transition-all duration-300"
                  aria-label="GitHub"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href="https://linkedin.com/in/veenoth-m-499935251/" 
                  target="_blank" 
                  className="p-3 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 transition-all duration-300"
                  aria-label="LinkedIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* --- RIGHT SIDE: Photo (Floating) --- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="lg:w-1/2 mt-8 lg:mt-0 p-4 h-full flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-sm aspect-square rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl -z-10 transform scale-90" />
            
            <img 
              src="/veenoth_pic.png" 
              alt="Veenoth M"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll</span>
          <MousePointer2 className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}