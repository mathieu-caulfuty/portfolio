import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { projects } from '../constants/projects';

const Works = ({ isLight }) => {
  return (
    <section id="projects" className="relative max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          Projects
        </p>

        <h2 className={`${styles.sectionHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
          Solutions I've built.
        </h2>

        <p className={`mt-4 max-w-2xl text-[17px] leading-[30px] ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          Click any project to explore the business problem, the value created, and the technical logic behind it.
        </p>
      </motion.div>

      {/* Project Cards Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
        {projects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              to={`/projects/${project.slug}`}
              className={`group flex flex-col justify-between h-full p-7 md:p-8 rounded-2xl border transition-all duration-300 ${
                isLight
                  ? 'bg-white/90 border-slate-200 hover:border-[#0052FF] shadow-sm hover:shadow-md'
                  : 'bg-[#111827] border-[#0052FF]/20 hover:border-[#0052FF]'
              }`}
            >
              <div>
                <span className="text-[#0052FF] text-xs uppercase tracking-wider font-semibold">
                  {project.category}
                </span>

                <h3
                  className={`text-xl md:text-2xl font-bold mt-2 group-hover:text-[#0052FF] transition-colors ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {project.title}
                </h3>

                <p className={`mt-3 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                  {project.tagline}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0052FF]">
                  <span>View case study</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Works;