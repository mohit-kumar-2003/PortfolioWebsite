'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, Code, Wrench } from 'lucide-react';

interface SkillItem {
  _id: string;
  name: string;
  category: string;
  percentage: number;
}

const fallbackSkills: SkillItem[] = [
  { _id: 's1', name: 'React.js / Next.js (App Router)', category: 'Frontend', percentage: 95 },
  { _id: 's2', name: 'TypeScript', category: 'Frontend', percentage: 92 },
  { _id: 's3', name: 'Tailwind CSS & Framer Motion', category: 'Frontend', percentage: 95 },
  { _id: 's4', name: 'Node.js & Express', category: 'Backend', percentage: 90 },
  { _id: 's5', name: 'MongoDB & Mongoose', category: 'Backend', percentage: 88 },
  { _id: 's6', name: 'REST APIs & WebSockets', category: 'Backend', percentage: 92 },
  { _id: 's7', name: 'Docker & Microservices', category: 'DevOps & Tools', percentage: 82 },
  { _id: 's8', name: 'Git, CI/CD & Cloud Deployment', category: 'DevOps & Tools', percentage: 88 }
];

const categoryIcons: Record<string, any> = {
  Frontend: Code,
  Backend: Cpu,
  'DevOps & Tools': Wrench,
};

export const Skills: React.FC = () => {
  const [skills, setSkills] = useState<SkillItem[]>(fallbackSkills);

  useEffect(() => {
    fetch('http://localhost:5000/api/skills')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSkills(data);
        }
      })
      .catch(() => setSkills(fallbackSkills));
  }, []);

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="py-24 relative bg-bgMain">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading matching Brandfolio */}
        <div className="flex flex-col items-start mb-16">
          <div className="w-10 h-1 bg-accentPurple rounded-full mb-3" />
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-textPrimary tracking-tight">
            technical skills
          </h2>
          <p className="text-textSecondary text-sm sm:text-base mt-2">
            Languages, frameworks, and engineering tools I use daily.
          </p>
        </div>

        {/* Skills Cards Grid matching Brandfolio */}
        <div className="grid lg:grid-cols-3 gap-8">
          {categories.map((catName) => {
            const IconComp = categoryIcons[catName] || Code;
            const categorySkills = skills.filter((s) => s.category === catName);

            return (
              <div
                key={catName}
                className="brand-card p-8 flex flex-col justify-between"
              >
                <div className="flex items-center gap-3 pb-6 border-b border-borderLight mb-6">
                  <div className="p-3.5 rounded-2xl bg-bgSecondary text-accentPurple">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-textPrimary">
                    {catName}
                  </h3>
                </div>

                <div className="space-y-6 flex-grow">
                  {categorySkills.map((skill) => (
                    <div key={skill._id} className="space-y-2">
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-textPrimary">{skill.name}</span>
                        <span className="font-mono text-xs font-bold text-accentPurple">{skill.percentage}%</span>
                      </div>

                      {/* Progress Bar Track */}
                      <div className="h-2 w-full rounded-full bg-bgSecondary overflow-hidden p-[1px]">
                        <div
                          className="h-full rounded-full bg-gradient-purple transition-all duration-1000 ease-out"
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
