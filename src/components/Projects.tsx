import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const categories = ['all', 'AI', 'Fullstack', 'React Native', 'Java', 'Python', 'react'];

  const og = (repo: string) => `https://opengraph.githubassets.com/1/AjaySingh-a/${repo}`;

  const projects = [
    {
      id: 1,
      title: 'FirstDomino – Prescribing-Cascade Finder',
      description: 'Graph Hacks 2026 build: rebuilds a patient\'s medication story as a FalkorDB graph and finds prescribing cascades — a side effect mistaken for a new illness and treated with another medicine — then asks for the one missing fact a clinician needs.',
      longDescription: 'Built for Graph Hacks 2026 (WeMakeDevs × FalkorDB) with team Kodeline. FirstDomino rebuilds a synthetic patient\'s medication history as a graph and matches it against cited prescribing-cascade patterns by walking medicine → ingredient → ATC drug class in a single Cypher query. An agent asks for the one missing fact most open findings depend on, and only findings linked to a changed fact are re-evaluated. Every fact, finding, agent step and clinician decision is kept as an append-only version chain, with compare-and-set writes to prevent overwrites. Next.js front end, Python API on Railway, FalkorDB with AOF persistence, and an MCP server. All data is synthetic; this is a hackathon prototype, not a medical device.',
      image: og('firstdomino'),
      category: ['AI', 'Python', 'Fullstack'],
      tags: ['FalkorDB', 'Graph / Cypher', 'Python', 'Next.js', 'AI Agents', 'MCP'],
      liveUrl: 'https://firstdomino-web.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/firstdomino',
    },
    {
      id: 2,
      title: 'FluxGuardian – AI Schema-Governance GitHub App',
      description: 'An AI-powered GitHub App that auto-analyzes pull requests with SQL schema changes, posting blast-radius, PII, and owner-impact reports before merge to prevent breaking changes in production.',
      longDescription: 'Built an AI-powered GitHub App that auto-analyzes pull requests with SQL schema changes, posting blast-radius, PII, and owner-impact reports before merge to prevent breaking changes in production. Integrated the Claude (Anthropic) SDK with OpenMetadata column-level lineage to auto-generate safe 3-step migration plans and flag governance gaps and GDPR/PII compliance warnings in under 10 seconds. Engineered multi-surface delivery — GitHub App (JWT + HMAC webhooks), Slack bot, and an MCP server for Claude Desktop — on a FastAPI backend validated by 181 passing tests.',
      image: 'https://raw.githubusercontent.com/AjaySingh-a/fluxguardian/Main/docs/screenshots/Hero-Section.png',
      category: ['AI', 'Python', 'Fullstack'],
      tags: ['Python', 'FastAPI', 'Claude AI', 'OpenMetadata', 'React', 'MCP'],
      liveUrl: 'https://frontend-eight-theta-35.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/fluxguardian',
    },
    {
      id: 3,
      title: 'OOTER – Outdoor Advertising Marketplace',
      description: 'A multi-vendor marketplace engine for outdoor advertising, with real-time booking logic and dynamic pricing to reduce transaction friction. Live on the Google Play Store.',
      longDescription: 'Architected and deployed a multi-vendor marketplace engine, integrating real-time booking logic and dynamic pricing to reduce transaction friction for outdoor advertising. Integrated Supabase DB, Cloudinary for media, Razorpay payments, and Google Maps API for location discovery. Implemented JWT security, microservices with caching, and offline mobile support. Built with React Native, TypeScript, and Spring Boot.',
      image: '/1.png',
      category: ['React Native', 'Java', 'Fullstack'],
      tags: ['React Native', 'TypeScript', 'Spring Boot', 'Supabase', 'Razorpay'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.ajay.s_16.ooterfrontend',
      githubUrl: 'https://github.com/AjaySingh-a/ooter-backend.git',
    },
    {
      id: 4,
      title: 'memdrive – Google Drive Backup for claude-mem',
      description: 'Free, open-source tool that automatically backs up claude-mem\'s long-term memory for Claude Code to your own Google Drive, and restores it on a new machine.',
      longDescription: 'claude-mem gives Claude Code a long-term memory stored on your computer. memdrive keeps a copy of that memory in your own Google Drive, automatically, so it survives a broken laptop and moves with you to a new computer. One-line installers for macOS, Linux and Windows; your data never touches any third-party server. Free and open source, with its own website and privacy policy.',
      image: og('memdrive'),
      category: ['AI'],
      tags: ['TypeScript', 'Claude Code', 'Google Drive API', 'CLI', 'Open Source'],
      liveUrl: 'https://ajaysingh-a.github.io/memdrive/',
      githubUrl: 'https://github.com/AjaySingh-a/memdrive',
    },
    {
      id: 5,
      title: 'AutoForge – Multi-Agent AI Dev System',
      description: 'A multi-agent AI development platform where Planner, Developer, Reviewer, Fixer and DevOps agents work together to plan, generate, review, fix and deploy code.',
      longDescription: 'AutoForge automates the software development lifecycle with seven specialised AI agents: a Planner that breaks tasks into roadmaps, a Developer that generates code, a Reviewer and a Fixer that find and resolve issues, a DevOps agent for deployment and CI/CD, plus Cline CLI code generation and CodeRabbit-powered GitHub PR reviews. Built as a hackathon full-stack AI system in TypeScript.',
      image: og('AutoForge'),
      category: ['AI', 'Fullstack'],
      tags: ['TypeScript', 'Multi-Agent AI', 'Cline', 'CodeRabbit', 'CI/CD'],
      liveUrl: 'https://auto-forge-backend.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/AutoForge',
    },
    {
      id: 6,
      title: 'Kodeline – Design & Development Studio',
      description: 'Website for Kodeline, a design and development studio based in Delhi, working worldwide. Built with Next.js 15, GSAP and Framer Motion, with a Supabase-backed admin.',
      longDescription: 'Kodeline is a design and development studio building digital experiences that are clean, functional, and impactful. The site is built with Next.js 15 (App Router), React 19, Tailwind CSS 4, GSAP and Framer Motion animations, with Supabase powering the admin area and contact pipeline.',
      image: og('Kodeline'),
      category: ['react', 'Fullstack'],
      tags: ['Next.js', 'TypeScript', 'GSAP', 'Supabase', 'Tailwind CSS'],
      liveUrl: 'https://kodeline-five.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/Kodeline',
    },
    {
      id: 7,
      title: 'Sachify – Fake News Detector',
      description: 'A full-stack fake news detection app that classifies headlines as Real or Fake using TF-IDF and Logistic Regression, with real-time prediction through Django REST APIs.',
      longDescription: 'Built a fake news classifier using TF-IDF and Logistic Regression with real-time prediction via Django REST APIs. Implemented a user-facing quiz module to demonstrate NLP-based model predictions on live and bulk headlines, and a responsive React.js frontend with CSV upload support for bulk testing and live headline validation.',
      image: '/live news.png',
      category: ['AI', 'Python', 'react', 'Fullstack'],
      tags: ['React', 'Python', 'Django REST', 'TF-IDF', 'scikit-learn'],
      liveUrl: 'https://fake-news-detector-gules.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/Fake-news-detector',
    },
    {
      id: 8,
      title: 'Spur AI Chat – Support Agent',
      description: 'A full-stack AI customer-support chat widget for a fictional store, powered by Claude, with a Node.js/Express backend and SvelteKit front end.',
      longDescription: 'An AI live-chat support agent built as a take-home assignment: an embeddable chat widget for a fictional store (Bloom & Co) that answers customer questions with Anthropic Claude (Haiku). Node.js + TypeScript + Express backend, SvelteKit frontend, and SQLite for conversation storage.',
      image: og('spur-ai-chat'),
      category: ['AI', 'Fullstack'],
      tags: ['TypeScript', 'Express', 'SvelteKit', 'Claude AI', 'SQLite'],
      liveUrl: 'https://spur-ai-chat-bice.vercel.app',
      githubUrl: 'https://github.com/AjaySingh-a/spur-ai-chat',
    },
    {
      id: 9,
      title: 'Capsool',
      description: 'An on-demand medicine delivery platform where nearby pharmacies compete in a real-time bidding system to offer the best price and fastest delivery.',
      longDescription: 'Capsool is an on-demand medicine delivery platform that connects customers with nearby pharmacies through a real-time bidding system. Customers place orders, and multiple pharmacies compete by bidding to offer the best price and fastest delivery. The app ensures affordable pricing, real-time updates, and seamless order tracking. Built with a React Native frontend and a Java Spring Boot backend.',
      image: '/capsool.png',
      category: ['Fullstack', 'Java', 'React Native'],
      tags: ['React Native', 'Spring Boot', 'TypeScript', 'Java'],
      liveUrl: '',
      githubUrl: 'https://github.com/AjaySingh-a/Capsool-PharmacyApp',
    },
    {
      id: 10,
      title: 'Personal Finance Management System',
      description: 'A Spring Boot REST backend for tracking personal finances, with JWT-based authentication, PostgreSQL storage and Swagger API docs.',
      longDescription: 'A personal finance management backend built with Java and Spring Boot. Uses Spring Security with JWT-based authentication and authorization, Spring Data JPA/Hibernate on PostgreSQL with versioned SQL migrations, and OpenAPI (Swagger UI) documentation.',
      image: '/expenses.png',
      category: ['Java'],
      tags: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL'],
      liveUrl: '',
      githubUrl: 'https://github.com/AjaySingh-a/-Personal-Finance-Management-System',
    },
    {
      id: 11,
      title: 'CryptoForge',
      description: 'A cryptocurrency explorer with information on every listed coin, interactive charts and real-time data to help users make informed investment decisions.',
      longDescription: 'CryptoForge offers detailed information on every cryptocurrency currently available, helping users make informed decisions about their investments. Built with React and Tailwind CSS, with interactive charts and real-time data updates.',
      image: '/cryptoforge.png',
      category: ['react'],
      tags: ['React', 'TailwindCSS'],
      liveUrl: 'https://crypto-forge-umber.vercel.app/',
      githubUrl: 'https://github.com/AjaySingh-a/CryptoForge',
    },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category.includes(selectedCategory));

  return (
    <div className="min-h-screen px-6 pt-24 pb-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Featured Projects</h1>
          <div className="w-24 h-1 bg-red-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Recent work across AI agents, graph reasoning, developer tools, mobile apps and full-stack platforms.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === category
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Filter size={16} />
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-4">
                      {project.liveUrl && (
                        <motion.a
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="p-3 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={20} />
                        </motion.a>
                      )}
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source on GitHub`}
                        className="p-3 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={20} />
                      </motion.a>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category.map(
                        cat => cat.charAt(0).toUpperCase() + cat.slice(1)
                      ).join(', ')}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-red-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject);
                  if (!project) return null;
                  
                  return (
                    <>
                      <div className="relative">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-64 object-cover rounded-t-2xl"
                        />
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                      
                      <div className="p-8">
                        <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                          {project.longDescription}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex gap-4">
                          {project.liveUrl && (
                            <motion.a
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
                            >
                              <ExternalLink size={20} />
                              Live Demo
                            </motion.a>
                          )}
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-gray-600 hover:border-gray-400 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
                          >
                            <Github size={20} />
                            Github
                          </motion.a>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;
