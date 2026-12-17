import { motion } from 'framer-motion';
import { styles } from '../styles';
import { useLanguage } from '../context/LanguageContext';

const content = {
  en: {
    eyebrow: 'Experience',
    headline: "Where I've built and learned.",
    eduEyebrow: 'Education',
    eduHeadline: 'Academic foundation.',
    experiences: [
      {
        role: 'Founder & AI Automation Consultant',
        company: 'Autonia',
        period: '2025 – 2026',
        location: 'France (Remote)',
        summary:
          'Built and deployed AI-powered voice agents to help small businesses automate inbound customer calls, lead qualification, and appointment booking.',
        highlights: [
          'Designed end-to-end conversational voice workflows tailored to small business operations.',
          'Integrated voice agents with CRM and scheduling tools to automate follow-ups and reduce missed calls.',
          'Led client discovery, technical scoping, and live demos from initial pitch to deployment.',
          'Drove outbound prospecting and go-to-market efforts through cold calling, cold email campaigns, social media, and a dedicated website, mapping the customer journey from first touch to conversion.',
        ],
        tags: ['AI Voice Agents', 'Workflow Automation', 'API Integrations', 'Outbound Sales', 'Go-to-Market'],
      },
      {
        role: 'Systems Administrator (Apprenticeship)',
        company: 'moOngy',
        period: '2024 – 2025',
        location: 'Lyon, France',
        summary:
          'Managed enterprise IT operations, Active Directory infrastructure, and PowerShell automation to streamline large-scale migrations and asset management.',
        highlights: [
          'Contributed to a company-wide antivirus migration by building PowerShell automation for deployment and resolving post-migration workstation issues.',
          'Managed Active Directory administration, including GPO updates, security groups, folder permissions, and backup monitoring.',
          'Developed PowerShell scripts to automate AssetSonar inventory reporting and assess fleet readiness for Windows 11 migration.',
        ],
        tags: ['PowerShell', 'Active Directory & GPO', 'IT Automation', 'Systems Administration'],
      },
      {
        role: 'IT Support Intern',
        company: 'Dubbing Brothers',
        period: 'Jul 2023 – Aug 2023',
        location: 'Saint-Denis, France',
        summary:
          'Supported daily IT operations, workstation provisioning, and software testing in a fast-paced media production environment.',
        highlights: [
          'Handled IT troubleshooting and ticket management using GLPI alongside daily system alert monitoring.',
          'Configured and deployed employee workstations (Windows OS, antivirus, business software, and IP addressing).',
          'Contributed to the OCTIME scheduling platform rollout by executing beta-version test scenarios.',
        ],
        tags: ['GLPI', 'IT Support', 'Workstation Setup', 'QA Testing'],
      },
      {
        role: 'React.js Developer Intern',
        company: 'Refactor Academy',
        period: 'Mar 2023 – Apr 2023',
        location: 'Bangalore, India',
        summary:
          'Built frontend web applications in an international, English-speaking environment while completing technical coursework in JavaScript, Linux, and Windows Server.',
        highlights: [
          'Developed interactive React.js web projects (task manager and contact management apps).',
          'Collaborated daily in English with local instructors and peers during a 2-month immersion in India.',
        ],
        tags: ['React.js', 'JavaScript', 'Linux', 'English Immersion'],
      },
    ],
    education: [
      {
        degree: "Bachelor's in IT & Systems Engineering",
        school: 'ESTIAM',
        period: '2022 – 2025',
        location: 'France',
        details: 'Software development, systems administration, networking, and cybersecurity.',
      },
      {
        degree: 'English & IT Immersion Program',
        school: 'IBSW School',
        period: 'Mar 2023 – Apr 2023',
        location: 'Bangalore, India',
        details: 'Technical coursework in JavaScript, Linux, Windows Server, and project management taught in English.',
      },
    ],
  },
  fr: {
    eyebrow: 'Expérience',
    headline: "Là où j'ai construit et appris.",
    eduEyebrow: 'Formation',
    eduHeadline: 'Socle académique.',
    experiences: [
      {
        role: 'Fondateur & Consultant en Automatisation IA',
        company: 'Autonia',
        period: '2025 – 2026',
        location: 'France (Remote)',
        summary:
          "Conception et déploiement d'agents vocaux IA pour aider les PME à automatiser l'accueil téléphonique, la qualification de leads et la prise de rendez-vous.",
        highlights: [
          'Conception de workflows vocaux conversationnels de bout en bout, adaptés aux opérations des PME.',
          "Intégration des agents vocaux aux outils CRM et d'agenda pour automatiser les relances et réduire les appels manqués.",
          "Pilotage de la découverte client, du cadrage technique et des démonstrations en direct, du premier pitch jusqu'au déploiement.",
          'Prospection outbound et go-to-market (cold calling, campagnes de cold emailing, réseaux sociaux et site web dédié) en structurant le parcours client du premier contact à la conversion.',
        ],
        tags: ['Agents Vocaux IA', 'Automatisation', 'Intégrations API', 'Prospection Outbound', 'Go-to-Market'],
      },
      {
        role: 'Administrateur Systèmes (Alternance)',
        company: 'moOngy',
        period: '2024 – 2025',
        location: 'Lyon, France',
        summary:
          "Gestion des opérations IT en entreprise, de l'infrastructure Active Directory et d'automatisations PowerShell pour fiabiliser les migrations à grande échelle et la gestion de parc.",
        highlights: [
          "Contribution à une migration antivirus sur l'ensemble du parc grâce au développement de scripts PowerShell de déploiement et à la résolution des incidents post-migration.",
          "Administration Active Directory : gestion des GPO, groupes de sécurité, droits d'accès aux dossiers et suivi des sauvegardes.",
          "Développement de scripts PowerShell pour automatiser le reporting d'inventaire AssetSonar et auditer la compatibilité du parc pour la migration Windows 11.",
        ],
        tags: ['PowerShell', 'Active Directory & GPO', 'Automatisation IT', 'Administration Systèmes'],
      },
      {
        role: 'Stagiaire Support IT',
        company: 'Dubbing Brothers',
        period: 'Juil. 2023 – Août 2023',
        location: 'Saint-Denis, France',
        summary:
          'Support aux opérations IT quotidiennes, préparation de postes de travail et tests logiciels dans un environnement de production média exigeant.',
        highlights: [
          "Résolution d'incidents et gestion des tickets sous GLPI, accompagnés d'une surveillance quotidienne des alertes système.",
          'Configuration et déploiement de postes collaborateurs (Windows, antivirus, logiciels métier et adressage IP).',
          "Participation au déploiement de la plateforme de planning OCTIME via l'exécution de scénarios de test en version bêta.",
        ],
        tags: ['GLPI', 'Support IT', 'Déploiement de postes', 'Tests QA'],
      },
      {
        role: 'Stagiaire Développeur React.js',
        company: 'Refactor Academy',
        period: 'Mars 2023 – Avr. 2023',
        location: 'Bangalore, Inde',
        summary:
          "Développement d'applications web frontend dans un environnement international anglophone, en parallèle de cours techniques en JavaScript, Linux et Windows Server.",
        highlights: [
          "Développement d'applications web interactives en React.js (gestionnaire de tâches et gestion de contacts).",
          "Collaboration quotidienne en anglais avec des formateurs et étudiants locaux lors d'une immersion de 2 mois en Inde.",
        ],
        tags: ['React.js', 'JavaScript', 'Linux', 'Immersion Anglaise'],
      },
    ],
    education: [
      {
        degree: 'Bachelor Informatique & Ingénierie Systèmes',
        school: 'ESTIAM',
        period: '2022 – 2025',
        location: 'France',
        details: 'Développement logiciel, administration systèmes, réseaux et cybersécurité.',
      },
      {
        degree: "Programme d'Immersion Anglais & IT",
        school: 'IBSW School',
        period: 'Mars 2023 – Avr. 2023',
        location: 'Bangalore, Inde',
        details: 'Cours techniques en JavaScript, Linux, Windows Server et gestion de projet dispensés intégralement en anglais.',
      },
    ],
  },
};

