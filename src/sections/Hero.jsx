import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { Mail } from 'lucide-react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#ECEAF5]"
    >
      {/* Background lavender decorative shapes - static & clean */}
      <div
        style={{ transform: `translate3d(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px, 0)` }}
        className="absolute left-0 top-[55%] w-[420px] h-[420px] rounded-full bg-[#D5A8F4] opacity-50 filter blur-3xl pointer-events-none transition-transform duration-700 ease-out"
      />
      <div
        style={{ transform: `translate3d(${mousePosition.x * -0.015}px, ${mousePosition.y * 0.015}px, 0)` }}
        className="absolute right-[-100px] bottom-[-100px] w-[300px] h-[300px] rounded-full bg-[#D5A8F4] opacity-50 filter blur-3xl pointer-events-none transition-transform duration-700 ease-out"
      />

      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 w-full z-10 pt-16 lg:pt-0">
        <div className="grid lg:grid-cols-[46%_54%] items-end gap-6 lg:gap-8">
          {/* Profile Image Column - 1. Hero Image First: Unveiled slowly from top to bottom like a poster, stationary once revealed */}
          <div className="flex justify-center lg:justify-center order-2 lg:order-1 self-end translate-y-3 sm:translate-y-6 lg:translate-y-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0 }}
              className="relative bg-transparent flex justify-center items-end"
            >
              {/* Clean, subtle soft lavender aura grounded behind image */}
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 1.05, delay: 0.08 },
                  },
                }}
                className="absolute -z-10 w-[340px] sm:w-[440px] lg:w-[480px] h-[340px] sm:h-[440px] lg:h-[480px] rounded-full bg-purple-300/25 blur-3xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              />

              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
                    WebkitClipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
                  },
                  visible: {
                    opacity: 1,
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    WebkitClipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    transition: {
                      duration: 1.1,
                      delay: 0.08,
                      ease: [0.25, 0.1, 0.25, 1],
                    },
                  },
                }}
              >
                <img
                  src="/image.png"
                  alt="Yugandhara Patil"
                  className="h-auto max-h-[480px] sm:max-h-[560px] lg:max-h-[640px] w-auto max-w-[340px] sm:max-w-[430px] lg:max-w-[490px] object-contain block mx-auto bg-transparent drop-shadow-[0_12px_24px_rgba(147,51,234,0.18)]"
                  style={{ background: 'transparent' }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Text & Introduction Column */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start order-1 lg:order-2 lg:pl-16 pb-8 lg:pb-16">
            {/* 2. Hello: Slides in smoothly from the left like it was before */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-1 relative -ml-6 lg:-ml-8"
            >
              <img
                src="/hello-text.png"
                alt="Hello!"
                className="w-[260px] lg:w-[300px] object-contain"
              />
            </motion.div>

            {/* 3. Yugandhara Patil Name: Enters smoothly from below after Hello appears */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: 1.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[32px] sm:text-[38px] font-bold text-[#1a1a2e] mb-1 font-heading leading-tight"
            >
              I'm Yugandhara Patil
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: 1.9,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="text-[19px] sm:text-[21px] font-semibold text-[#6C4AE3] mb-3 font-heading"
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: 2.05,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="text-sm sm:text-base text-text-muted max-w-md mb-6 leading-relaxed font-medium"
            >
              I build modern, responsive and user-friendly web applications that solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: 2.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <motion.a
                whileHover={{
                  y: -2,
                  boxShadow: '0 8px 20px -6px rgba(108,74,227,0.5)',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                href="#projects"
                className="px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-[#6C4AE3] to-[#D47CF3] text-white shadow-md transition-all duration-200 text-sm"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={{
                  y: -2,
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                href="#contact"
                className="px-6 py-2.5 rounded-xl font-semibold border-2 border-[#6C4AE3] text-[#6C4AE3] bg-transparent hover:bg-purple-50/80 transition-all duration-200 text-sm"
              >
                Contact Me
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: 2.35,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="flex gap-3.5 mt-7"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                href="https://github.com/yugandhara-patil"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-purple-600 hover:text-purple-700 hover:shadow-md transition-all duration-200 border border-purple-100"
                aria-label="GitHub"
              >
                <GithubIcon size={17} />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                href="https://www.linkedin.com/in/yugandhara-patil-05b08528b"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-purple-600 hover:text-purple-700 hover:shadow-md transition-all duration-200 border border-purple-100"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
                href="mailto:yugandharajitendrasingh.10@gmail.com"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-purple-600 hover:text-purple-700 hover:shadow-md transition-all duration-200 border border-purple-100"
                aria-label="Email"
              >
                <Mail size={17} />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
