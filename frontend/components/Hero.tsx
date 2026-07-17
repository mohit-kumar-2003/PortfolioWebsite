'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Sparkles, Code2, Cpu, Database, Globe, Layers } from 'lucide-react';

const techBadges = [
  { name: 'React & Next.js', icon: Code2 },
  { name: 'TypeScript', icon: Layers },
  { name: 'Node & Express', icon: Cpu },
  { name: 'MongoDB', icon: Database },
  { name: 'Cloud Architecture', icon: Globe },
];

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-bgMain">
      {/* Soft Purple Background Ambient Gradients */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-accentPurple/10 blur-[140px] pointer-events-none animate-float-slow" />
      <div className="absolute -bottom-10 -left-20 w-[500px] h-[500px] rounded-full bg-accentViolet/10 blur-[140px] pointer-events-none animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Intro (Cols 7) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Decorative Top Accent Line */}
          <div className="w-12 h-1 bg-accentPurple rounded-full mb-6" />

          {/* Headline matching Brandfolio Template */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-textPrimary leading-[1.1] tracking-tight mb-6">
            im mohit shah, <br />
            a <span className="text-accentPurple">full stack engineer</span>
          </h1>

          {/* Sub-description */}
          <p className="text-base sm:text-lg text-textSecondary max-w-xl leading-relaxed mb-8">
            Specialized in React, Next.js, Node.js, and Cloud Systems. Crafting high-performance digital applications, modern APIs, and seamless user experiences.
          </p>

          {/* CTA Buttons matching Brandfolio Template */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-purple shadow-brandGlow hover:scale-105 transition-all duration-300"
            >
              <span>contact me</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-textPrimary bg-white border border-borderLight hover:border-accentPurple hover:text-accentPurple hover:shadow-sm transition-all duration-300"
            >
              <span>browse portfolio</span>
            </a>
          </div>

          {/* Tech Badges Pills */}
          <div className="w-full pt-6 border-t border-borderLight/80">
            <p className="text-xs font-bold uppercase tracking-widest text-textMuted mb-4">
              Core Stack
            </p>
            <div className="flex flex-wrap gap-2.5">
              {techBadges.map((tech) => {
                const IconComponent = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white text-xs font-semibold text-textSecondary border border-borderLight hover:border-accentPurple hover:text-accentPurple transition-colors shadow-sm"
                  >
                    <IconComponent className="w-3.5 h-3.5 text-accentPurple" />
                    <span>{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Circular Profile Frame with Concentric Rings matching Brandfolio (Cols 5) */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
            {/* Concentric Glowing Purple Rings from Template */}
            <div className="absolute inset-0 rounded-full bg-accentPurple/10 animate-pulse" />
            <div className="absolute inset-4 rounded-full border-4 border-accentPurple/20" />
            <div className="absolute inset-8 rounded-full border-8 border-accentPurple/40" />

            {/* Circular Avatar Container */}
            <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full overflow-hidden border-4 border-accentPurple shadow-brandGlow z-10 bg-white">
              <Image
                src="/assets/avatar.png"
                alt="Mohit Shah Profile"
                fill
                sizes="(max-width: 768px) 240px, 300px"
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute bottom-2 right-2 p-3.5 rounded-2xl bg-white border border-borderLight shadow-brandCard z-20 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-purple flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-textPrimary">4+ Years Exp.</p>
                <p className="text-[10px] text-textMuted">Senior Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
