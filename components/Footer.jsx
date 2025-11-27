'use client';

import { Github, Linkedin, Heart, ArrowUp, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
  ];

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/experience', label: 'Experience' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="relative mt-20 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#050511] transition-colors duration-300">
      
      {/* Optional: Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-50" />

      <div className="container mx-auto px-4 py-12 md:py-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Veenoth M<span className="text-blue-500">.</span>
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Full-stack developer crafting scalable digital experiences with clean code and modern technologies. 
              Open to new opportunities and collaborations.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 flex items-center gap-1 w-fit group"
                  >
                    <span className="w-0 group-hover:w-2 h-[1px] bg-blue-500 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:border-blue-200 dark:hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
            <button 
              onClick={scrollToTop}
              className="text-sm text-slate-500 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors"
            >
              Back to top <ArrowUp className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} Veenoth M. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-slate-400 flex items-center gap-1.5 dark:text-slate-600">
              Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" /> in Chennai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}