'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effect and active section detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Detect active section
      const sections = ['home', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const links = [
    { href: 'home', label: 'Home' },
    { href: 'projects', label: 'Projects' },
    { href: 'experience', label: 'Experience' },
  ];

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#050511]/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-blue-900/5' 
          : 'bg-[#050511] border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 group"
          >
            <div className="p-2 rounded-lg bg-blue-600/10 border border-blue-600/20 group-hover:bg-blue-600/20 transition-colors">
              <Code2 className="w-5 h-5 text-blue-500" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
              Veenoth M
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = activeSection === link.href;
              
              return (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative text-sm font-medium py-2 transition-colors duration-200 ${
                    isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-300'
                  }`}
                >
                  {link.label}
                  
                  <motion.span 
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </button>
              );
            })}
            
            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeSection === 'contact'
                  ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.6)]' 
                  : 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:scale-105'
              }`}
            >
              Contact Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-[#050511]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-2">
              {links.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative flex items-center justify-between p-3 rounded-lg transition-all group overflow-hidden ${
                      isActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="font-medium relative z-10">{link.label}</span>
                    <ChevronRight className={`w-4 h-4 transition-all relative z-10 ${isActive ? 'text-cyan-400 opacity-100 translate-x-0' : 'text-cyan-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0'}`} />
                    
                    {/* Mobile Active Highlight */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-1 h-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                    )}
                  </button>
                );
              })}
              
              <button
                onClick={() => scrollToSection('contact')}
                className={`mt-4 flex items-center justify-center p-3 rounded-lg font-semibold text-white transition-all ${
                  activeSection === 'contact'
                    ? 'bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                    : 'bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                }`}
              >
                Let's Talk
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}