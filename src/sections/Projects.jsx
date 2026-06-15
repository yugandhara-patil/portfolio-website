import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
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
    title: 'Techfolio',
    category: 'Full Stack Platform',
    description: 'Developer portfolio platform with authentication, media uploads, and project showcases.',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    github: 'https://github.com/shreyash-leo/Techfoliyo',
    live: null,
    images: [techfolio1, techfolio2, techfolio3, techfolio4, techfolio5],
  },
  {
    id: 2,
    title: 'Admission Enquiry Chatbot',
    category: 'AI / ML Application',
    description: 'AI-powered chatbot that answers admission-related queries using NLP and Hugging Face models.',
    tags: ['Python', 'React.js', 'NLP', 'Hugging Face'],
    github: 'https://github.com/ShreyaShelar08/Admission_Chatbot',
    live: null,
    images: [chatbot1, chatbot2, chatbot3, chatbot4],
  },
  {
    id: 3,
    title: 'Swabhagya Reality',
    category: 'Real Estate Website',
    description: 'Luxury real estate website with responsive design, animations, and enquiry forms.',
    tags: ['React.js', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/yugandhara-patil/swabhagya-reality',
    live: 'https://swabhagya-reality.vercel.app',
    images: [swabhagya1, swabhagya2, swabhagya3, swabhagya4],
  },
];

function ImageCarousel({ images, title, onClick }) {
  return (
    <div className="relative h-48 w-full overflow-hidden cursor-pointer" onClick={onClick}>
      <motion.img
        src={images[0]}
        alt={title}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <section id="projects" className="py-20 bg-white/40">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 48, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full"
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 18 } },
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col rounded-2xl border border-purple-100 bg-white overflow-hidden hover:border-purple-300 hover:shadow-xl hover:shadow-purple-200/50 transition-all duration-200"
            >
              <ImageCarousel
                images={project.images}
                title={project.title}
                onClick={() => {
                  setSelectedProject(project);
                  setSelectedIndex(0);
                }}
              />

              <div className="flex flex-col flex-1 p-4">
                <span className="inline-block text-[9px] font-bold tracking-widest uppercase text-purple-600 bg-purple-50 border border-purple-100 px-2.5 py-0.5 rounded-full w-fit mb-2">
                  {project.category}
                </span>

                <h3 className="text-base font-extrabold text-gray-900 mb-1.5 group-hover:text-purple-700 transition-colors duration-150">
                  {project.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed mb-3 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.1, backgroundColor: '#7F77DD', color: '#ffffff' }}
                      transition={{ duration: 0.15 }}
                      className="text-[10px] font-semibold text-purple-700 bg-[#EEEDFE] border border-[#AFA9EC] px-2 py-0.5 rounded-md cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-purple-50">
                  <motion.a
                    whileHover={{ scale: 1.05, x: 2 }}
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-purple-700 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    GitHub
                  </motion.a>
                  {project.live && (
                    <motion.a
                      whileHover={{ scale: 1.05, x: 2 }}
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-purple-700 transition-colors ml-auto"
                    >
                      Live Demo
                      <ExternalLink size={13} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
            style={{ overflow: 'hidden' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="relative bg-white rounded-2xl p-4 max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
              style={{ maxHeight: '85vh' }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 text-3xl font-bold text-gray-600 hover:text-gray-900 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-md"
              >
                ×
              </button>

              <motion.button
                whileHover={{ scale: 1.15, x: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === 0 ? selectedProject.images.length - 1 : prev - 1
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.15, x: 2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === selectedProject.images.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition-colors"
              >
                <ChevronRight size={20} />
              </motion.button>

              <div className="flex items-center justify-center" style={{ height: 'calc(85vh - 100px)' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    src={selectedProject.images[selectedIndex]}
                    alt="Project Screenshot"
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                </AnimatePresence>
              </div>

              <div className="flex justify-center gap-2 mt-4">
                {selectedProject.images.map((_, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      i === selectedIndex ? 'bg-purple-600' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}