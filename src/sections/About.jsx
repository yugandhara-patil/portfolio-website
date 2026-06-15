import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Code2, Globe } from 'lucide-react';

const stats = [
  { icon: <Code2 size={24} className="text-purple-600" />, count: '10+', label: 'Projects Built' },
  { icon: <Globe size={24} className="text-purple-600" />, count: 'Web & AI', label: 'Development' },
  { icon: <Award size={24} className="text-purple-600" />, count: 'Problem', label: 'Solver' },
  { icon: <BookOpen size={24} className="text-purple-600" />, count: 'Quick', label: 'Learner' },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.85, rotate: -3 },
    visible: {
      opacity: 1, y: 0, scale: 1, rotate: 0,
      transition: { type: 'spring', stiffness: 260, damping: 18 },
    },
  };

  return (
    <section id="about" className="py-24 bg-white/40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-3xl sm:text-4xl font-extrabold text-text-dark font-heading mb-4"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 64, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 100, damping: 16 }}
            className="col-span-12 lg:col-span-7 space-y-6 text-text-muted text-lg leading-relaxed"
          >
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="text-2xl font-bold text-text-dark font-heading"
            >
              Artificial Intelligence & Data Science Student & Developer
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              I am Yugandhara Patil, a BE student in Artificial Intelligence & Data Science with a strong interest in software development, machine learning, and data-driven solutions.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              I enjoy building web applications, exploring emerging technologies, and continuously improving my technical and problem-solving skills through hands-on projects.
            </motion.p>
          </motion.div>

          <div className="col-span-12 lg:col-span-5">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: '-100px' }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{
                    y: -10,
                    scale: 1.06,
                    rotate: [0, -2, 2, 0],
                    boxShadow: '0 14px 30px -10px rgba(147, 51, 234, 0.4)',
                    transition: { duration: 0.3 },
                  }}
                  className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center cursor-default"
                >
                  <motion.div
                    className="p-3 bg-purple-100 rounded-full mb-4"
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    {stat.icon}
                  </motion.div>
                  <span className="text-3xl font-extrabold text-text-dark font-heading">
                    {stat.count}
                  </span>
                  <span className="text-sm text-text-muted mt-1">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}