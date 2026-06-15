import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { Mail } from 'lucide-react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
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
      {/* Animated bubbles with mouse parallax */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mousePosition.x * 0.02, y: mousePosition.y * 0.02 }}
        className="absolute left-0 top-[55%] w-[420px] h-[420px] rounded-full bg-[#D5A8F4] opacity-70"
      />
      <motion.div
        animate={{ y: [0, 16, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mousePosition.x * -0.015, y: mousePosition.y * 0.015 }}
        className="absolute right-[-120px] bottom-[-120px] w-[280px] h-[280px] rounded-full bg-[#D5A8F4] opacity-70"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mousePosition.x * 0.03, y: mousePosition.y * 0.01 }}
        className="absolute left-[80px] top-[180px] w-[70px] h-[70px] rounded-full bg-[#E6A1F7]"
      />
      <motion.div
        animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mousePosition.x * -0.02, y: mousePosition.y * 0.02 }}
        className="absolute right-[60px] top-[60px] w-[110px] h-[110px] rounded-full bg-[#D5A8F4] opacity-60"
      />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mousePosition.x * 0.025, y: mousePosition.y * -0.015 }}
        className="absolute right-[170px] top-[140px] w-[36px] h-[36px] rounded-full bg-[#E6A1F7] opacity-80"
      />

      <div className="max-w-[1200px] mx-auto px-8 w-full z-10">
        <div className="grid lg:grid-cols-[42%_58%] items-center gap-4">
          <div className="flex justify-center lg:justify-center lg:translate-x-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bg-transparent"
            >
              {/* Gradient glow behind image */}
              <div className="absolute -z-10 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-purple-400/30 to-pink-400/20 blur-3xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                <img
                  src="/image.png"
                  alt="Yugandhara"
                  className="w-[360px] lg:w-[430px] object-contain block bg-transparent"
                  style={{ background: "transparent" }}
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="text-center lg:text-left flex flex-col items-center lg:items-start order-1 lg:order-2 lg:pl-32 lg:-translate-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-1 relative -ml-8 lg:-ml-10"
            >
              <img
                src="/hello-text.png"
                alt="Hello!"
                className="w-[270px] lg:w-[310px] object-contain"
              />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[34px] font-bold text-[#1a1a2e] mb-1 font-sans"
            >
              I'm Yugandhara Patil
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[20px] font-semibold text-[#6C4AE3] mb-4 font-sans"
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base text-text-muted max-w-md mb-6 leading-relaxed font-medium"
            >
              I build modern, responsive and user-friendly web applications that solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <motion.a
                whileHover={{
                  y: -4,
                  scale: 1.02,
                  boxShadow: '0 10px 25px -8px rgba(108,74,227,0.6)'
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                href="#projects"
                className="px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-[#6C4AE3] to-[#D47CF3] text-white shadow-lg transition-shadow duration-200 text-sm"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                href="#contact"
                className="px-6 py-2.5 rounded-xl font-semibold border-2 border-[#6C4AE3] text-[#6C4AE3] bg-transparent hover:bg-purple-50 transition-colors duration-200 text-sm"
              >
                Contact Me
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex gap-4 mt-8"
            >
              <motion.a
                whileHover={{
                  y: -5,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                href="https://github.com/yugandhara-patil"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 hover:text-purple-700 transition-colors hover:shadow-xl"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </motion.a>
              <motion.a
                whileHover={{
                  y: -5,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                href="https://www.linkedin.com/in/yugandhara-patil-05b08528b"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 hover:text-purple-700 transition-colors hover:shadow-xl"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </motion.a>
              <motion.a
                whileHover={{
                  y: -5,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                href="mailto:yugandharajitendrasingh.10@gmail.com"
                className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 hover:text-purple-700 transition-colors hover:shadow-xl"
                aria-label="Email"
              >
                <Mail size={18} />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}