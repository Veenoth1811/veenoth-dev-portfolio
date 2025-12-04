// SkillMarquee.tsx (or .jsx)
'use client';

import { motion } from 'framer-motion';
import { urlFor } from '@/lib/urlFor'; // Sanity image URL helper
import Image from 'next/image';
import { Bot, Code, Zap } from 'lucide-react'; // Example Lucide icons for the fallback

// =============================================================================
// HELPER COMPONENT: IconRenderer
// NOTE: Replace this with your actual logic to render icons from a library
// (e.g., using a switch statement or mapping with react-icons)
// =============================================================================
const IconRenderer = ({ iconName }) => {
  // Simple mapping example - you would expand this for all your icons
  const IconComponent = {
    // Example mapping for common tech stacks (assuming you store these strings in Sanity)
    'Code': Code,
    'Bot': Bot,
    'Zap': Zap,
    // Add more mappings here...
  }[iconName] || Code; // Default to 'Code' icon if the name is not recognized

  return (
    <div className="flex items-center justify-center w-8 h-8 text-blue-400">
      <IconComponent className="w-6 h-6" />
    </div>
  );
};


// =============================================================================
// MAIN COMPONENT: SkillMarquee
// =============================================================================
export default function SkillMarquee({ skills }) {
  const allSkills = skills || [];

  if (allSkills.length === 0) return null;

  return (
    <section className="py-20 overflow-hidden bg-secondary/30 border-y border-white/5">
      {/* your marquee code */}
      <div className="container mb-10 text-center">
        <h2 className="text-2xl font-semibold text-gray-400">Technologies I work with</h2>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        
        {/* The marquee container. We duplicate the content to enable the continuous loop effect */}
        <div className="animate-marquee flex gap-12 whitespace-nowrap py-4">
          {/* First Set */}
          {allSkills.map((skill) => (
            // Use _id for the key, falling back to name if needed
            <SkillItem key={skill._id || skill.name} skill={skill} /> 
          ))}
          {/* Duplicate Set for infinite loop */}
          {allSkills.map((skill) => (
            <SkillItem key={`${skill._id || skill.name}-duplicate`} skill={skill} />
          ))}
        </div>
        
        {/* Gradient Masks for smooth fade out at edges (using a dark background color) */}
        {/* NOTE: You should adjust the 'from-[#050511]' to your page's actual dark background color */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#050511] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#050511] to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}

// =============================================================================
// Skill Item Component (Handles Logo and Icon)
// =============================================================================
function SkillItem({ skill }) {
  
  // Check for the Sanity logo image (assuming the field is named 'logo')
  const hasLogo = skill.logo && skill.logo.asset; 
  // Check for the icon string (assuming the field is named 'icon')
  const hasIcon = skill.icon && typeof skill.icon === 'string';

  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:border-blue-500/50">
      
      {/* Conditional Rendering of Logo or Icon */}
      {hasLogo ? (
        // 1. Render Logo Image (Highest Priority)
        <div className="relative w-8 h-8">
          <Image 
            // Use the 'logo' field from the Sanity schema
            src={urlFor(skill.logo).url()} 
            alt={`${skill.name} logo`} 
            fill 
            className="object-contain"
          />
        </div>
      ) : hasIcon ? (
        // 2. Render Icon String (Fallback)
        <IconRenderer iconName={skill.icon} />
      ) : (
        // 3. Render a generic placeholder if neither is available
        <div className="w-8 h-8 flex items-center justify-center text-gray-500">
          <Code className="w-5 h-5" />
        </div>
      )}
      
      <span className="font-medium text-lg text-gray-200">{skill.name || skill.title}</span>
      
    </div>
  );
}