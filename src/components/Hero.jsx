import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RetellClient } from 'retell-client-js-sdk';
import { styles } from '../styles';

const agentPrompts = [
  {
    id: 'why',
    question: 'Why tech + business?',
    answer:
      "I started with IT systems and automation, then realized technology only matters when it solves a real business problem. I enjoy translating between technical architecture and concrete business value.",
  },
  {
    id: 'autonia',
    question: 'Tell me about Autonia',
    answer:
      'I built AI voice agents and Make.com workflows for small businesses—handling inbound calls, Notion CRM logging, and automated quotes—while also running outbound lead gen and cold email campaigns.',
  },
  {
    id: 'next',
    question: 'What are you looking for next?',
    answer:
      "I'm currently in the US building full English fluency while preparing for my next step: an apprenticeship role that bridges technology, AI automation, and business impact.",
  },
];

const Hero = ({ isLight }) => {
  const [selectedPrompt, setSelectedPrompt] = useState(agentPrompts[0]);
  const [callStatus, setCallStatus] = useState('idle'); // idle | connecting | live
  const [isMuted, setIsMuted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const callRef = useRef(null);

  const startVoiceCall = () => {
    setErrorMsg('');
    const publicKey = import.meta.env.VITE_RETELL_PUBLIC_KEY;
    const agentId = import.meta.env.VITE_RETELL_AGENT_ID;

    if (!publicKey || !agentId) {
      setErrorMsg('Missing Retell credentials in .env (restart npm run dev after adding them).');
      return;
    }

    try {
      setCallStatus('connecting');
      const retellClient = new RetellClient({ key: publicKey });
      const call = retellClient.createWebCall({
        agent_id: agentId,
        hooks: {
          onStatus: (status) => {
            if (status === 'live') setCallStatus('live');
            if (status === 'ended') {
              setCallStatus('idle');
              setIsMuted(false);
              callRef.current = null;
            }
          },
          onEnd: () => {
            setCallStatus('idle');
            setIsMuted(false);
            callRef.current = null;
          },
          onError: (err) => {
            console.error('Retell call error:', err);
            setErrorMsg('Could not connect. Check microphone permission or allowed domains.');
            setCallStatus('idle');
            callRef.current = null;
          },
        },
      });
      callRef.current = call;
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to start voice call.');
      setCallStatus('idle');
    }
  };

  const endVoiceCall = async () => {
    if (callRef.current) {
      await callRef.current.end();
      callRef.current = null;
    }
    setCallStatus('idle');
    setIsMuted(false);
  };

  const toggleMute = () => {
    if (!callRef.current) return;
    if (isMuted) {
      callRef.current.unmute();
      setIsMuted(false);
    } else {
      callRef.current.mute();
      setIsMuted(true);
    }
  };

  useEffect(() => {
    return () => {
      if (callRef.current) callRef.current.end();
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isLive = callStatus === 'live';

  return (
    <section className="relative w-full mx-auto pt-36 sm:pt-44 pb-20 sm:pb-28">
      <div
        className={`max-w-7xl mx-auto ${styles.paddingX} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      >
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-row items-start gap-5">
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-[#0052FF]" />
            <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-[#0052FF] to-transparent" />
          </div>

          <motion.div
            className="py-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className={`${styles.heroHeadText} ${isLight ? '!text-slate-900' : '!text-white'}`}>
              Hi, I'm <span className="text-[#0052FF]">Mathieu</span>
            </h1>

            <h2 className={`${isLight ? 'text-slate-900' : 'text-white'} text-2xl sm:text-4xl font-bold mt-3`}>
              Technology meets business.
            </h2>

            <p className={`${styles.heroSubText} mt-5 ${isLight ? 'text-slate-600' : 'text-white-100'} max-w-2xl`}>
              IT graduate with hands-on experience in AI automation, voice agents,
              and IT systems. Focused on building practical technology solutions
              that solve real business problems.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              {['AI & Automation', 'IT Systems', 'Solution Engineering'].map((item) => (
                <span
                  key={item}
                  className="text-[#0052FF] border border-[#0052FF]/50 rounded-full px-4 py-1.5 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0040CC] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                View Projects →
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className={`px-6 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-white/90 text-slate-800 border-slate-300 hover:border-[#0052FF] hover:text-[#0052FF]'
                    : 'bg-[#111827]/80 text-white border-[#0052FF]/40 hover:border-[#0052FF]'
                }`}
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Live Retell AI Voice Agent */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div
            className={`p-6 sm:p-7 rounded-2xl border backdrop-blur-md ${
              isLight
                ? 'bg-white/90 border-slate-200 shadow-lg shadow-slate-200/50'
                : 'bg-[#111827]/90 border-[#0052FF]/30 shadow-xl shadow-black/30'
            }`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#0052FF]/15">
              <div className="flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      isLive ? 'bg-emerald-500' : 'bg-[#0052FF]'
                    }`}
                  />
                  <span
                    className={`relative inline-flex rounded-full h-3 w-3 ${
                      isLive ? 'bg-emerald-500' : 'bg-[#0052FF]'
                    }`}
                  />
                </div>
                <div>
                  <p className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    Talk to Mathieu's AI Agent
                  </p>
                  <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {callStatus === 'connecting'
                      ? 'Connecting microphone...'
                      : isLive
                      ? 'Live call — ask anything about me'
                      : 'Powered by Retell AI'}
                  </p>
                </div>
              </div>

              <span
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                  isLive
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-[#0052FF]/10 text-[#0052FF]'
                }`}
              >
                {isLive ? 'Live' : 'Voice AI'}
              </span>
            </div>

            {/* Waveform */}
            <div
              className={`my-5 h-20 rounded-xl flex items-center justify-center gap-1.5 px-4 border ${
                isLight ? 'bg-slate-50 border-slate-200/80' : 'bg-[#030712]/70 border-slate-800'
              }`}
            >
              {[18, 34, 52, 28, 60, 44, 24, 56, 38, 22, 48, 30, 18].map((height, i) => (
                <motion.span
                  key={i}
                  className={`w-1.5 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-[#0052FF]'}`}
                  animate={{
                    height: isLive
                      ? [10, height, 14, height * 0.75, 10]
                      : [10, height * 0.3, 10],
                    opacity: isLive ? 1 : 0.45,
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: isLive ? 0.65 + (i % 4) * 0.15 : 2.2,
                    ease: 'easeInOut',
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>

            {/* Live Call Controls */}
            <div className="flex items-center gap-3">
              {callStatus === 'idle' ? (
                <button
                  type="button"
                  onClick={startVoiceCall}
                  className="w-full py-3 rounded-xl bg-[#0052FF] hover:bg-[#0040CC] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  🎙️ Start Voice Call
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={toggleMute}
                    disabled={!isLive}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                      isLight
                        ? 'bg-slate-100 text-slate-800 border-slate-200'
                        : 'bg-[#030712] text-slate-200 border-slate-700'
                    }`}
                  >
                    {isMuted ? 'Unmute Mic' : 'Mute Mic'}
                  </button>
                  <button
                    type="button"
                    onClick={endVoiceCall}
                    className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    End Call
                  </button>
                </>
              )}
            </div>

            {errorMsg && (
              <p className="mt-3 text-xs text-red-500 font-medium">{errorMsg}</p>
            )}

            {/* No-Mic Fallback Q&A */}
            <div className={`mt-5 pt-4 border-t ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
              <p className={`text-[11px] uppercase tracking-wider font-semibold mb-2.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>
                Or quick text preview
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {agentPrompts.map((prompt) => (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => setSelectedPrompt(prompt)}
                    className={`text-xs font-medium px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                      selectedPrompt.id === prompt.id
                        ? 'bg-[#0052FF] text-white border-[#0052FF]'
                        : isLight
                        ? 'bg-white text-slate-600 border-slate-200 hover:border-[#0052FF]'
                        : 'bg-[#030712]/60 text-slate-300 border-slate-700 hover:border-[#0052FF]'
                    }`}
                  >
                    {prompt.question}
                  </button>
                ))}
              </div>
              <p className={`text-xs leading-5 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                {selectedPrompt.answer}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;