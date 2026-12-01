import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ title, subtitle }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-[3px] w-8 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]"
        />
        <h2 className="bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#3B82F6] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-slate-400">{subtitle}</p>
      )}
    </motion.div>
  );
}
