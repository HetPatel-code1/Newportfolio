import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Smartphone, Layout, Database, Wrench, Sparkles, Terminal, Code2 } from 'lucide-react';

const Skills = () => {
  const { skills = {} } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Sparkles },
    { id: 'mobile', label: 'Flutter & Mobile', icon: Smartphone },
    { id: 'webAndLanguages', label: 'Web & Languages', icon: Code2 },
    { id: 'databases', label: 'Databases & Firebase', icon: Database },
    { id: 'toolsAndPractices', label: 'Tools & Practices', icon: Wrench },
  ];

  const getFilteredSkills = () => {
    const mobileList = (skills.mobile || []).map(s => ({ ...s, category: 'Flutter & Mobile' }));
    const webList = (skills.webAndLanguages || []).map(s => ({ ...s, category: 'Web & Languages' }));
    const dbList = (skills.databases || []).map(s => ({ ...s, category: 'Databases & Firebase' }));
    const toolsList = (skills.toolsAndPractices || []).map(s => ({ ...s, category: 'Tools & Practices' }));

    if (activeTab === 'all') {
      return [...mobileList, ...webList, ...dbList, ...toolsList];
    }
    
    if (activeTab === 'mobile') return mobileList;
    if (activeTab === 'webAndLanguages') return webList;
    if (activeTab === 'databases') return dbList;
    if (activeTab === 'toolsAndPractices') return toolsList;

    return [];
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Core mobile app framework, programming languages, databases, and development tools I use to build robust solutions.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-105'
                    : 'glass text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/50 transition-all hover:scale-[1.02] group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-colors font-bold text-sm">
                    ⚡
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">
                      {skill.name}
                    </h4>
                    <span className="text-xs text-slate-400">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-cyan-600 dark:text-cyan-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-700 group-hover:from-cyan-400 group-hover:to-indigo-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
