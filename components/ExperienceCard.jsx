import { Calendar, Building2, ChevronRight } from 'lucide-react';

export default function ExperienceCard({ experience }) {
  if (!experience) return null;

  return (
    <div 
      className="group relative p-6 rounded-r-xl border-l-4 border-blue-600 bg-slate-50 hover:bg-white border-y border-r border-slate-200 transition-all duration-300 hover:translate-x-2 hover:shadow-md dark:bg-slate-900/50 dark:hover:bg-slate-900 dark:border-slate-800"
    >
      {/* Connector Dot - Now built into the card */}
      <div className="hidden md:block absolute top-8 -left-[45px] w-5 h-5 rounded-full border-4 border-slate-50 bg-blue-600 dark:border-slate-950 dark:bg-blue-500 z-10 group-hover:scale-125 transition-transform duration-300 shadow-sm" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors dark:text-white dark:group-hover:text-blue-400">
            {experience.role}
          </h3>
          <div className="flex items-center gap-2 text-slate-500 mt-1.5 text-sm font-medium dark:text-slate-400">
            <Building2 className="w-4 h-4 shrink-0" />
            <span>{experience.company}</span>
          </div>
        </div>

        {/* Date Badge */}
        <div className="flex items-center gap-2 text-xs font-semibold bg-white text-slate-900 px-3 py-1.5 rounded-full border border-slate-200 shadow-sm whitespace-nowrap w-fit dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700">
          <Calendar className="w-3 h-3 text-blue-600 dark:text-blue-400" />
          {experience.duration}
        </div>
      </div>

      {/* Responsibilities List */}
      {experience.responsibilities && experience.responsibilities.length > 0 && (
        <ul className="space-y-3">
          {experience.responsibilities.map((resp, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed dark:text-slate-300">
              <ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity dark:text-blue-400" />
              <span>{resp}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}