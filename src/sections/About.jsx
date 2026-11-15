import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  // Left profile card swipes in smoothly from the left side
  const leftCardVariants = {
    hidden: { opacity: 0, x: -75 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Right content container with staggered entrance
  const rightContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.08,
      },
    },
  };

  // Right content items come smoothly and a little slow from downside
  const rightItemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="about" className="py-20 sm:py-24 bg-white/40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-text-dark font-heading mb-3"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 56, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="h-1 bg-purple-600 mx-auto rounded-full mb-4"
          />
        </div>

        {/* Two-Column Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* LEFT SIDE: Attractive Profile Information Card */}
          <motion.div
            variants={leftCardVariants}
            className="col-span-12 lg:col-span-5"
          >
            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-purple-150/90 shadow-sm bg-white/80 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-purple-100">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                  Profile Information
                </span>
              </div>

              {/* Information Items */}
              <div className="space-y-3.5">
                {/* College */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F8F7FD] border border-[#E8E4FD]">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                    <GraduationCap size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                      College
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-text-dark block leading-snug">
                      PVG's COE, Nashik
                    </span>
                  </div>
                </div>

                {/* Degree */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F8F7FD] border border-[#E8E4FD]">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                    <Award size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                      Degree
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-text-dark block leading-snug">
                      B.E. AI & DS
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F8F7FD] border border-[#E8E4FD]">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                      Location
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-text-dark block leading-snug">
                      Nashik, Maharashtra
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Heading, Name, Introduction, Buttons, and Availability */}
          <motion.div
            variants={rightContainerVariants}
            className="col-span-12 lg:col-span-7 flex flex-col justify-center"
          >
            {/* 1. First: AI & DS and YUGANDHARA PATIL */}
            <motion.div variants={rightItemVariants} className="mb-4">
              <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-purple-600 block mb-1 font-heading">
                AI & DS
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-dark font-heading tracking-tight">
                YUGANDHARA PATIL
              </h3>
            </motion.div>

            {/* 2. Then: Introduction Paragraph */}
            <motion.p
              variants={rightItemVariants}
              className="text-sm sm:text-base text-text-muted leading-relaxed font-normal mb-6"
            >
              I am an Artificial Intelligence and Data Science engineering student at Pune Vidyarthi Griha's College of Engineering, Nashik. I have experience building full-stack applications using Java and modern web technologies, along with working knowledge of AI/ML and database technologies. I enjoy developing practical software solutions and exploring new technologies.
            </motion.p>

            {/* 3. Then: Two Working Buttons */}
            <motion.div
              variants={rightItemVariants}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-sm hover:shadow-md transition-all duration-200"
              >
                Get In Touch
                <ArrowRight size={14} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-all duration-200"
              >
                View Projects
              </a>
            </motion.div>

            {/* 4. Then: Below the buttons: Open for full-stack & AI/ML opportunities */}
            <motion.div
              variants={rightItemVariants}
              className="flex items-center gap-2 text-xs font-medium text-text-muted"
            >
              <Sparkles size={14} className="text-purple-600 shrink-0" />
              <span>Open for full-stack & AI/ML opportunities</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
