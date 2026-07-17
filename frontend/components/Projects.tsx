'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectItem {
  _id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

const fallbackProjects: ProjectItem[] = [
  {
    _id: '1',
    title: 'Cloud Analytics & Intelligence Platform',
    description: 'High-throughput real-time data streaming dashboard with custom visual widgets and AI anomaly detection.',
    image: '/assets/analytics.png',
    category: 'fullstack',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com'
  },
  {
    _id: '2',
    title: 'Distributed Payment & Gateway API',
    description: 'Scalable multi-currency transaction gateway supporting microservices architecture and zero-downtime deployments.',
    image: '/assets/gateway.png',
    category: 'backend',
    tags: ['Express', 'MongoDB', 'Redis', 'Docker', 'JWT'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com'
  },
  {
    _id: '3',
    title: 'E-Commerce Ultra Next-Gen Web Store',
    description: 'Ultra-fast headless commerce store with sub-second page loads, server-side rendering, and Stripe checkout.',
    image: '/assets/ecommerce.png',
    category: 'frontend',
    tags: ['Next.js', 'React', 'Framer Motion', 'Tailwind', 'Stripe'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com'
  }
];

const categories = [
  { id: 'all', name: 'all' },
  { id: 'fullstack', name: 'fullstack' },
  { id: 'frontend', name: 'frontend' },
  { id: 'backend', name: 'backend & apis' },
];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [projects, setProjects] = useState<ProjectItem[]>(fallbackProjects);

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => setProjects(fallbackProjects));
  }, []);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-bgMain">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading matching Brandfolio */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="w-10 h-1 bg-accentPurple rounded-full mb-3" />
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-textPrimary tracking-tight">
              my portfolio
            </h2>
            <p className="text-textSecondary text-sm sm:text-base mt-2">
              A curated showcase of full-stack platforms, microservices, and web products.
            </p>
          </div>

          {/* Category Filter Pills matching Brandfolio */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-borderLight shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 capitalize ${
                  activeCategory === cat.id
                    ? 'bg-gradient-purple text-white shadow-brandGlow'
                    : 'text-textSecondary hover:text-accentPurple'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid matching Brandfolio */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project._id}
              className="brand-card flex flex-col overflow-hidden p-4 group"
            >
              {/* Card Image Banner */}
              <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-bgSecondary border border-borderLight mb-5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-purple shadow-brandGlow">
                  {project.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-grow px-2 pb-2">
                <h3 className="font-heading font-bold text-xl text-textPrimary group-hover:text-accentPurple transition-colors mb-2">
                  {project.title}
                </h3>

                <p className="text-textSecondary text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-bgSecondary text-accentPurple border border-borderLight"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center justify-between pt-4 border-t border-borderLight mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-textSecondary hover:text-textPrimary transition-colors"
                  >
                    <Github className="w-4 h-4 text-accentPurple" />
                    <span>Source Code</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-accentPurple hover:text-accentPurpleLight transition-colors"
                  >
                    <span>Live Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
