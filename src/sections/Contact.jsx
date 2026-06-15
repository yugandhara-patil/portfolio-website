import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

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
    <section id="contact" className="py-24 bg-white/40 relative overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-3xl sm:text-4xl font-extrabold text-text-dark font-heading mb-4"
          >
            Get In Touch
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
            className="text-text-muted max-w-xl mx-auto"
          >
            Have an exciting project idea, a role open, or just want to say hi? Shoot me a message and let's connect!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 100, damping: 16 }}
            className="col-span-12 lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-panel p-8 rounded-3xl h-full flex flex-col justify-between space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-text-dark font-heading mb-4">
                  Contact Information
                </h3>
                <p className="text-text-muted mb-8 leading-relaxed">
                  Feel free to reach out through the form or email. I'm always open to new opportunities and collaborations.
                </p>

                <div className="space-y-6">
                  <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }} className="flex items-center gap-4">
                    <motion.div whileHover={{ rotate: 15, scale: 1.1 }} className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                      <Mail size={20} />
                    </motion.div>
                    <div>
                      <span className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Email Me</span>
                      <a href="mailto:yugandharajitendrasingh.10@gmail.com" className="text-text-dark font-semibold hover:text-purple-600 transition-colors">
                        yugandharajitendrasingh.10@gmail.com
                      </a>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }} className="flex items-center gap-4">
                    <motion.div whileHover={{ rotate: -15, scale: 1.1 }} className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                      <MapPin size={20} />
                    </motion.div>
                    <div>
                      <span className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Location</span>
                      <span className="text-text-dark font-semibold">
                        Nashik, Maharashtra, India
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="bg-purple-50/50 border border-purple-100 p-5 rounded-2xl">
                <span className="flex items-center gap-2 text-sm font-semibold text-purple-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-ping" />
                  Available for internships & opportunities
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 100, damping: 16 }}
            className="col-span-12 lg:col-span-7"
          >
            <div className="glass-panel p-8 sm:p-10 rounded-3xl shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">Name *</label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'submitting' || status === 'success'}
                      className="w-full px-4 py-3 bg-white/70 border border-purple-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-text-dark"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">Email *</label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'submitting' || status === 'success'}
                      className="w-full px-4 py-3 bg-white/70 border border-purple-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-text-dark"
                      placeholder="hello@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-text-dark mb-2">Subject</label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'submitting' || status === 'success'}
                    className="w-full px-4 py-3 bg-white/70 border border-purple-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-text-dark"
                    placeholder="How can I help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-text-dark mb-2">Message *</label>
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'submitting' || status === 'success'}
                    className="w-full px-4 py-3 bg-white/70 border border-purple-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-text-dark resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex items-center gap-2 text-green-700 bg-green-50 p-4 rounded-2xl border border-green-200 text-sm font-semibold"
                    >
                      <CheckCircle size={18} />
                      Message sent successfully! I will get back to you shortly.
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                      className="flex items-center gap-2 text-red-700 bg-red-50 p-4 rounded-2xl border border-red-200 text-sm font-semibold"
                    >
                      <AlertCircle size={18} />
                      Something went wrong. Please fill out all required fields and try again.
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  type="submit"
                  disabled={status === 'submitting' || status === 'success'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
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