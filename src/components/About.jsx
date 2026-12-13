import { motion } from 'framer-motion';
import { styles } from '../styles';

const principles = [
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
];

const journey = [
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
];

const About = ({ isLight }) => {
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
          About me
        </p>

        <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
          Technology is only valuable when it solves a real problem.
        </h2>

        <p className={`mt-6 text-[17px] leading-[30px] max-w-4xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          I'm interested in the intersection of technology and business:
          understanding how things work, identifying opportunities and
          turning technical possibilities into practical solutions.
        </p>

        <p className={`mt-4 text-[17px] leading-[30px] max-w-4xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          I believe Artificial Intelligence is changing more than just
          the tools we use. It's changing the way we think, work and
          create value. I want to help people and businesses understand
          this transformation and make the most of it.
        </p>
      </motion.div>

      {/* Principles */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
        {principles.map((principle, index) => (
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
          My journey
        </p>

        <h3 className={`text-3xl font-bold mt-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          Different experiences. One direction.
        </h3>

        <div className="mt-10 max-w-3xl border-l-2 border-[#0052FF]/40 ml-2">
          {journey.map((item) => (
            <div key={item.title} className="relative pl-8 pb-9 last:pb-0">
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
          What's next
        </p>

        <h3 className={`text-2xl md:text-3xl font-bold mt-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          Bridging technology and business.
        </h3>

        <p className={`leading-7 mt-4 max-w-3xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          I'm looking to work at the intersection of technology and
          business, helping organizations understand their challenges,
          identify opportunities and turn technical possibilities into
          practical solutions that create real value.
        </p>
      </div>
    </section>
  );
};

export default About;