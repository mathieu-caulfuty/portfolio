import { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { useLanguage } from '../context/LanguageContext';

const CONTACT_EMAIL = 'caulfutymathieu@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/caul-m';
const GITHUB_URL = 'https://github.com/mathieu-caulfuty';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrwvnp';

// Once you add a French PDF in /public, swap fr to '/Mathieu_Caulfuty_CV_FR.pdf'
const RESUME_PATHS = {
  en: '/Mathieu_Caulfuty_Resume.pdf',
  fr: '/Mathieu_Caulfuty_Resume.pdf',
};

const content = {
  en: {
    eyebrow: 'Contact',
    headline: 'Get in touch.',
    subtitle:
      'Open to conversations with recruiters, school admissions teams, and anyone curious about AI automation, systems engineering, or tech & business.',
    directEmail: 'Direct Email',
    copy: 'Copy',
    copied: 'Copied!',
    downloadCv: 'Download CV ↓',
    formTitle: 'Send a quick note',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'Your email',
    messagePlaceholder: 'Write your message here...',
    sending: 'Sending...',
    send: 'Send Message',
    sent: 'Sent! Thank you.',
    error: 'Error—try direct email.',
    mailtoSubject: (name) => `Message from ${name}`,
    mailtoFrom: 'From',
    footerBuilt: 'Built with React & Tailwind CSS.',
    footerTagline: 'Technology meets business.',
  },
  fr: {
    eyebrow: 'Contact',
    headline: 'Entrons en contact.',
    subtitle:
      "Ouvert aux échanges avec les recruteurs, les équipes d'admission et toute personne intéressée par l'automatisation IA, l'ingénierie systèmes ou le pont entre tech et business.",
    directEmail: 'E-mail direct',
    copy: 'Copier',
    copied: 'Copié !',
    downloadCv: 'Télécharger le CV ↓',
    formTitle: 'Envoyer un message rapide',
    namePlaceholder: 'Votre nom',
    emailPlaceholder: 'Votre e-mail',
    messagePlaceholder: 'Écrivez votre message ici...',
    sending: 'Envoi en cours...',
    send: 'Envoyer le message',
    sent: 'Envoyé ! Merci.',
    error: "Erreur — utilisez l'e-mail direct.",
    mailtoSubject: (name) => `Message de ${name}`,
    mailtoFrom: 'De',
    footerBuilt: 'Conçu avec React & Tailwind CSS.',
    footerTagline: 'Quand la tech rencontre le business.',
  },
};

const Contact = ({ isLight }) => {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;
  const resumePath = RESUME_PATHS[lang] || RESUME_PATHS.en;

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
      const subject = encodeURIComponent(t.mailtoSubject(form.name));
      const body = encodeURIComponent(`${t.mailtoFrom}: ${form.name} (${form.email})\n\n${form.message}`);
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
              {t.eyebrow}
            </p>
            <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
              {t.headline}
            </h2>
            <p className={`mt-4 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
              {t.subtitle}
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
                  {t.directEmail}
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
                {copied ? t.copied : t.copy}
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
                href={resumePath}
                download
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                  isLight
                    ? 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#0052FF] hover:text-[#0052FF]'
                    : 'bg-[#030712]/70 text-slate-200 border-slate-700 hover:border-[#0052FF] hover:text-white'
                }`}
              >
                {t.downloadCv}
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
            {t.formTitle}
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                className={inputClass}
              />
            </div>

            <textarea
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              placeholder={t.messagePlaceholder}
              className={`${inputClass} resize-none`}
            />

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-6 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0040CC] text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === 'sending' ? t.sending : t.send}
              </button>

              {status === 'sent' && (
                <p className="text-sm font-medium text-emerald-500">{t.sent}</p>
              )}
              {status === 'error' && (
                <p className="text-sm font-medium text-red-500">{t.error}</p>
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
        <p>© {new Date().getFullYear()} Mathieu Caulfuty. {t.footerBuilt}</p>
        <p>{t.footerTagline}</p>
      </footer>
    </section>
  );
};

export default Contact;