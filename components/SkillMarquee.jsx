'use client';

import { motion } from 'framer-motion';
import { urlFor } from '@/lib/urlFor';
import Image from 'next/image';

export default function SkillMarquee({ skills }) {
  // Flatten skills from categories
  const allSkills = skills?.flatMap(category => category.skills || []) || [];
  
  return (
    <section className="py-20 overflow-hidden bg-secondary/30 border-y border-white/5">
      <div className="container mb-10 text-center">
        <h2 className="text-2xl font-semibold text-muted-foreground">Technologies I work with</h2>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex gap-12 whitespace-nowrap py-4">
          {/* First Set */}
          {allSkills?.map((skill) => (
            <SkillItem key={skill._id} skill={skill} />
          ))}
          {/* Duplicate Set for infinite loop */}
          {allSkills?.map((skill) => (
            <SkillItem key={`${skill._id}-duplicate`} skill={skill} />
          ))}
        </div>
        
        {/* Gradient Masks for smooth fade out at edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#0f172a] to-transparent z-10" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#0f172a] to-transparent z-10" />
      </div>
    </section>
  );
}

function SkillItem({ skill }) {
  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
      {skill.image && (
        <div className="relative w-8 h-8">
           <Image 
             src={urlFor(skill.image).url()} 
             alt={skill.name} 
             fill 
             className="object-contain"
           />
        </div>
      )}
      <span className="font-medium text-lg text-gray-200">{skill.name || skill.title}</span>
    </div>
  );
}