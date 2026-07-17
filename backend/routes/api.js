import express from 'express';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Skill from '../models/Skill.js';

const router = express.Router();

// Mock initial data fallbacks when DB is offline or empty
const initialProjects = [
  {
    _id: '1',
    title: 'Cloud Analytics & Intelligence Platform',
    description: 'High-throughput real-time data streaming dashboard with custom visual widgets and AI anomaly detection.',
    image: '/assets/analytics.png',
    category: 'fullstack',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    _id: '2',
    title: 'Distributed Payment & Gateway API',
    description: 'Scalable multi-currency transaction gateway supporting microservices architecture and zero-downtime deployments.',
    image: '/assets/gateway.png',
    category: 'backend',
    tags: ['Express', 'MongoDB', 'Redis', 'Docker', 'JWT'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    _id: '3',
    title: 'E-Commerce Ultra Next-Gen Web Store',
    description: 'Ultra-fast headless commerce store with sub-second page loads, server-side rendering, and Stripe checkout.',
    image: '/assets/ecommerce.png',
    category: 'frontend',
    tags: ['Next.js', 'React', 'Framer Motion', 'Tailwind', 'Stripe'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  }
];

const initialExperiences = [
  {
    _id: 'e1',
    role: 'Senior Full Stack Engineer',
    company: 'TechCorp Solutions',
    period: '2023 - Present',
    description: [
      'Architected micro-frontend systems serving over 1M+ active monthly users.',
      'Reduced core bundle size by 42% through code-splitting and Next.js App Router optimizations.',
      'Mentored team of 6 engineers on TypeScript best practices and clean architecture.'
    ],
    skillsUsed: ['Next.js', 'TypeScript', 'Node.js', 'Docker', 'GraphQL']
  },
  {
    _id: 'e2',
    role: 'Full Stack Developer',
    company: 'Nexus Innovations',
    period: '2021 - 2023',
    description: [
      'Engineered REST APIs and MongoDB databases scaling up to 10k requests/second.',
      'Implemented real-time WebSocket notifications and dynamic user dashboards.',
      'Integrated Stripe payments and automated CI/CD deployment pipelines on Vercel.'
    ],
    skillsUsed: ['React.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'AWS']
  }
];

const initialSkills = [
  { _id: 's1', name: 'React.js / Next.js', category: 'Frontend', percentage: 95 },
  { _id: 's2', name: 'TypeScript', category: 'Frontend', percentage: 92 },
  { _id: 's3', name: 'Tailwind CSS & Animations', category: 'Frontend', percentage: 95 },
  { _id: 's4', name: 'Node.js & Express', category: 'Backend', percentage: 90 },
  { _id: 's5', name: 'MongoDB & Mongoose', category: 'Backend', percentage: 88 },
  { _id: 's6', name: 'REST APIs & WebSockets', category: 'Backend', percentage: 92 },
  { _id: 's7', name: 'Docker & Microservices', category: 'DevOps & Tools', percentage: 82 },
  { _id: 's8', name: 'Git, CI/CD & Cloud Deployment', category: 'DevOps & Tools', percentage: 88 }
];

// @route   GET /api/health
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Portfolio Backend API is running smoothly',
    timestamp: new Date().toISOString()
  });
});

// @route   GET /api/projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    if (!projects || projects.length === 0) {
      return res.json(initialProjects);
    }
    res.json(projects);
  } catch (error) {
    res.json(initialProjects);
  }
});

// @route   GET /api/experiences
router.get('/experiences', async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ createdAt: -1 });
    if (!experiences || experiences.length === 0) {
      return res.json(initialExperiences);
    }
    res.json(experiences);
  } catch (error) {
    res.json(initialExperiences);
  }
});

// @route   GET /api/skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find();
    if (!skills || skills.length === 0) {
      return res.json(initialSkills);
    }
    res.json(skills);
  } catch (error) {
    res.json(initialSkills);
  }
});

export default router;
