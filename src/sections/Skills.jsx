import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Server,
  Database,
  Cpu,
  Boxes,
  Users,
  Layers,
  Sparkles,
  GitBranch,
  Repeat,
  Lightbulb,
  MessageSquare,
  Award,
  Zap,
  BarChart3,
  Coffee,
  Palette,
  Cloud,
  Smile,
  Network,
  Binary,
  Table,
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';

const skillCategories = [
  {
    category: 'Programming',
    icon: <Code size={17} className="text-purple-600" />,
    skills: [
      { name: 'Java', icon: <Coffee size={15} /> },
      { name: 'SQL', icon: <Database size={15} /> },
    ],
  },
  {
    category: 'Frameworks & Tools',
    icon: <Server size={17} className="text-purple-600" />,
    skills: [
      { name: 'React.js', icon: <Layers size={15} /> },
      { name: 'Node.js', icon: <Server size={15} /> },
      { name: 'Spring Boot', icon: <Zap size={15} /> },
      { name: 'Tailwind CSS', icon: <Palette size={15} /> },
      { name: 'Git', icon: <GitBranch size={15} /> },
      { name: 'GitHub', icon: <GithubIcon size={15} /> },
    ],
  },
  {
    category: 'Databases',
    icon: <Database size={17} className="text-purple-600" />,
    skills: [
      { name: 'MySQL', icon: <Database size={15} /> },
      { name: 'PostgreSQL', icon: <Database size={15} /> },
      { name: 'Supabase', icon: <Cloud size={15} /> },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: <Cpu size={17} className="text-purple-600" />,
    skills: [
      { name: 'TensorFlow', icon: <Cpu size={15} /> },
      { name: 'Scikit-learn', icon: <BarChart3 size={15} /> },
      { name: 'Pandas', icon: <Table size={15} /> },
      { name: 'NumPy', icon: <Binary size={15} /> },
      { name: 'NLP', icon: <Sparkles size={15} /> },
      { name: 'Hugging Face', icon: <Smile size={15} /> },
      { name: 'Gemini API', icon: <Sparkles size={15} /> },
    ],
  },
  {
    category: 'Concepts',
    icon: <Boxes size={17} className="text-purple-600" />,
    skills: [
      { name: 'OOP', icon: <Boxes size={15} /> },
      { name: 'REST APIs', icon: <Network size={15} /> },
      { name: 'CI/CD', icon: <Repeat size={15} /> },
    ],
  },
  {
    category: 'Soft Skills',
    icon: <Users size={17} className="text-purple-600" />,
    skills: [
      { name: 'Leadership', icon: <Award size={15} /> },
      { name: 'Teamwork', icon: <Users size={15} /> },
      { name: 'Communication', icon: <MessageSquare size={15} /> },
      { name: 'Problem-Solving', icon: <Lightbulb size={15} /> },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.05,
      },
    },
  };

  // Cards come fast one after another from downside
  const cardVariants = {
    hidden: { opacity: 0, y: 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 font-heading"
          >
            Technical Skillset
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
            Core technologies, developer tools, AI/ML libraries, and software engineering practices I work with.
          </motion.p>
        </div>

        {/* Clean, Premium Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {skillCategories.map((section, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -3,
                boxShadow: '0 12px 24px -8px rgba(168, 85, 247, 0.16)',
                borderColor: 'rgba(168, 85, 247, 0.4)',
              }}
              transition={{ duration: 0.2 }}
              className="glass-panel p-5 rounded-2xl border border-purple-150/90 bg-white/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Category Header without number count label */}
                <div className="flex items-center gap-2.5 pb-3 mb-3.5 border-b border-purple-100/70">
                  <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                    {section.icon}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 font-heading">
                    {section.category}
                  </h3>
                </div>

                {/* Skill Tiles */}
                <div className="grid grid-cols-2 gap-2">
                  {section.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="
                        group flex items-center gap-2
                        p-2.5 rounded-xl
                        bg-[#F8F7FD] hover:bg-gradient-to-r hover:from-[#EEEDFE] hover:to-[#E8E4FD]
                        border border-[#E4E0FB] hover:border-[#AFA9EC]
                        transition-all duration-200 cursor-default select-none
                        hover:-translate-y-0.5 hover:shadow-xs
                      "
                    >
                      <span className="w-5 h-5 rounded-md bg-white text-purple-700 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 group-hover:text-purple-600 transition-transform duration-200">
                        {skill.icon}
                      </span>
                      <span className="text-xs font-semibold text-text-dark group-hover:text-purple-900 truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
