// app/page.tsx

import { sanityFetch } from '@/lib/sanity.client';
// Ensure only the queries you still need are imported
import { SKILLS_QUERY, PROJECTS_QUERY, EXPERIENCE_QUERY } from '@/lib/queries'; 
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import ExperienceCard from '@/components/ExperienceCard';
import Hero from '@/components/Hero';
import SkillMarquee from '@/components/SkillMarquee';
import ContactForm from '@/components/ContactForm';
import { Mail, MapPin, Github, Linkedin, FolderGit2, Briefcase } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 60;

// MOCK CONTACT INFO DEFINED STATICALLY (Same as before)
const STATIC_CONTACT_INFO = {
  email: 'veenothsankar@gmail.com',
  location: 'Chennai, India',
  github: 'https://github.com/veenoth1811', 
  linkedin: 'https://www.linkedin.com/in/veenoth-m-499935251/', 
};


export default async function Home() {
  // Fetch data from Sanity
  const [skills, projects, experience] = await Promise.all([
    sanityFetch({ query: SKILLS_QUERY }),
    sanityFetch({ query: PROJECTS_QUERY }),
    sanityFetch({ query: EXPERIENCE_QUERY }),
  ]);

  // Use static data for contactInfo
  const contactInfo = STATIC_CONTACT_INFO; 

  return (
    <Layout>
      <main className="bg-[#050511] min-h-screen">
        {/* 1. Hero Section */}
        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        {/* 2. Skills Marquee */}
        <SkillMarquee skills={skills} />

        <div className="container mx-auto px-4 py-24">
          {/* 3. Projects Section */}
          <section id="projects" className="min-h-screen py-20 mb-32">
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Portfolio</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                All <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Projects</span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                Explore my portfolio of web development projects, ranging from full-stack applications to interactive frontend designs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects?.map((project: any) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          </section>

          {/* 4. Experience Section */}
          <section id="experience" className="min-h-screen py-20 mb-32">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-6 dark:bg-blue-900/20">
                <Briefcase className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Journey</span>
              </h2>
              <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
                A timeline of my professional growth, key projects, and the experiences that shaped my career path.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
                {experience?.map((exp: any) => (
                  <ExperienceCard key={exp._id} experience={exp} />
                ))}
              </div>
            </div>
          </section>

          {/* 5. Contact Section */}
          <section id="contact" className="min-h-screen py-20 max-w-6xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Conversation</span>
              </h2>
              <p className="text-lg text-slate-400">
                Have a project in mind or just want to say hi? I'd love to chat.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Contact Info */}
              <div className="lg:col-span-5 space-y-8">
                {contactInfo.email && (
                <Link 
                  href={`mailto:${contactInfo.email}`}
                  aria-label="Send an email"  
                  target="_blank" rel="noopener noreferrer" 
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                  <Mail className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Email Me</p>
                    <p className="text-white font-semibold">{contactInfo.email}</p>
                  </div>
                </Link>
              )}

                {contactInfo.location && (
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <MapPin className="w-6 h-6 text-emerald-400" />
                    <div>
                      <p className="text-sm text-slate-400">My Location</p>
                      <p className="text-white font-semibold">{contactInfo.location}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {contactInfo.github && (
                    <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-all text-center text-slate-300">
                      <Github className="w-8 h-8 mx-auto mb-2" />
                      GitHub
                    </a>
                  )}

                  {contactInfo.linkedin && (
                    <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl border border-blue-900 bg-blue-900/20 hover:bg-blue-600 transition-all text-center text-blue-400 hover:text-white">
                      <Linkedin className="w-8 h-8 mx-auto mb-2" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}