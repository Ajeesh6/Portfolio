import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="bg-[#080B16] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Experience" />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-transparent sm:left-3"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((item) => (
              <motion.div
                key={`${item.role}-${item.company}`}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#7C3AED] bg-[#080B16] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                </span>

                <div className="rounded-2xl border border-white/10 bg-[#101629]/75 p-6 shadow-md backdrop-blur-md">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#A78BFA]">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-[#080B16]/70 px-3 py-1 text-xs font-medium text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
