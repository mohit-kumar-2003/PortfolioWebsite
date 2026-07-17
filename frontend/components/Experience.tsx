'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  _id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skillsUsed: string[];
}

const fallbackExperiences: ExperienceItem[] = [
  {
    _id: 'e1',
    role: 'Senior Full Stack Engineer',
    company: 'TechCorp Solutions',
    period: '2023 - Present',
    description: [
      'Architected micro-frontend systems serving over 1M+ active monthly users with sub-second page loads.',
      'Reduced core JavaScript bundle size by 42% through code-splitting and Next.js App Router optimizations.',
      'Mentored team of 6 engineers on TypeScript best practices, automated CI/CD pipelines, and clean architecture.'
    ],
    skillsUsed: ['Next.js', 'TypeScript', 'Node.js', 'Docker', 'GraphQL', 'MongoDB']
  },
  {
    _id: 'e2',
    role: 'Full Stack Developer',
    company: 'Nexus Innovations',
    period: '2021 - 2023',
    description: [
      'Engineered REST APIs and MongoDB databases scaling up to 10k requests/second during peak traffic.',
      'Implemented real-time WebSocket notifications and dynamic reactive user dashboards.',
      'Integrated Stripe payments and automated deployments on cloud servers.'
    ],
    skillsUsed: ['React.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'AWS', 'Redis']
  }
];

export const Experience: React.FC = () => {
  const [experiences, setExperiences] = useState<ExperienceItem[]>(fallbackExperiences);

  useEffect(() => {
    fetch('http://localhost:5000/api/experiences')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setExperiences(data);
        }
      })
      .catch(() => setExperiences(fallbackExperiences));
  }, []);

  return (
    <section id="experience" className="py-24 relative bg-bgMain">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Heading matching Brandfolio */}
        <div className="flex flex-col items-start mb-16">
          <div className="w-10 h-1 bg-accentPurple rounded-full mb-3" />
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-textPrimary tracking-tight">
            experience & career
          </h2>
          <p className="text-textSecondary text-sm sm:text-base mt-2">
            A timeline of roles, engineering achievements, and technical contributions.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-borderLight space-y-12">
          {experiences.map((exp) => (
            <div key={exp._id} className="relative group">
              {/* Glowing Dot Marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-accentPurple shadow-brandGlow group-hover:scale-125 transition-transform duration-300" />

              {/* Timeline Card */}
              <div className="brand-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-textPrimary group-hover:text-accentPurple transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-accentPurple">
                      @{exp.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-bold text-accentPurple bg-bgSecondary border border-borderLight self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-accentPurple" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3 mb-6">
                  {exp.description.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-textSecondary text-sm sm:text-base leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-accentPurple shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Used */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-borderLight">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-bgSecondary text-textPrimary border border-borderLight"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
