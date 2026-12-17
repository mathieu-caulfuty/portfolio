import { motion } from 'framer-motion';
import { styles } from '../styles';
import { useLanguage } from '../context/LanguageContext';

const content = {
  en: {
    eyebrow: 'About me',
    headline: 'Technology is only valuable when it solves a real problem.',
    p1: "I'm interested in the intersection of technology and business: understanding how things work, identifying opportunities and turning technical possibilities into practical solutions.",
    p2: "I believe Artificial Intelligence is changing more than just the tools we use. It's changing the way we think, work and create value. I want to help people and businesses understand this transformation and make the most of it.",
    principles: [
      {
        number: '01',
        title: 'Understand technology',
        description:
          'Understand how technology works, what it makes possible and where its limitations are. Especially when it comes to AI.',
      },
      {
        number: '02',
        title: 'Think about the problem',
        description:
          'Start with people and business needs. A technically impressive solution means little if it does not solve a real problem.',
      },
      {
        number: '03',
        title: 'Turn ideas into solutions',
        description:
          'Combine technical knowledge, business understanding and communication to build solutions that create value.',
      },
    ],
    journeyEyebrow: 'My journey',
    journeyHeadline: 'Different experiences. One direction.',
    journey: [
      {
        title: 'A change of direction',
        description:
          'Started studying Physics in Saint-Étienne before discovering my interest in IT.',
      },
      {
        title: 'ESTIAM — IT studies',
        description:
          'Built my foundations in software development, systems, networks and cybersecurity.',
      },
      {
        title: 'moOngy — Systems Administration',
        description:
          'Discovered professional IT, technical support and large-scale infrastructure projects.',
      },
      {
        title: 'Autonia — AI & Entrepreneurship',
        description:
          'Explored how AI-powered voice agents could help small businesses handle customer calls.',
      },
      {
        title: 'International Immersion — United States',
        description:
          'Currently living in the US as an au pair to build full English fluency and adapt to an international environment while preparing for my next role at the intersection of tech and business.',
      },
    ],
    nextEyebrow: "What's next",
    nextHeadline: 'Bridging technology and business.',
    nextDescription:
      "I'm looking to work at the intersection of technology and business, helping organizations understand their challenges, identify opportunities and turn technical possibilities into practical solutions that create real value.",
  },
  fr: {
    eyebrow: 'À propos',
    headline: "La technologie n'a de valeur que lorsqu'elle résout un vrai problème.",
    p1: "Je m'intéresse au croisement entre la technologie et le business : comprendre comment fonctionnent les systèmes, identifier les opportunités et transformer les possibilités techniques en solutions concrètes.",
    p2: "Je suis convaincu que l'intelligence artificielle transforme bien plus que nos outils : elle change notre façon de réfléchir, de travailler et de créer de la valeur. Mon objectif est d'aider les équipes et les entreprises à comprendre cette transformation et à en tirer parti.",
    principles: [
      {
        number: '01',
        title: 'Maîtriser la technologie',
        description:
          "Comprendre comment fonctionne la technologie, ce qu'elle permet réellement et où se situent ses limites — en particulier en matière d'IA.",
      },
      {
        number: '02',
        title: 'Partir du problème métier',
        description:
          "Toujours commencer par les utilisateurs et les enjeux métier. Une solution techniquement impressionnante n'a que peu d'intérêt si elle ne répond pas à un vrai besoin.",
      },
      {
        number: '03',
        title: 'Transformer les idées en solutions',
        description:
          'Allier expertise technique, compréhension business et pédagogie pour concevoir des solutions qui créent une valeur mesurable.',
      },
    ],
    journeyEyebrow: 'Mon parcours',
    journeyHeadline: 'Des expériences variées. Une même direction.',
    journey: [
      {
        title: 'Un changement de cap',
        description:
          "Début d'études en physique à Saint-Étienne avant de découvrir ma passion pour l'informatique.",
      },
      {
        title: 'ESTIAM — Études en informatique',
        description:
          'Construction de bases solides en développement, systèmes, réseaux et cybersécurité.',
      },
      {
        title: 'moOngy — Administration Systèmes',
        description:
          "Découverte de l'IT en entreprise, du support technique et des projets d'infrastructure à grande échelle.",
      },
      {
        title: 'Autonia — IA & Entrepreneuriat',
        description:
          "Conception et déploiement d'agents vocaux IA et d'automatisations pour aider les PME à gérer leurs appels clients.",
      },
      {
        title: 'Immersion Internationale — États-Unis',
        description:
          "Actuellement aux États-Unis en tant qu'au pair pour maîtriser l'anglais au quotidien et évoluer dans un environnement international, tout en préparant ma prochaine étape à l'interface entre tech et business.",
      },
    ],
    nextEyebrow: 'La suite',
    nextHeadline: 'Faire le pont entre la tech et le business.',
    nextDescription:
      "Je souhaite évoluer à la croisée de la technologie et du business, en accompagnant les organisations pour clarifier leurs enjeux, identifier les bonnes opportunités et transformer le potentiel technique en solutions concrètes à forte valeur ajoutée.",
  },
};

const About = ({ isLight }) => {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;

  return (
    <section id="about" className="relative max-w-7xl mx-auto px-6 py-20">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          {t.eyebrow}
        </p>

        <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
          {t.headline}
        </h2>

        <p className={`mt-6 text-[17px] leading-[30px] max-w-4xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          {t.p1}
        </p>

        <p className={`mt-4 text-[17px] leading-[30px] max-w-4xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          {t.p2}
        </p>
      </motion.div>

      {/* Principles */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
        {t.principles.map((principle, index) => (
          <motion.div
            key={principle.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={`p-7 rounded-2xl border transition-colors ${
              isLight
                ? 'bg-white/90 border-slate-200 hover:border-[#0052FF]/60 shadow-sm'
                : 'bg-[#111827] border-[#0052FF]/20 hover:border-[#0052FF]/60'
            }`}
          >
            <span className="text-[#0052FF] text-3xl font-bold">
              {principle.number}
            </span>

            <h3 className={`text-xl font-bold mt-5 mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {principle.title}
            </h3>

            <p className={`leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
              {principle.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Personal journey */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-24"
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          {t.journeyEyebrow}
        </p>

        <h3 className={`text-3xl font-bold mt-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {t.journeyHeadline}
        </h3>

        <div className="mt-10 max-w-3xl border-l-2 border-[#0052FF]/40 ml-2">
          {t.journey.map((item, index) => (
            <div key={index} className="relative pl-8 pb-9 last:pb-0">
              <div
                className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#0052FF] border-4 ${
                  isLight ? 'border-white' : 'border-[#030712]'
                }`}
              />

              <p className={`text-lg font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {item.title}
              </p>

              <p className={`leading-7 mt-2 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Direction */}
      <div
        className={`mt-20 border rounded-2xl p-8 md:p-10 ${
          isLight
            ? 'bg-white/90 border-slate-200 shadow-sm'
            : 'bg-[#111827] border-[#0052FF]/30'
        }`}
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          {t.nextEyebrow}
        </p>

        <h3 className={`text-2xl md:text-3xl font-bold mt-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {t.nextHeadline}
        </h3>

        <p className={`leading-7 mt-4 max-w-3xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          {t.nextDescription}
        </p>
      </div>
    </section>
  );
};

export default About;