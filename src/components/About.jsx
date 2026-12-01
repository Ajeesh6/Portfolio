import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Cpu, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_INFO_CARDS } from '../data/portfolioData';

const ICONS = {
  Layers,
  Cpu,
  ShieldCheck,
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#101629] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 4-5 sentence concise introduction */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="space-y-4 text-base leading-relaxed text-slate-300 lg:col-span-6"
          >
            <p>
              I am a Full Stack Developer with hands-on experience building modern web applications 
              using the MERN and MEAN stacks. I enjoy developing complete solutions, from creating 
              responsive and interactive user interfaces to building backend services, REST APIs, 
              and database integrations.
            </p>
            <p>
              My development experience includes working with React, Angular, JavaScript, Node.js, 
              Express.js, and MongoDB. Through internship experience and personal projects, I have 
              gained practical experience in authentication, application workflows, API integration, 
              and database management. I focus on writing clean, maintainable code and building 
              applications that are functional, user-friendly, and reliable.
            </p>
          </motion.div>

          {/* Right Column: Three compact glassmorphism information cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-6">
            {ABOUT_INFO_CARDS.map((card, index) => {
              const Icon = ICONS[card.iconName] || Layers;
              return (
                <motion.div
                  key={card.title}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: 'easeOut',
                  }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080B16]/65 p-5 shadow-md backdrop-blur-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#3B82F6]/20 text-[#A78BFA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
