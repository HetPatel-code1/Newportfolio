import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A timeline of my professional roles, academic milestones, and hands-on engineering experience.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Work Experience */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
                <Briefcase className="w-6 h-6" />
              </div>
              <span>Work Experience</span>
            </h3>

            <div className="space-y-6 border-l-2 border-cyan-500/30 pl-6 ml-4">
              {experience.map((item, idx) => (
                <div
                  key={idx}
                  className="relative glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/50 transition-all hover:scale-[1.01] group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-7 w-3.5 h-3.5 rounded-full bg-cyan-500 ring-4 ring-slate-100 dark:ring-slate-950 group-hover:scale-125 transition-transform" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mb-3 font-medium">
                    <span>{item.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-xs font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span>Education & Degrees</span>
            </h3>

            <div className="space-y-6 border-l-2 border-blue-500/30 pl-6 ml-4">
              {education.map((item, idx) => (
                <div
                  key={idx}
                  className="relative glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-all hover:scale-[1.01] group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-7 w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-slate-100 dark:ring-slate-950 group-hover:scale-125 transition-transform" />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.degree}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                  </div>

                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-2 font-medium">
                    {item.institution}
                  </div>

                  <div className="inline-block text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-3 bg-emerald-500/10 px-2.5 py-1 rounded">
                    {item.grade}
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
