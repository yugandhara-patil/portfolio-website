import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#f3f2fa] text-[#1e1b29] antialiased">
      {/* Floating global background elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft blur blobs in corners */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-purple-200 rounded-full filter blur-[100px] opacity-20" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200 rounded-full filter blur-[100px] opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar />

        {/* Sections */}
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="py-8 bg-white/60 border-t border-purple-150/40 text-center text-xs font-semibold text-text-muted">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-heading text-sm text-text-dark font-bold">
              Yugandhara Patil
            </span>
            <p>
              &copy; {new Date().getFullYear()} Yugandhara Patil. All rights reserved. Made with React, Vite & Tailwind CSS.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
