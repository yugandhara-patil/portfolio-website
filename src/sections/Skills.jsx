import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Terminal, Database } from 'lucide-react';

const skillCategories = [
  { id: 'programming', title: 'Programming & Cores', icon: <Code size={16} />, skills: ['Python', 'Java', 'OOP', 'DSA', 'SQL & Database Design'] },
  { id: 'ai_ml', title: 'AI / ML & Tools', icon: <Server size={16} />, skills: ['TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'EDA', 'Model Evaluation'] },
  { id: 'mobile_web', title: 'Mobile & Web Dev', icon: <Terminal size={16} />, skills: ['Android Studio', 'React.js', 'HTML / CSS / JS', 'SQL Databases', 'API Integrations'] },
  { id: 'design_soft', title: 'Design & Processes', icon: <Database size={16} />, skills: ['Figma UI/UX', 'Project Management', 'Teamwork', 'Critical Thinking', 'Time Management'] },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('programming');
  const active = skillCategories.find((c) => c.id === activeTab);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const chipVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.7, rotate: -5 },
    visible: {
      opacity: 1, y: 0, scale: 1, rotate: 0,
      transition: { type: 'spring', stiffness: 300, damping: 15 },
    },
    exit: { opacity: 0, scale: 0.7, transition: { duration: 0.1 } },
  };

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4"
          >
            Technical Skillset
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 64, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed"
          >
            A curated summary of technologies, tools, and practices I specialise
            in to bring modern solutions to life.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-100px' }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {skillCategories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-full
                  text-sm font-semibold border transition-colors duration-150
                  ${isActive
                    ? 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-300/50'
                    : 'bg-[#EEEDFE] text-[#3C3489] border-[#AFA9EC] hover:border-purple-400 hover:bg-[#E2DFFC]'
                  }
                `}
              >
                {cat.icon}
                {cat.title}
              </motion.button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            className="flex flex-wrap justify-center gap-3"
          >
            {active.skills.map((skill) => (
              <motion.span
                key={skill}
                variants={chipVariants}
                whileHover={{
                  scale: 1.1,
                  y: -4,
                  rotate: [-1, 1, -1, 0],
                  backgroundColor: '#7F77DD',
                  color: '#ffffff',
                  borderColor: '#7F77DD',
                  boxShadow: '0 10px 22px -6px rgba(124, 58, 237, 0.5)',
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
                className="
                  inline-flex items-center
                  px-5 py-2.5 rounded-xl
                  text-sm font-semibold
                  bg-[#EEEDFE] text-[#3C3489] border border-[#AFA9EC]
                  cursor-default select-none
                "
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}