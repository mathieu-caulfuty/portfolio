import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';

const PulseArrow = ({ isLight }) => (
  <div className="flex items-center justify-center my-1 md:my-0 md:flex-1 md:px-2 w-full md:w-auto">
    <div
      className={`relative w-0.5 h-6 md:w-full md:h-0.5 overflow-hidden rounded-full ${
        isLight ? 'bg-slate-200' : 'bg-slate-700'
      }`}
    >
      <motion.div
        className="absolute inset-0 bg-[#0052FF]"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
      />
    </div>
  </div>
);

const Node = ({ label, sub, isLight, highlight }) => (
  <motion.div
    whileHover={{ y: -3 }}
    className={`px-4 py-3 rounded-xl border text-center min-w-[125px] shrink-0 transition-colors ${
      highlight
        ? 'bg-[#0052FF]/10 border-[#0052FF] text-[#0052FF]'
        : isLight
        ? 'bg-white border-slate-200 text-slate-900 shadow-sm'
        : 'bg-[#030712]/80 border-[#0052FF]/25 text-white'
    }`}
  >
    <p className="text-sm font-bold">{label}</p>
    {sub && (
      <p className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
        {sub}
      </p>
    )}
  </motion.div>
);

/* 1. Restaurant Multilingual Voice Architecture */
const RestaurantVisual = ({ isLight }) => {
  const [lang, setLang] = useState('EN');
  const samples = {
    FR: '"Bonjour, je voudrais 2 pizzas Margherita pour 20h."',
    EN: '"Hi, I’d like 2 Margherita pizzas for 8 PM."',
    HE: '"שלום, אני רוצה להזמין 2 פיצות מרגריטה ל-20:00."',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
          Live Multi-Tenant Pipeline
        </span>
        <div className="flex items-center gap-1.5">
          {['FR', 'EN', 'HE'].map((code) => (
            <button
              key={code}
              onClick={() => setLang(code)}
              className={`px-2.5 py-1 text-xs font-bold rounded-md border transition-colors ${
                lang === code
                  ? 'bg-[#0052FF] text-white border-[#0052FF]'
                  : isLight
                  ? 'bg-white text-slate-600 border-slate-200 hover:border-[#0052FF]'
                  : 'bg-[#030712] text-slate-300 border-slate-700 hover:border-[#0052FF]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-2">
        <Node label="Twilio" sub="Inbound Call" isLight={isLight} />
        <PulseArrow isLight={isLight} />
        <Node label="Retell AI" sub={`Voice (${lang})`} isLight={isLight} highlight />
        <PulseArrow isLight={isLight} />
        <Node label="FastAPI" sub="Cart & Logic" isLight={isLight} />
        <PulseArrow isLight={isLight} />
        <Node label="Supabase" sub="Orders & Logs" isLight={isLight} />
        <PulseArrow isLight={isLight} />
        <Node label="JSON / SMS" sub="Kitchen Output" isLight={isLight} />
      </div>

      <div
        className={`p-4 rounded-xl text-xs font-mono border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-[#030712] border-slate-800 text-slate-300'
        }`}
      >
        <span>Caller ({lang}): {samples[lang]}</span>
        <span className="text-[#0052FF] font-semibold shrink-0">
          → {'{ items: 2, total: "28.00€", status: "confirmed" }'}
        </span>
      </div>
    </div>
  );
};

/* 2. Tree Care Voice Agent, Notion CRM & Quote Automation */
const TreeCareVisual = ({ isLight }) => {
  const [flow, setFlow] = useState('outcome');

  const flows = {
    outcome: {
      label: 'Call & AI Outcome',
      nodes: [
        { label: 'Inbound Call', sub: 'B2C / B2B Route' },
        { label: 'Make.com', sub: 'Webhook Trigger' },
        { label: 'OpenAI', sub: 'Summary & Sentiment', highlight: true },
        { label: 'Notion CRM', sub: 'Cost & Call Log' },
      ],
      preview: 'Call Log → Duration: 1.5 min | Cost: 0.60€ | Status: agent_hangup | Sentiment: Positive',
    },
    quote: {
      label: 'Quote Generation',
      nodes: [
        { label: 'Tally Form', sub: 'Job Details' },
        { label: 'Make.com', sub: 'devis generation', highlight: true },
        { label: 'Contact DB', sub: 'BDD Contact Ajout' },
        { label: 'Auto Quote', sub: 'Ready to Send' },
      ],
      preview: 'Quote Pipeline → Prospect added to database & structured quote generated automatically.',
    },
    followup: {
      label: 'Auto Follow-up',
      nodes: [
        { label: 'Data Store', sub: 'ACK & State Check' },
        { label: 'Scheduler', sub: 'relance Scenario', highlight: true },
        { label: 'CRM Sync', sub: 'Check Call Status' },
        { label: 'Follow-up', sub: 'Re-engage Lead' },
      ],
      preview: 'Follow-up Engine → Tracks unanswered or pending leads and triggers automated outreach.',
    },
  };

  const active = flows[flow];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
          7-Scenario Make.com + Notion CRM System
        </span>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(flows).map((key) => (
            <button
              key={key}
              onClick={() => setFlow(key)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors ${
                flow === key
                  ? 'bg-[#0052FF] text-white border-[#0052FF]'
                  : isLight
                  ? 'bg-white text-slate-600 border-slate-200 hover:border-[#0052FF]'
                  : 'bg-[#030712] text-slate-300 border-slate-700 hover:border-[#0052FF]'
              }`}
            >
              {flows[key].label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={flow}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col md:flex-row items-center justify-between gap-2"
      >
        {active.nodes.map((step, idx) => (
          <Fragment key={step.label}>
            <Node label={step.label} sub={step.sub} isLight={isLight} highlight={step.highlight} />
            {idx < active.nodes.length - 1 && <PulseArrow isLight={isLight} />}
          </Fragment>
        ))}
      </motion.div>

      <motion.div
        key={`${flow}-preview`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-4 rounded-xl text-xs font-mono border ${
          isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-[#030712] border-slate-800 text-slate-300'
        }`}
      >
        {active.preview}
      </motion.div>
    </div>
  );
};

/* 3. CrowdStrike Dual-Track Migration */
const CrowdStrikeVisual = ({ isLight }) => {
  const [track, setTrack] = useState('internal');

  const steps =
    track === 'internal'
      ? [
          { label: 'OCS Inventory', sub: 'Push Script' },
          { label: 'Registry Check', sub: 'Detect Trend Micro' },
          { label: 'Silent Removal', sub: 'V1ESUninstallTool' },
          { label: 'CrowdStrike', sub: 'Install + CID Tags' },
          { label: 'Reboot 22:00', sub: 'Log & Verify' },
        ]
      : [
          { label: 'TeamViewer', sub: 'Remote Session' },
          { label: 'SSH / SFTP', sub: 'Pull Installers' },
          { label: 'SYSTEM Task', sub: 'Bypass Restrictions' },
          { label: 'CrowdStrike', sub: 'Install + Clean Up' },
          { label: 'Dashboard', sub: 'Verify Online' },
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
          Dual-Track Deployment Pipeline
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTrack('internal')}
            className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors ${
              track === 'internal'
                ? 'bg-[#0052FF] text-white border-[#0052FF]'
                : isLight
                ? 'bg-white text-slate-600 border-slate-200'
                : 'bg-[#030712] text-slate-300 border-slate-700'
            }`}
          >
            Internal Fleet (OCS)
          </button>
          <button
            onClick={() => setTrack('consultants')}
            className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors ${
              track === 'consultants'
                ? 'bg-[#0052FF] text-white border-[#0052FF]'
                : isLight
                ? 'bg-white text-slate-600 border-slate-200'
                : 'bg-[#030712] text-slate-300 border-slate-700'
            }`}
          >
            Off-Domain Consultants (SFTP)
          </button>
        </div>
      </div>

      <motion.div
        key={track}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col md:flex-row items-center justify-between gap-2"
      >
        {steps.map((step, idx) => (
          <Fragment key={step.label}>
            <Node label={step.label} sub={step.sub} isLight={isLight} highlight={idx === 3} />
            {idx < steps.length - 1 && <PulseArrow isLight={isLight} />}
          </Fragment>
        ))}
      </motion.div>
    </div>
  );
};

/* 4. Windows 11 Readiness Audit Visual */
const Windows11Visual = ({ isLight }) => {
  const stats = [
    { label: 'Immediately Compatible (Capable)', pct: 60, color: 'bg-[#0052FF]' },
    { label: 'Needs BIOS Config (TPM / Secure Boot) or Storage', pct: 24, color: 'bg-amber-500' },
    { label: 'Offline / Pending Audit or Replacement', pct: 16, color: 'bg-slate-500' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
          GPO Audit Snapshot (AD → HTML Dashboard)
        </span>
        <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          HardwareReadiness_v2.ps1
        </span>
      </div>

      <div className="space-y-4">
        {stats.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className={isLight ? 'text-slate-700 font-medium' : 'text-slate-200 font-medium'}>
                {item.label}
              </span>
              <span className="font-bold text-[#0052FF]">{item.pct}%</span>
            </div>
            <div className={`w-full h-3 rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`}>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className={`h-full rounded-full ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. Outbound Lead Generation & Cold Email Engine */
const OutboundVisual = ({ isLight }) => {
  const steps = [
    { label: 'Apollo + Apify', sub: 'Lead Sourcing' },
    { label: 'MillionVerifier', sub: 'Email Hygiene' },
    { label: 'OVH Mailboxes', sub: 'SPF / DKIM / DMARC' },
    { label: 'Instantly.ai', sub: 'Warm-up & Sequences', highlight: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
          Outbound Acquisition Infrastructure
        </span>
        <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          Multi-Inbox Rotation
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-2">
        {steps.map((step, idx) => (
          <Fragment key={step.label}>
            <Node label={step.label} sub={step.sub} isLight={isLight} highlight={step.highlight} />
            {idx < steps.length - 1 && <PulseArrow isLight={isLight} />}
          </Fragment>
        ))}
      </div>

      <div
        className={`p-4 rounded-xl text-xs font-mono border ${
          isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-[#030712] border-slate-800 text-slate-300'
        }`}
      >
        Deliverability Guardrails → Verified leads only • Isolated OVH domains • Automated warm-up active
      </div>
    </div>
  );
};

const ProjectVisual = ({ slug, isLight }) => {
  return (
    <div
      className={`mt-10 p-6 md:p-8 rounded-2xl border ${
        isLight
          ? 'bg-white/90 border-slate-200 shadow-sm'
          : 'bg-[#111827] border-[#0052FF]/25'
      }`}
    >
      {slug === 'multilingual-restaurant-voice-agent' && <RestaurantVisual isLight={isLight} />}
      {slug === 'tree-care-voice-crm-automation' && <TreeCareVisual isLight={isLight} />}
      {slug === 'crowdstrike-antivirus-migration' && <CrowdStrikeVisual isLight={isLight} />}
      {slug === 'windows-11-readiness-audit' && <Windows11Visual isLight={isLight} />}
      {slug === 'outbound-lead-gen-email-engine' && <OutboundVisual isLight={isLight} />}
    </div>
  );
};

export default ProjectVisual;