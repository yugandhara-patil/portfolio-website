import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const WEB3FORMS_ACCESS_KEY = 'ac7b846c-432d-4fb4-8bb9-2f6853aba5cb';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `New message from ${formData.name}`,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white/40 relative overflow-hidden">
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-200/50 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-2xl sm:text-3xl font-extrabold text-text-dark font-heading mb-3"
          >
            Get In Touch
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
            Have an exciting opportunity, a collaborative project idea, or simply want to connect?
            Feel free to reach out via the form or my contact details below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="col-span-12 lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-panel p-7 sm:p-8 rounded-3xl h-full flex flex-col justify-between space-y-7 border border-purple-150">
              <div>
                <h3 className="text-2xl font-bold text-text-dark font-heading mb-2">
                  Contact Information
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mb-6 leading-relaxed">
                  I am available for AI/ML engineering, full-stack software development roles, and collaborative projects.
                </p>

                <div className="space-y-4">
                  {/* Name */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <span className="font-bold text-sm">YP</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Name</span>
                      <span className="text-sm text-text-dark font-semibold">
                        Yugandhara Patil
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Email</span>
                      <a
                        href="mailto:yugandharajitendrasingh.10@gmail.com"
                        className="text-xs sm:text-sm text-text-dark font-semibold hover:text-purple-600 transition-colors break-all"
                      >
                        yugandharajitendrasingh.10@gmail.com
                      </a>
                    </div>
                  </motion.div>

                  {/* Phone */}
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Phone</span>
                      <a
                        href="tel:9096957052"
                        className="text-xs sm:text-sm text-text-dark font-semibold hover:text-purple-600 transition-colors"
                      >
                        +91 9096957052
                      </a>
                    </div>
                  </motion.div>

                  {/* Location */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Location</span>
                      <span className="text-xs sm:text-sm text-text-dark font-semibold">
                        Nashik, Maharashtra
                      </span>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <LinkedinIcon size={18} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">LinkedIn</span>
                      <a
                        href="https://www.linkedin.com/in/yugandhara-patil-05b08528b"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs sm:text-sm text-text-dark font-semibold hover:text-purple-600 transition-colors"
                      >
                        linkedin.com/in/yugandhara-patil-05b08528b
                      </a>
                    </div>
                  </motion.div>

                  {/* GitHub */}
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <GithubIcon size={18} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">GitHub</span>
                      <a
                        href="https://github.com/yugandhara-patil"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs sm:text-sm text-text-dark font-semibold hover:text-purple-600 transition-colors"
                      >
                        github.com/yugandhara-patil
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="bg-purple-50/70 border border-purple-150 p-4 rounded-2xl">
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-purple-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-ping" />
                  Open to exciting new opportunities & internships
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="col-span-12 lg:col-span-7"
          >
            <div className="glass-panel p-7 sm:p-10 rounded-3xl border border-purple-150 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-text-dark mb-1.5">
                      Name *
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'submitting' || status === 'success'}
                      className="w-full px-4 py-3 bg-white/80 border border-purple-150 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-xs sm:text-sm text-text-dark"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-text-dark mb-1.5">
                      Email *
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'submitting' || status === 'success'}
                      className="w-full px-4 py-3 bg-white/80 border border-purple-150 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-xs sm:text-sm text-text-dark"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs sm:text-sm font-semibold text-text-dark mb-1.5">
                    Subject
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'submitting' || status === 'success'}
                    className="w-full px-4 py-3 bg-white/80 border border-purple-150 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-xs sm:text-sm text-text-dark"
                    placeholder="Project inquiry / Opportunity"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-text-dark mb-1.5">
                    Message *
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.005 }}
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'submitting' || status === 'success'}
                    className="w-full px-4 py-3 bg-white/80 border border-purple-150 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-xs sm:text-sm text-text-dark resize-none"
                    placeholder="Tell me how I can help..."
                  />
                </div>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex items-center gap-2 text-green-700 bg-green-50 p-4 rounded-2xl border border-green-200 text-xs sm:text-sm font-semibold"
                    >
                      <CheckCircle size={18} />
                      Message sent successfully! Thank you for getting in touch.
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                      className="flex items-center gap-2 text-red-700 bg-red-50 p-4 rounded-2xl border border-red-200 text-xs sm:text-sm font-semibold"
                    >
                      <AlertCircle size={18} />
                      Please fill out all required fields or check your connection and try again.
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  type="submit"
                  disabled={status === 'submitting' || status === 'success'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message
                      <Send size={17} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
