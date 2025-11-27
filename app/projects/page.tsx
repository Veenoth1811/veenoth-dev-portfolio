import { sanityFetch } from '@/lib/sanity.client';
import { PROJECTS_QUERY } from '@/lib/queries';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FolderGit2 } from 'lucide-react';

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await sanityFetch({ query: PROJECTS_QUERY });

  return (
    <Layout>
      {/* Wrapper Div: Applies the dark theme and flex column layout */}
      <div className="min-h-screen bg-[#050511] text-slate-200 selection:bg-blue-500/30 flex flex-col">
        
        

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          
          {/* Page Header */}
          <div className="max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              All <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Projects</span>
            </h1>
            
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              Explore my portfolio of web development projects, ranging from full-stack applications to interactive frontend designs.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project: any, index: number) => (
              <div 
                key={project._id}
                className="animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

        </main>

      </div>
    </Layout>
  );
}