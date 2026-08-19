import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Heart, Code2 } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';

const Footer = () => {
  const { personal, socials } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-white font-bold">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-slate-900 dark:text-white">
              {personal.name}
            </span>
          </div>

          {/* Copyright & Info */}
          <div className="text-xs text-slate-500 dark:text-slate-400 text-center flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} {personal.name}. Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-4">
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-cyan-500 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-cyan-500 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:scale-110 transition-all border border-slate-300/40 dark:border-slate-700/50"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
