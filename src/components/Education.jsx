import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="bg-[#101629] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Education" />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
                className="relative"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#7C3AED] bg-[#101629] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                </span>

                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#080B16]/70 p-6 shadow-md backdrop-blur-md sm:flex-row sm:items-center">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                      <GraduationCap
                        className="h-5 w-5 shrink-0 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                      <span>{item.degree}</span>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-300">
                      {item.institution}
                    </p>
                    {item.university && (
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.university}
                      </p>
                    )}
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-[#101629]/80 px-3 py-1 text-xs font-medium text-slate-300">
                    <Calendar
                      className="h-3.5 w-3.5 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    {item.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
