import { motion } from 'framer-motion';
import { styles } from '../styles';

const experiences = [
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
];

const education = [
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
];

const Experience = ({ isLight }) => {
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
          Experience
        </p>

        <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
          Where I've built and learned.
        </h2>
      </motion.div>

      {/* Experience Cards */}
      <div className="mt-14 flex flex-col gap-8">
        {experiences.map((exp, index) => (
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
              {exp.highlights.map((point) => (
                <li
                  key={point}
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
          Education
        </p>

        <h3 className={`text-2xl md:text-3xl font-bold mt-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          Academic foundation.
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu) => (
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