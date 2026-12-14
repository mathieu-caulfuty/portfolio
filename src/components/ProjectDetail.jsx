import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../constants/projects';
import ProjectVisual from './ProjectVisual';

const ProjectDetail = ({ isLight }) => {
  const { slug } = useParams();
  const [viewMode, setViewMode] = useState('business'); // 'business' | 'technical'
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    setViewMode('business');
  }, [slug]);

  if (!project) {
    return (
      <section className="max-w-4xl mx-auto px-6 pt-36 pb-20 text-center">
        <h1 className={`text-3xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
          Project not found
        </h1>
        <Link to="/" className="inline-block mt-6 text-[#0052FF] font-semibold hover:underline">
          ← Back to portfolio
        </Link>
      </section>
    );
  }

  const cardClass = `p-7 md:p-8 rounded-2xl border ${
    isLight
      ? 'bg-white/90 border-slate-200 shadow-sm'
      : 'bg-[#111827] border-[#0052FF]/20'
  }`;

  return (
    <section className="relative max-w-5xl mx-auto px-6 pt-32 pb-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052FF] hover:underline mb-8"
      >
        <span>←</span> Back to portfolio
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[#0052FF] text-sm uppercase tracking-wider font-semibold">
          {project.category}
        </p>

        <h1 className={`text-3xl sm:text-5xl font-bold mt-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {project.title}
        </h1>

        <p className={`mt-4 text-lg leading-8 max-w-3xl ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border ${
                isLight
                  ? 'text-[#0052FF] bg-[#0052FF]/5 border-[#0052FF]/30'
                  : 'text-[#60A5FA] bg-[#0052FF]/10 border-[#0052FF]/30'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        {project.githubUrl && (
          <div className="mt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0041CC] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              View System Architecture on GitHub →
            </a>
          </div>
        )}
      </motion.div>

      {/* Interactive Workflow Visual */}
      <ProjectVisual slug={project.slug} isLight={isLight} />

      {/* Business View / Technical View Switch */}
      <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
            {viewMode === 'business' ? 'Business Overview' : 'Technical Deep-Dive'}
          </h2>
          <p className={`text-sm mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Switch perspectives depending on what you want to explore.
          </p>
        </div>

        <div
          className={`inline-flex p-1 rounded-xl border self-start ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-[#030712] border-slate-800'
          }`}
        >
          <button
            type="button"
            onClick={() => setViewMode('business')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'business'
                ? 'bg-[#0052FF] text-white shadow-sm'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Business View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('technical')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'technical'
                ? 'bg-[#0052FF] text-white shadow-sm'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Technical View
          </button>
        </div>
      </div>

      {/* Conditional Content */}
      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-6"
      >
        {viewMode === 'business' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className={cardClass}>
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">The Problem</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.problem}
              </p>
            </div>

            <div className={cardClass}>
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">The Solution</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.value}
              </p>
            </div>

            <div className={cardClass}>
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">The Impact</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.outcome}
              </p>
            </div>
          </div>
        ) : (
          <div className={`${cardClass} space-y-6`}>
            <div>
              <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Architecture
              </h3>
              <p className={`mt-2 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.technical.architecture}
              </p>
            </div>

            <div>
              <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Step-by-Step Logic
              </h3>
              <ol className="mt-3 space-y-3">
                {project.technical.logic.map((step, i) => (
                  <li
                    key={step}
                    className={`flex items-start gap-3 leading-7 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0052FF]/15 text-[#0052FF] text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Key Challenges Solved
              </h3>
              <p className={`mt-2 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.technical.challenges}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default ProjectDetail;