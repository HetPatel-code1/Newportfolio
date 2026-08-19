import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { User, MapPin, Mail, CheckCircle2, Zap } from 'lucide-react';

const About = () => {
  const { personal = {}, stats = [] } = portfolioData;

  const highlights = [
    { title: "Cross-Platform Flutter Apps", desc: "Building responsive, smooth, and adaptive apps for Android & iOS" },
    { title: "Clean MVVM Architecture", desc: "Writing modular, scalable, maintainable Dart code with Provider/GetX" },
    { title: "Firebase & SQLite Integration", desc: "Seamless offline caching and real-time cloud data sync" },
    { title: "Collaborative & Problem Solver", desc: "Strong communication, teamwork, Git workflows, and rapid delivery" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Engineering Mobile Apps with <span className="gradient-text">Passion & Precision</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Get to know my journey, Flutter development experience, and technical foundation.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center hover:border-cyan-500/50 transition-all hover:scale-105 group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Details & Core Strengths Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Bio card */}
          <div className="lg:col-span-7 glass p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-6 h-6 text-cyan-500" />
              <span>Who I Am</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              {personal.bio}
            </p>
            
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              I specialize in developing complete cross-platform mobile solutions. From creating pixel-perfect Flutter UI components to integrating Firebase, SQLite, and RESTful APIs, I bring dedication and quality to every mobile application.
            </p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{personal.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{personal.email}</span>
              </div>
            </div>
          </div>

          {/* Right: Highlights / Core values */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/50 transition-all flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-500 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
