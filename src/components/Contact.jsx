import { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';

const CONTACT_EMAIL = 'caulfutymathieu@gmail.com'; // Replace with your email
const LINKEDIN_URL = 'https://www.linkedin.com/in/caul-m'; // Replace with your exact URL
const GITHUB_URL = 'https://github.com/mathieu-caulfuty'; // Replace with your exact URL
const RESUME_PATH = '/Mathieu_Caulfuty_Resume.pdf'; // Put your PDF in the /public folder
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrwvnp'; // Optional: Formspree URL

const Contact = ({ isLight }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!FORMSPREE_ENDPOINT) {
      const subject = encodeURIComponent(`Message from ${form.name}`);
      const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl border outline-none transition-colors text-sm ${
    isLight
      ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0052FF]'
      : 'bg-[#030712]/70 border-slate-700 text-white placeholder:text-slate-500 focus:border-[#0052FF]'
  }`;

  return (
    <section id="contact" className="relative max-w-7xl mx-auto px-6 pt-20 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left Column: Direct Links & Resume */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
              Contact
            </p>
            <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
              Get in touch.
            </h2>
            <p className={`mt-4 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
              Open to conversations with recruiters, school admissions teams, and
              anyone curious about AI automation, systems engineering, or tech & business.
            </p>
          </div>

          <div
            className={`p-6 rounded-2xl border space-y-5 ${
              isLight
                ? 'bg-white/90 border-slate-200 shadow-sm'
                : 'bg-[#111827] border-[#0052FF]/20'
            }`}
          >
            {/* Email Row */}
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-[#0052FF] font-semibold">
                  Direct Email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`text-sm font-medium truncate block hover:text-[#0052FF] transition-colors ${
                    isLight ? 'text-slate-800' : 'text-slate-200'
                  }`}
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border shrink-0 transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-slate-100 text-slate-700 border-slate-200 hover:border-[#0052FF]'
                    : 'bg-[#030712] text-slate-300 border-slate-700 hover:border-[#0052FF]'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Links + Download Resume */}
            <div className={`border-t pt-5 flex flex-wrap gap-3 ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#0052FF] hover:bg-[#0040CC] text-white transition-colors"
              >
                LinkedIn →
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                  isLight
                    ? 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#0052FF] hover:text-[#0052FF]'
                    : 'bg-[#030712]/70 text-slate-200 border-slate-700 hover:border-[#0052FF] hover:text-white'
                }`}
              >
                GitHub →
              </a>
              <a
                href={RESUME_PATH}
                download
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                  isLight
                    ? 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#0052FF] hover:text-[#0052FF]'
                    : 'bg-[#030712]/70 text-slate-200 border-slate-700 hover:border-[#0052FF] hover:text-white'
                }`}
              >
                Download CV ↓
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Compact Message Form */}
        <div
          className={`lg:col-span-6 p-6 md:p-7 rounded-2xl border ${
            isLight
              ? 'bg-white/90 border-slate-200 shadow-sm'
              : 'bg-[#111827] border-[#0052FF]/20'
          }`}
        >
          <p className={`text-sm font-bold mb-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            Send a quick note
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                className={inputClass}
              />
            </div>

            <textarea
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className={`${inputClass} resize-none`}
            />

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-6 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0040CC] text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="text-sm font-medium text-emerald-500">Sent! Thank you.</p>
              )}
              {status === 'error' && (
                <p className="text-sm font-medium text-red-500">Error—try direct email.</p>
              )}
            </div>
          </form>
        </div>
      </motion.div>

      <footer
        className={`mt-20 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
          isLight ? 'border-slate-200 text-slate-500' : 'border-slate-800 text-slate-400'
        }`}
      >
        <p>© {new Date().getFullYear()} Mathieu Caulfuty. Built with React & Tailwind CSS.</p>
        <p>Technology meets business.</p>
      </footer>
    </section>
  );
};

export default Contact;