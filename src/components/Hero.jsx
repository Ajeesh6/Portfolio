import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const CODE_TOKENS = [
  { text: 'const', className: 'text-[#C084FC]' },
  { text: ' ', className: '' },
  { text: 'developer', className: 'text-[#60A5FA]' },
  { text: ' = ', className: 'text-slate-400' },
  { text: '{\n', className: 'text-slate-300' },
  { text: '  name', className: 'text-slate-300' },
  { text: ': ', className: 'text-slate-400' },
  { text: "'Ajeesh VS'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: '  role', className: 'text-slate-300' },
  { text: ': ', className: 'text-slate-400' },
  { text: "'Full Stack Developer'", className: 'text-emerald-300' },
  { text: ',\n\n', className: 'text-slate-400' },
  { text: '  stack', className: 'text-slate-300' },
  { text: ': [\n', className: 'text-slate-400' },
  { text: "    'React'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: "    'Angular'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: "    'Node.js'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: "    'MongoDB'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: '  ],\n\n', className: 'text-slate-400' },
  { text: '  focus', className: 'text-slate-300' },
  { text: ': [\n', className: 'text-slate-400' },
  { text: "    'Frontend Development'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: "    'Backend Development'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: "    'Building Web Applications'", className: 'text-emerald-300' },
  { text: ',\n', className: 'text-slate-400' },
  { text: '  ],\n', className: 'text-slate-400' },
  { text: '};\n\n', className: 'text-slate-300' },
  { text: 'export default', className: 'text-[#C084FC]' },
  { text: ' ', className: '' },
  { text: 'developer', className: 'text-[#60A5FA]' },
  { text: ';', className: 'text-slate-400' },
];

const TOTAL_CODE_CHARS = CODE_TOKENS.reduce(
  (sum, token) => sum + token.text.length,
  0
);
const TYPING_DURATION_MS = 3400;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(() =>
    shouldReduceMotion ? TOTAL_CODE_CHARS : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedCount(TOTAL_CODE_CHARS);
      return;
    }

    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / TYPING_DURATION_MS, 1);
      setTypedCount(Math.floor(progress * TOTAL_CODE_CHARS));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [shouldReduceMotion]);

  const fadeUp = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay, ease: 'easeOut' },
    }),
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080B16] pt-28 pb-20 sm:pt-32"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Side */}
        <div className="lg:col-span-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              {!shouldReduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Opportunities
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.08}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#3B82F6] bg-clip-text text-transparent">
              Ajeesh VS
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl"
          >
            Full Stack Developer
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.24}
            className="mt-4 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            I build responsive, user-friendly web applications by combining modern frontend
            technologies with reliable backend solutions.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.32}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/25 transition hover:opacity-90"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4 text-white" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-[#7C3AED]/50 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:border-[#7C3AED] hover:bg-[#7C3AED]/15"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Soft Radial Glow + Floating Glassmorphism Code Editor */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="relative w-full max-w-lg py-8">
            {/* Soft Blurred Purple-to-Blue Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 h-72 w-72 rounded-full bg-gradient-to-tr from-[#7C3AED]/20 via-[#7C3AED]/15 to-[#3B82F6]/20 blur-[90px] sm:h-80 sm:w-80"
            />

            {/* Floating Glassmorphism Code Editor */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, -8, 0] }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.6, delay: 0.2 },
                      y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                    }
              }
              className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-[#101629]/80 shadow-2xl shadow-black/50 backdrop-blur-xl"
            >
              {/* Editor Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
                  <span>developer.js</span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">ES6+</span>
              </div>

              {/* Code Snippets */}
              <div className="relative p-5 font-mono text-xs leading-relaxed text-slate-300 sm:text-sm">
                {/* Invisible placeholder preserves card height during typing */}
                <pre aria-hidden="true" className="invisible overflow-x-auto select-none">
                  <code>{CODE_TOKENS.map((t) => t.text).join('')}</code>
                </pre>

                <pre className="absolute inset-0 overflow-x-auto p-5">
                  <code>
                    {(() => {
                      let remaining = typedCount;
                      return CODE_TOKENS.map((token, idx) => {
                        if (remaining <= 0) return null;
                        const slice = token.text.slice(0, remaining);
                        remaining -= slice.length;
                        return (
                          <span key={idx} className={token.className}>
                            {slice}
                          </span>
                        );
                      });
                    })()}
                    {!shouldReduceMotion && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-[#A78BFA] align-baseline"
                      />
                    )}
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
