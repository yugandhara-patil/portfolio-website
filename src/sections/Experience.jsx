import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin, GraduationCap } from 'lucide-react';

const experiences = [
  {
    id: 2, type: 'work', role: 'AI/ML Intern', company: 'TechnoKraft Training and Solutions Pvt. Ltd.',
    duration: '45 Days Internship', location: 'Nashik, India',
    summary: 'Worked on data preprocessing and building basic machine learning model architectures.',
    details: [
      'Learned fundamental AI/ML concepts and performed Exploratory Data Analysis (EDA) on datasets.',
      'Developed data preprocessing pipelines for training machine learning algorithms.',
    ],
  },
  {
    id: 3, type: 'work', role: 'AI/ML Virtual Intern 6.0', company: 'Virtual Internship Program',
    duration: '2 Months', location: 'Remote',
    summary: 'Completed virtual internship working on real-world projects such as AI Knowledge Graph Builders.',
    details: [
      'Gained hands-on experience in complex data processing and practical model implementation.',
      'Created backend pipelines to map entities for automated knowledge graph generation.',
    ],
  },
  {
    id: 4, type: 'education', role: 'Bachelor of Engineering (BE) - AI & Data Science', company: "PVG's College of Engineering",
    duration: '2026 - Present', location: 'Nashik, India',
    summary: 'Currently pursuing Bachelor of Engineering in Artificial Intelligence & Data Science.',
    details: [
      'SGPA: 9.2 (5th sem) | 8.45 (4th sem) | 8.41 (3rd sem)',
      'Focusing on machine learning algorithms, database management, and system design.',
    ],
  },
  {
    id: 5, type: 'education', role: 'Diploma in Artificial Intelligence & Machine Learning', company: 'K.K.Wagh Polytechnic',
    duration: '2021 - 2024', location: 'Nashik, India',
    summary: 'Completed 3-year specialized diploma in AI & ML with a score of 86%.',
    details: ['Gained core concepts in Python programming, SQL databases, and elementary AI/ML models.'],
  },
  {
    id: 6, type: 'education', role: '10th SSC', company: 'Gems English Medium School',
    duration: 'Completed in 2021', location: 'India',
    summary: 'Completed secondary education with a score of 91%.',
    details: ['Exhibited strong foundations in science and mathematics.'],
  },
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState(2);
  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.1
      } 
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -40, scale: 0.95 },
    visible: {
      opacity: 1, x: 0, scale: 1,
      transition: { type: 'spring', stiffness: 220, damping: 18, duration: 0.5 },
    },
  };

  return (
    <section id="experience" className="py-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-text-dark font-heading mb-3"
          >
            Education & Experience
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 48, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full mb-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="text-text-muted text-sm max-w-lg mx-auto"
          >
            A timeline of my academic background and professional experience.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="relative border-l-2 border-purple-200 ml-4 space-y-6 py-2"
        >
          {experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div 
                key={exp.id} 
                variants={cardVariants}
                className="relative pl-6 md:pl-8"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                  className={`absolute -left-[13px] top-1.5 text-white p-1 rounded-full border-[3px] border-[#f3f2fa] shadow-sm ${
                    exp.type === 'work' ? 'bg-purple-600' : 'bg-pink-500'
                  }`}
                >
                  {exp.type === 'work' ? <Briefcase size={11} /> : <GraduationCap size={11} />}
                </motion.div>

                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel p-4 sm:p-5 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-purple-100/60 transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-text-dark font-heading leading-snug">
                        {exp.role}
                      </h3>
                      <span className="text-purple-600 font-semibold text-xs">
                        {exp.company}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-text-muted">
                      <span className="flex items-center gap-1 bg-purple-50 px-2 py-0.5 rounded-full text-purple-700">
                        <Calendar size={10} />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1 bg-purple-50 px-2 py-0.5 rounded-full text-purple-700">
                        <MapPin size={10} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-text-muted text-xs leading-relaxed mb-2.5">
                    {exp.summary}
                  </p>

                  <motion.button
                    onClick={() => toggleExpand(exp.id)}
                    whileTap={{ scale: 0.94 }}
                    className="flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-700 hover:underline transition-colors focus:outline-none"
                  >
                    {isExpanded ? (
                      <>
                        Show Less
                        <motion.span animate={{ y: [0, -2, 0] }} transition={{ duration: 0.6, repeat: Infinity }}>
                          <ChevronUp size={13} />
                        </motion.span>
                      </>
                    ) : (
                      <>
                        Show More
                        <motion.span animate={{ y: [0, 2, 0] }} transition={{ duration: 0.6, repeat: Infinity }}>
                          <ChevronDown size={13} />
                        </motion.span>
                      </>
                    )}
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden mt-2 pt-2 border-t border-purple-100/40"
                      >
                        <ul className="list-disc pl-4 space-y-1.5 text-text-muted text-xs leading-relaxed">
                          {exp.details.map((detail, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2, delay: index * 0.05 }}
                              className="marker:text-purple-600"
                            >
                              {detail}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}