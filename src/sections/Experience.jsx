import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';

const educationData = [
  {
    institution: "Pune Vidyarthi Griha's College of Engineering, Nashik",
    degree: 'B.E. Artificial Intelligence and Data Science',
    duration: '2024–2027',
    score: 'SGPA: 8.87',
    location: 'Nashik, Maharashtra',
    description: 'Pursuing undergraduate degree in AI & Data Science with coursework in Machine Learning, System Architecture, Algorithms, and Distributed Systems.',
  },
  {
    institution: 'K. K. Wagh Polytechnic, Nashik',
    degree: 'Diploma in Artificial Intelligence and Machine Learning',
    duration: '2021–2024',
    score: 'Score: 86%',
    location: 'Nashik, Maharashtra',
    description: 'Completed 3-year technical diploma focusing on core Python, database systems, statistical data analysis, and fundamental AI model development.',
  },
  {
    institution: 'Gems English Medium School, Nashik',
    degree: 'SSC (10th)',
    duration: '2021',
    score: 'Score: 91%',
    location: 'Nashik, Maharashtra',
    description: 'Completed secondary school certificate with high academic distinction, demonstrating strong foundations in science and mathematics.',
  },
];

const experienceData = [
  {
    role: 'AI/ML Intern',
    company: 'Technokraft Pvt. Ltd.',
    duration: 'January 2026',
    location: 'Nashik, India',
    responsibilities: [
      'Data preprocessing, model development, testing and implementation.',
      'Developed Power BI dashboards to visualise data and track key metrics.',
      'Supported AI/ML and data-driven projects.',
    ],
  },
  {
    role: 'AI/ML Virtual Intern 6.0',
    company: 'Virtual Internship Program',
    duration: '2 Months',
    location: 'Remote',
    summary: 'Completed virtual internship working on real-world projects such as AI Knowledge Graph Builders.',
    responsibilities: [
      'Gained hands-on experience in complex data processing and practical model implementation.',
      'Created backend pipelines to map entities for automated knowledge graph generation.',
    ],
  },
];

export default function Experience() {
  // Education distinct sequential upward entrance variants
  const educationContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.08,
      },
    },
  };

  const educationCardVariants = {
    hidden: { opacity: 0, y: 55, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.35, ease: 'easeOut' },
    },
  };

  // Experience variants
  const experienceContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.08,
      },
    },
  };

  const experienceCardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <div className="space-y-4">
      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 sm:mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 font-heading"
            >
              Education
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
              My academic background and qualifications in Artificial Intelligence and Machine Learning.
            </motion.p>
          </div>

          <motion.div
            variants={educationContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
          >
            {educationData.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={educationCardVariants}
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 35px -10px rgba(168, 85, 247, 0.28)',
                  borderColor: 'rgba(168, 85, 247, 0.5)',
                }}
                transition={{ duration: 0.25 }}
                className="glass-panel p-5 sm:p-6 rounded-3xl border border-purple-150/90 bg-white/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shadow-xs">
                      <GraduationCap size={20} />
                    </div>
                    <motion.span
                      variants={badgeVariants}
                      className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200"
                    >
                      <Award size={11} className="text-purple-600" />
                      {edu.score}
                    </motion.span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-gray-900 font-heading leading-snug mb-1.5">
                    {edu.degree}
                  </h3>

                  <p className="text-xs font-semibold text-purple-700 mb-2.5">
                    {edu.institution}
                  </p>

                  <p className="text-xs text-text-muted leading-relaxed mb-4">
                    {edu.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-purple-100/60 flex flex-wrap items-center justify-between text-[11px] font-medium text-text-muted gap-2">
                  <motion.span
                    variants={badgeVariants}
                    className="flex items-center gap-1.5 bg-white/80 px-2 py-0.5 rounded-md border border-purple-100/60"
                  >
                    <Calendar size={11} className="text-purple-600" />
                    {edu.duration}
                  </motion.span>
                  <motion.span
                    variants={badgeVariants}
                    className="flex items-center gap-1.5 bg-white/80 px-2 py-0.5 rounded-md border border-purple-100/60"
                  >
                    <MapPin size={11} className="text-purple-600" />
                    {edu.location}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 sm:mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 font-heading"
            >
              Work Experience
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
              Hands-on internship roles and real-world project contributions in AI/ML and software systems.
            </motion.p>
          </div>

          <motion.div
            variants={experienceContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
          >
            {experienceData.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={experienceCardVariants}
                whileHover={{
                  y: -4,
                  boxShadow: '0 16px 30px -10px rgba(168, 85, 247, 0.22)',
                  borderColor: 'rgba(168, 85, 247, 0.45)',
                }}
                transition={{ duration: 0.25 }}
                className="glass-panel p-5 sm:p-6 rounded-3xl border border-purple-150/90 bg-white/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                      <Briefcase size={18} />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="flex items-center gap-1 bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full border border-purple-150">
                        <Calendar size={11} />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1 bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full border border-purple-150">
                        <MapPin size={11} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 font-heading mb-1">
                    {exp.role}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-purple-700 mb-3">
                    {exp.company}
                  </p>

                  {exp.summary && (
                    <p className="text-xs text-text-muted mb-3 font-medium italic">
                      "{exp.summary}"
                    </p>
                  )}

                  <div className="space-y-2">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs text-text-muted leading-relaxed">
                        <CheckCircle2 size={13} className="text-purple-600 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-purple-100/60 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600" />
                  <span className="text-[11px] font-medium text-text-muted">
                    Verified Internship Experience
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
