'use client';

import React from 'react';
import { Briefcase, Calendar, Building2, ChevronRight } from 'lucide-react';

// Import your real navbar & footer
import Layout from '@/components/Layout';

// Sanity (enable when ready)
// import { sanityFetch } from '@/lib/sanity.client';
// import { EXPERIENCE_QUERY } from '@/lib/queries';

// -------------------------------------------------------------
// MOCK DATA (remove when using Sanity)
// -------------------------------------------------------------
const MOCK_EXPERIENCE = [
  {
    _id: '1',
    role: 'Senior Frontend Engineer',
    company: 'Tech Solutions Inc.',
    duration: '2022 - Present',
    responsibilities: [
      'Led the migration of legacy codebase to Next.js 14, improving page load speeds by 40%.',
      'Mentored 3 junior developers and established best practices for code reviews.',
      'Implemented a comprehensive design system using Tailwind CSS and Storybook.',
    ],
  },
  {
    _id: '2',
    role: 'Software Developer',
    company: 'Creative Agency',
    duration: '2020 - 2022',
    responsibilities: [
      'Developed responsive web applications for high-profile clients using React and Node.js.',
      'Collaborated with designers to implement pixel-perfect UIs and complex animations.',
      'Optimized database queries, reducing server response time by 25%.',
    ],
  },
  {
    _id: '3',
    role: 'Web Development Intern',
    company: 'StartUp Hub',
    duration: '2019 - 2020',
    responsibilities: [
      'Assisted in the development of a customer dashboard using Vue.js.',
      'Fixed bugs and implemented minor features in the backend API.',
      'Participated in daily stand-ups and sprint planning meetings.',
    ],
  },
];

// -------------------------------------------------------------
// EXPERIENCE CARD COMPONENT
// -------------------------------------------------------------
const ExperienceCard = ({ experience }: { experience: any }) => {
  if (!experience) return null;

  return (
    <div className="group relative p-6 rounded-r-xl border-l-4 border-blue-600 bg-slate-50 hover:bg-white border-y border-r border-slate-200 transition-all duration-300 hover:translate-x-2 hover:shadow-md dark:bg-slate-900/50 dark:hover:bg-slate-900 dark:border-slate-800">
      
      {/* timeline dot */}
      <div className="hidden md:block absolute top-8 -left-[45px] w-5 h-5 rounded-full border-4 border-slate-50 bg-blue-600 dark:border-slate-950 dark:bg-blue-500 z-10 group-hover:scale-125 transition-transform duration-300 shadow-sm" />

      {/* header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors dark:text-white dark:group-hover:text-blue-400">
            {experience.role}
          </h3>

          <div className="flex items-center gap-2 text-slate-500 mt-1.5 text-sm font-medium dark:text-slate-400">
            <Building2 className="w-4 h-4" />
            <span>{experience.company}</span>
          </div>
        </div>

        {/* duration */}
        <div className="flex items-center gap-2 text-xs font-semibold bg-white text-slate-900 px-3 py-1.5 rounded-full border border-slate-200 shadow-sm dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700">
          <Calendar className="w-3 h-3 text-blue-600 dark:text-blue-400" />
          {experience.duration}
        </div>
      </div>

      {/* responsibilities */}
      <ul className="space-y-3">
        {experience.responsibilities?.map((resp: string, idx: number) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed dark:text-slate-300"
          >
            <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity dark:text-blue-400" />
            <span>{resp}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// -------------------------------------------------------------
// MAIN PAGE
// -------------------------------------------------------------
export default function ExperiencePage() {
  // const experience = await sanityFetch({ query: EXPERIENCE_QUERY });
  const experience = MOCK_EXPERIENCE;

  return (
    <>
      <Layout>

      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 sm:px-6 transition-colors duration-300">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-6 dark:bg-blue-900/20">
            <Briefcase className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            Professional Journey
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            A timeline of my professional growth, key projects, and the internships that shaped my career path.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative space-y-8 md:pl-8">

            {/* vertical line */}
            <div className="hidden md:block absolute top-2 bottom-2 left-0 w-0.5 bg-slate-200 dark:bg-slate-800" />

            {experience.map((exp: any, index: number) => (
              <div
                key={exp._id}
                className="animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <ExperienceCard experience={exp} />
              </div>
            ))}
          </div>

          {/* Resume CTA */}
          <div className="mt-16 text-center animate-in fade-in duration-1000 delay-500">
            <p className="text-slate-500 text-sm mb-4 dark:text-slate-400">Want to see the full picture?</p>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 cursor-pointer"
            >
              Download Full Resume
            </a>
          </div>
        </div>
      </main>

      </Layout>
    </>
  );
}
