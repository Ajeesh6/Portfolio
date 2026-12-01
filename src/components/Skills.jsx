import { motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Braces,
  FileCode2,
  Palette,
  Atom,
  Triangle,
  Wind,
  LayoutGrid,
  Layers,
  Smartphone,
  Server,
  Workflow,
  Database,
  HardDrive,
  Globe,
  Boxes,
  KeyRound,
  Shield,
  GitBranch,
  Send,
  Terminal,
  Cloud,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICONS = {
  Code2,
  Braces,
  FileCode2,
  Palette,
  Atom,
  Triangle,
  Wind,
  LayoutGrid,
  Layers,
  Smartphone,
  Server,
  Workflow,
  Database,
  HardDrive,
  Globe,
  Boxes,
  KeyRound,
  Shield,
  GitBranch,
  Send,
  Terminal,
  Cloud,
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="bg-[#080B16] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Technical Skills" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((group, index) => (
            <motion.div
              key={group.category}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: 'easeOut',
              }}
              className="rounded-2xl border border-white/10 bg-[#101629]/75 p-6 shadow-md transition-colors duration-200 hover:border-[#7C3AED]/40"
            >
              <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#A78BFA] uppercase">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const Icon = SKILL_ICONS[skill.icon] || Code2;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080B16]/70 px-3 py-2 text-sm text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/50 hover:text-white"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
