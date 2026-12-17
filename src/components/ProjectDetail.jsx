import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProjects } from '../constants/projects';
import { useLanguage } from '../context/LanguageContext';
import ProjectVisual from './ProjectVisual';

const content = {
  en: {
    notFound: 'Project not found',
    back: 'Back to portfolio',
    githubCta: 'View System Architecture on GitHub →',
    businessOverview: 'Business Overview',
    technicalDeepDive: 'Technical Deep-Dive',
    switchHint: 'Switch perspectives depending on what you want to explore.',
    businessTab: 'Business View',
    technicalTab: 'Technical View',
    problem: 'The Problem',
    solution: 'The Solution',
    impact: 'The Impact',
    architecture: 'Architecture',
    logic: 'Step-by-Step Logic',
    challenges: 'Key Challenges Solved',
  },
  fr: {
    notFound: 'Projet introuvable',
    back: 'Retour au portfolio',
    githubCta: "Voir l'architecture système sur GitHub →",
    businessOverview: 'Vue Métier',
    technicalDeepDive: 'Vue Technique',
    switchHint: 'Changez de perspective selon ce que vous souhaitez explorer.',
    businessTab: 'Vue Métier',
    technicalTab: 'Vue Technique',
    problem: 'Le Problème',
    solution: 'La Solution',
    impact: "L'Impact",
    architecture: 'Architecture',
    logic: 'Logique Étape par Étape',
    challenges: 'Défis Techniques Résolus',
  },
};

const ProjectDetail = ({ isLight }) => {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const t = content[lang] || content.en;
  const [viewMode, setViewMode] = useState('business'); // 'business' | 'technical'

  const projects = getProjects(lang);
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    setViewMode('business');
  }, [slug]);

  if (!project) {
    return (
      <section className="max-w-4xl mx-auto px-6 pt-36 pb-20 text-center">
        <h1 className={`text-3xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {t.notFound}
        </h1>
        <Link to="/" className="inline-block mt-6 text-[#0052FF] font-semibold hover:underline">
          ← {t.back}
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
        <span>←</span> {t.back}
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
              {t.githubCta}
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
            {viewMode === 'business' ? t.businessOverview : t.technicalDeepDive}
          </h2>
          <p className={`text-sm mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            {t.switchHint}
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
            {t.businessTab}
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
            {t.technicalTab}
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
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">{t.problem}</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.problem}
              </p>
            </div>

            <div className={cardClass}>
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">{t.solution}</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.value}
              </p>
            </div>

            <div className={cardClass}>
              <p className="text-[#0052FF] text-xs uppercase font-semibold tracking-wider">{t.impact}</p>
              <p className={`mt-3 leading-7 text-sm ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.nonTechnical.outcome}
              </p>
            </div>
          </div>
        ) : (
          <div className={`${cardClass} space-y-6`}>
            <div>
              <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t.architecture}
              </h3>
              <p className={`mt-2 leading-7 ${isLight ? 'text-slate-600' : 'text-secondary'}`}>
                {project.technical.architecture}
              </p>
            </div>

            <div>
              <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {t.logic}
              </h3>
              <ol className="mt-3 space-y-3">
                {project.technical.logic.map((step, i) => (
                  <li
                    key={i}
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
                {t.challenges}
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