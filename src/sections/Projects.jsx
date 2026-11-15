import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

import prep1 from '../images/prep1.jpeg';
import prep2 from '../images/prep2.jpeg';
import prep3 from '../images/prep3.png';
import prep4 from '../images/prep4.png';

import techfolio1 from '../images/techfolio1.png';
import techfolio2 from '../images/techfolio2.png';
import techfolio3 from '../images/techfolio3.png';
import techfolio4 from '../images/techfolio4.png';
import techfolio5 from '../images/techfolio5.png';

import chatbot1 from '../images/chatbot1.png';
import chatbot2 from '../images/chatbot2.png';
import chatbot3 from '../images/chatbot3.png';
import chatbot4 from '../images/chatbot4.png';

import swabhagya1 from '../images/swabhagya1.png';
import swabhagya2 from '../images/swabhagya2.png';
import swabhagya3 from '../images/swabhagya3.png';
import swabhagya4 from '../images/swabhagya4.png';

const projects = [
  {
    id: 1,
    title: 'Prep – AI-Powered Interview Preparation Platform',
    category: 'AI / Full Stack Platform',
    description: 'An intelligent mock interview platform featuring real-time answer evaluation using Gemini API, voice interaction, an animated virtual avatar, user authentication, and scorecard performance analytics.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'Gemini API'],
    github: 'https://github.com/yugandhara-patil/prep',
    live: 'https://prep-chi-nine.vercel.app/login',
    images: [prep1, prep2, prep3, prep4],
    imageLabels: ['Prep Dashboard', 'Candidate Profile', 'AI Interview Session', 'Performance Analytics'],
  },
  {
    id: 2,
    title: 'TechFoliyo – Developer Portfolio & Networking',
    category: 'Full Stack Platform',
    description: 'A developer showcase and networking platform built with modern web architecture, featuring user authentication, showcase feeds, media upload management, and relational database persistence.',
    tags: ['React.js', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'Supabase'],
    github: 'https://github.com/shreyash-leo/Techfoliyo',
    live: 'https://lnkd.in/gTrHXYiv',
    images: [techfolio1, techfolio2, techfolio3, techfolio4, techfolio5],
    imageLabels: ['Home & Showcase', 'Portfolio Overview', 'Profile Editor', 'Project Details', 'Media Management'],
  },
  {
    id: 3,
    title: 'Admission Enquiry Chatbot',
    category: 'AI / ML Application',
    description: 'An AI-powered institutional assistant that automates student admission queries using natural language processing (NLP) and fine-tuned Hugging Face transformer models.',
    tags: ['Python', 'React.js', 'NLP', 'Hugging Face'],
    github: 'https://github.com/ShreyaShelar08/Admission_Chatbot',
    live: null,
    images: [chatbot1, chatbot2, chatbot3, chatbot4],
    imageLabels: ['Chat Interface', 'Query Processing', 'Bot Responses', 'Admission Knowledge'],
  },
  {
    id: 4,
    title: 'Swabhagya Reality',
    category: 'Real Estate Website',
    description: 'A luxury real estate digital presence featuring responsive layout architectures, smooth micro-animations, property catalogs, and client enquiry forms.',
    tags: ['React.js', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/yugandhara-patil/swabhagya-reality',
    live: 'https://swabhagya-reality.vercel.app',
    images: [swabhagya1, swabhagya2, swabhagya3, swabhagya4],
    imageLabels: ['Hero Showcase', 'Property Catalog', 'Amenities Overview', 'Contact & Enquiry'],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openGallery = (project, index = 0) => {
    if (project.images && project.images.length > 0) {
      setSelectedProject(project);
      setSelectedIndex(index);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.22,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: (direction) => ({
      opacity: 0,
      x: direction === 'left' ? -75 : 75,
      y: 0,
      scale: 0.98,
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white/40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 font-heading"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 56, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full mb-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="text-text-muted max-w-lg mx-auto text-xs sm:text-sm leading-relaxed"
          >
            Production web platforms, intelligent AI systems, and responsive applications engineered with clean code and modern tooling.
          </motion.p>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              custom={idx % 2 === 0 ? 'left' : 'right'}
              variants={cardVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 16px 32px -10px rgba(168, 85, 247, 0.2)',
                borderColor: 'rgba(168, 85, 247, 0.45)',
              }}
              transition={{ duration: 0.2 }}
              className="group h-full flex flex-col justify-between rounded-3xl border border-purple-150/90 bg-white shadow-sm overflow-hidden"
            >
              {/* Window-Style Top Mockup Header & Image Presentation */}
              <div className="relative overflow-hidden bg-[#F6F5FD]">
                {/* Subtle mock browser bar */}
                <div className="px-4 py-2 border-b border-purple-100/60 bg-white/80 flex items-center justify-between text-[11px] text-text-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-150" />
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-100" />
                  </div>
                  <span className="text-[10px] font-mono text-purple-700/80 font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Screenshot Visual */}
                <div
                  className="relative h-48 sm:h-52 w-full overflow-hidden cursor-pointer group/img"
                  onClick={() => openGallery(project, 0)}
                >
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-end justify-between p-3.5 text-white">
                    <span className="text-xs font-semibold bg-purple-600/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-sm inline-flex items-center gap-1.5">
                      <Eye size={13} />
                      View Screenshots ({project.images.length})
                    </span>
                    <span className="text-[10px] font-medium bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
                      Click to expand
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-block text-[10px] font-bold tracking-wider uppercase text-purple-700 bg-purple-50 border border-purple-150 px-2.5 py-0.5 rounded-full">
                    {project.category}
                  </span>
                  <button
                    onClick={() => openGallery(project, 0)}
                    className="text-xs font-semibold text-purple-600 hover:text-purple-800 transition-colors cursor-pointer"
                  >
                    {project.images.length} photos
                  </button>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-150 font-heading">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-[11px] font-semibold text-purple-800 bg-[#EEEDFE] border border-[#AFA9EC]/80 px-2.5 py-0.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-3.5 border-t border-purple-50 text-xs font-semibold">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-150 hover:text-purple-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Repository
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white bg-purple-600 hover:bg-purple-700 transition-all duration-150 shadow-xs ml-auto"
                    >
                      Live Demo
                      <ExternalLink size={12} />
                    </a>
                  )}

                  {!project.live && (
                    <button
                      onClick={() => openGallery(project, 0)}
                      className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 transition-colors ml-auto cursor-pointer"
                    >
                      Screenshots
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative bg-white rounded-3xl p-4 sm:p-6 max-w-4xl w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              style={{ maxHeight: '90vh' }}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-2.5 border-b border-gray-100">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-text-dark font-heading">
                    {selectedProject.title}
                  </h4>
                  <span className="text-[11px] text-text-muted">
                    {selectedProject.imageLabels && selectedProject.imageLabels[selectedIndex]
                      ? `${selectedProject.imageLabels[selectedIndex]} (${selectedIndex + 1}/${selectedProject.images.length})`
                      : `Photo ${selectedIndex + 1} of ${selectedProject.images.length}`}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer text-sm"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Prev/Next Navigation Controls */}
              {selectedProject.images.length > 1 && (
                <>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === 0 ? selectedProject.images.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-md rounded-full p-2.5 text-gray-700 hover:bg-white transition-all cursor-pointer"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} />
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === selectedProject.images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm shadow-md rounded-full p-2.5 text-gray-700 hover:bg-white transition-all cursor-pointer"
                    aria-label="Next"
                  >
                    <ChevronRight size={18} />
                  </motion.button>
                </>
              )}

              {/* Main Image Stage */}
              <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-purple-50/50 p-2" style={{ height: 'calc(80vh - 130px)' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    src={selectedProject.images[selectedIndex]}
                    alt={`${selectedProject.title} screenshot ${selectedIndex + 1}`}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                </AnimatePresence>
              </div>

              {/* Bottom Dot Indicators */}
              {selectedProject.images.length > 1 && (
                <div className="flex justify-center gap-1.5 mt-3.5">
                  {selectedProject.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedIndex(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        i === selectedIndex
                          ? 'w-6 bg-purple-600'
                          : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
