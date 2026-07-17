'use client';

import React from 'react';
import Image from 'next/image';
import { Award, Briefcase, Code, Terminal, CheckCircle2 } from 'lucide-react';

const stats = [
  { id: '1', number: '4+', label: 'Years Experience', icon: Award },
  { id: '2', number: '25+', label: 'Projects Built', icon: Briefcase },
  { id: '3', number: '100k+', label: 'Lines of Clean Code', icon: Code },
  { id: '4', number: '99.9%', label: 'Uptime & Reliability', icon: CheckCircle2 },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bgMain">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading matching Brandfolio */}
        <div className="flex flex-col items-start mb-16">
          <div className="w-10 h-1 bg-accentPurple rounded-full mb-3" />
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-textPrimary tracking-tight">
            about & expertise
          </h2>
          <p className="text-textSecondary text-sm sm:text-base mt-2 max-w-lg">
            Engineering robust web applications, scalable APIs, and clean modern digital products.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text & Stats Cards (Cols 7) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-textSecondary text-base sm:text-lg leading-relaxed">
              Hello! I&apos;m <strong className="text-textPrimary font-semibold">Mohit Shah</strong>, a passion-driven Full Stack Software Engineer. I specialize in building robust scalable backend microservices and creating fluid, intuitive frontend interfaces.
            </p>

            <p className="text-textSecondary text-base leading-relaxed">
              Having collaborated with tech startups and leading product teams, my focus is always on engineering high-performance software with zero compromises on user experience or architectural integrity.
            </p>

            {/* Key Stats Cards Grid matching Brandfolio */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              {stats.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.id}
                    className="brand-card p-6 flex flex-col justify-between group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3.5 rounded-2xl bg-bgSecondary text-accentPurple group-hover:scale-110 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-heading font-extrabold text-3xl text-accentPurple">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-textMuted">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Profile Visual Card matching Brandfolio (Cols 5) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="brand-card p-4 max-w-sm w-full relative">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-bgSecondary">
                <Image
                  src="/assets/avatar.png"
                  alt="Mohit Shah Profile"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4 flex items-center justify-between mt-2">
                <div>
                  <h3 className="font-heading font-bold text-lg text-textPrimary">Mohit Shah</h3>
                  <p className="text-xs text-accentPurple font-semibold">Full-Stack Architect</p>
                </div>
                <div className="p-2.5 rounded-xl bg-bgSecondary text-accentPurple">
                  <Terminal className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
