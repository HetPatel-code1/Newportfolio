import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Mail, Sparkles, Smartphone } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';
import confetti from 'canvas-confetti';

const Hero = () => {
  const { personal, socials } = portfolioData;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Ambient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none -z-10 animate-blob [animation-delay:2s]" />
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10 animate-blob [animation-delay:4s]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Intro & Headline */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>{personal.availability}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-400">
                Hello, I am
              </h2>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
                <span className="gradient-text">{personal.name}</span>
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center lg:justify-start gap-2 pt-2">
                <Smartphone className="w-7 h-7 text-cyan-500 inline" />
                <span>{personal.role}</span>
              </p>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personal.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/30 transition-all hover:scale-105 active:scale-95"
              >
                <span>View Mobile Apps</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={triggerConfetti}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-slate-800 dark:text-slate-200 glass hover:bg-slate-200 dark:hover:bg-slate-800/80 border border-slate-300 dark:border-slate-700/80 transition-all hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-cyan-500" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full glass text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:scale-110 transition-all"
                  aria-label="GitHub"
                  title="HetPatel-code1 on GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full glass text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:scale-110 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="p-2.5 rounded-full glass text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:scale-110 transition-all"
                  aria-label="Email"
                  title={`Send email to ${personal.email}`}
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Avatar & Flutter Badges */}
          <div className="flex-1 flex justify-center relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-3xl gradient-border blur-lg opacity-60 animate-pulse" />
              
              {/* Avatar Container with perfect aspect fit & shadow */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden glass p-2 sm:p-2.5 border-2 border-slate-300/40 dark:border-slate-700/50 shadow-2xl flex items-center justify-center bg-slate-100 dark:bg-slate-900/60">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top rounded-2xl shadow-inner transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/proflie.png";
                  }}
                />
              </div>

              {/* Floating Badge 1: Flutter & Dart */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 glass px-4 py-3 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700 flex items-center gap-3 animate-slide-up">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-500 flex items-center justify-center font-black text-xl">
                  💙
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Specialization</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white">Flutter & Dart</div>
                </div>
              </div>

              {/* Floating Badge 2: Internship */}
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 glass px-4 py-3 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700 flex items-center gap-3 animate-slide-up">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-black text-xl">
                  🚀
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Internship</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white">King Technology</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