const Experience = ({ isLight }) => {
  const { lang } = useLanguage();
  const t = content[lang] || content.en;

  return (
    <section id="experience" className="relative max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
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
      </motion.div>

      {/* Experience Cards */}
      <div className="mt-14 flex flex-col gap-8">
        {t.experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`p-7 md:p-8 rounded-2xl border transition-colors ${
              isLight
                ? 'bg-white/90 border-slate-200 hover:border-[#0052FF]/60 shadow-sm'
                : 'bg-[#111827] border-[#0052FF]/20 hover:border-[#0052FF]/60'
            }`}
          >
            {/* Top row: Role & Period */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h3 className={`text-xl md:text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {exp.role}
                </h3>
                <p className="text-[#0052FF] font-semibold mt-1">
                  {exp.company}{' '}
                  <span className={isLight ? 'text-slate-400' : 'text-slate-500'}>•</span>{' '}
                  <span className={`font-normal ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {exp.location}
                  </span>
                </p>
              </div>

              <span
                className={`self-start md:self-auto text-xs font-semibold px-3 py-1.5 rounded-full border ${
                  isLight
                    ? 'bg-slate-100 text-slate-700 border-slate-200'
                    : 'bg-[#030712]/60 text-slate-300 border-[#0052FF]/30'
                }`}
              >
                {exp.period}
              </span>
            </div>

            {/* Summary */}
            <p className={`mt-4 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
              {exp.summary}
            </p>

            {/* Highlights */}
            <ul className="mt-4 space-y-2">
              {exp.highlights.map((point, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-3 text-sm md:text-base leading-6 ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0052FF] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Skill tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs font-medium px-3 py-1 rounded-full border ${
                    isLight
                      ? 'text-[#0052FF] bg-[#0052FF]/5 border-[#0052FF]/30'
                      : 'text-[#60A5FA] bg-[#0052FF]/10 border-[#0052FF]/30'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          {t.eduEyebrow}
        </p>

        <h3 className={`text-2xl md:text-3xl font-bold mt-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {t.eduHeadline}
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.education.map((edu) => (
            <div
              key={edu.school}
              className={`p-6 rounded-2xl border transition-colors ${
                isLight
                  ? 'bg-white/90 border-slate-200 hover:border-[#0052FF]/60 shadow-sm'
                  : 'bg-[#111827] border-[#0052FF]/20 hover:border-[#0052FF]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    {edu.degree}
                  </h4>
                  <p className="text-[#0052FF] font-semibold text-sm mt-1">
                    {edu.school}{' '}
                    <span className={isLight ? 'text-slate-400' : 'text-slate-500'}>•</span>{' '}
                    <span className={`font-normal ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {edu.location}
                    </span>
                  </p>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border shrink-0 ${
                    isLight
                      ? 'bg-slate-100 text-slate-700 border-slate-200'
                      : 'bg-[#030712]/60 text-slate-300 border-[#0052FF]/30'
                  }`}
                >
                  {edu.period}
                </span>
              </div>

              <p className={`mt-3 text-sm leading-6 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {edu.details}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;