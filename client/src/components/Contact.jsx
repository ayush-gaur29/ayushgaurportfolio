import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import contactVisual from '../assets/contact-visual.jpg';

const Contact = () => {
  // Controlled Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false,
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.permission) {
      setErrorMessage('Please check the permission box to allow contact.');
      return;
    }

    if (!formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please provide both your email address and a message.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      const templateParams = {
        name: `${formData.firstName} ${formData.lastName}`.trim() || 'Anonymous Client',
        email: formData.email,
        message: formData.message,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus('sent');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        message: '',
        permission: false,
      });

      setTimeout(() => {
        setStatus('idle');
      }, 6000);
    } catch (err) {
      console.error('EmailJS Send Error:', err);
      setStatus('error');
      setErrorMessage('Something went wrong, please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0a0a0a] py-20 sm:py-28 px-4 sm:px-8 lg:px-16 border-t border-white/10 select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="bg-white text-[#111111] rounded-3xl shadow-2xl overflow-hidden px-6 py-10 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Editorial Visual + Overlapping Headline */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full max-w-[380px] mx-auto lg:mx-0">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#121820] shadow-xl">
                  <img
                    src={contactVisual}
                    alt="Contact portrait"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                {/* Overlapping Editorial Heading */}
                <div className="mt-6 lg:mt-0 lg:absolute lg:bottom-8 lg:-right-12 lg:left-8 pointer-events-none">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-[0.22em] text-[#ff2a2a] font-bold mb-2">
                    04 // Reach Me
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-[#111111] lg:text-white lg:drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
                    Contact us
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#555555] lg:text-white/85 max-w-[260px] leading-relaxed">
                    Tell us more about you and we&apos;ll contact you soon.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Minimalist Underline Form */}
            <div className="lg:col-span-7 lg:pl-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-7 sm:gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-8">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-xs font-medium text-[#666666] mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Your first name"
                      required
                      className="w-full bg-transparent border-b border-[#d4d4d4] pb-2.5 text-sm sm:text-base text-[#111111] placeholder-[#a3a3a3] focus:outline-none focus:border-[#111111] transition-colors rounded-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-xs font-medium text-[#666666] mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Your last name"
                      className="w-full bg-transparent border-b border-[#d4d4d4] pb-2.5 text-sm sm:text-base text-[#111111] placeholder-[#a3a3a3] focus:outline-none focus:border-[#111111] transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-transparent border-b border-[#d4d4d4] pb-2.5 text-sm sm:text-base text-[#111111] placeholder-[#a3a3a3] focus:outline-none focus:border-[#111111] transition-colors rounded-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Comments
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or inquiry..."
                    required
                    className="w-full bg-transparent border-b border-[#d4d4d4] pb-2.5 text-sm sm:text-base text-[#111111] placeholder-[#a3a3a3] focus:outline-none focus:border-[#111111] transition-colors resize-none rounded-none"
                  />
                </div>

                {/* Permission & Validation Feedback */}
                <div className="space-y-2.5">
                  <label
                    htmlFor="permission"
                    className="flex items-start gap-3 text-xs sm:text-sm text-[#555555] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      id="permission"
                      checked={formData.permission}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 accent-[#111111] cursor-pointer shrink-0"
                    />
                    <span className="leading-snug">
                      I give permission to contact me at this email address.
                    </span>
                  </label>

                  {errorMessage && (
                    <p className="text-xs font-semibold text-[#ff2a2a] bg-[#ff2a2a]/10 border border-[#ff2a2a]/25 px-3 py-2 rounded-md">
                      ⚠ {errorMessage}
                    </p>
                  )}

                  {status === 'sent' && (
                    <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-md">
                      ✓ Message sent successfully!
                    </p>
                  )}

                  {status === 'error' && !errorMessage && (
                    <p className="text-xs font-semibold text-[#ff2a2a] bg-[#ff2a2a]/10 border border-[#ff2a2a]/25 px-3 py-2 rounded-md">
                      ✕ Failed to send. Please try again.
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto min-w-[160px] px-8 py-3.5 bg-[#111111] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#ff2a2a] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Submit</span>
                    )}
                  </button>

                  <p className="text-[11px] text-[#777777] leading-relaxed max-w-[240px]">
                    By submitting this form, you agree to be contacted regarding your inquiry.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;