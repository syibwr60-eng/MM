import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

export function SectionDivider({ label }) {
  const { ref, isVisible } = useReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isVisible ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="relative h-24 overflow-hidden sm:h-32"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,238,231,0),rgba(234,226,216,0.92)_40%,rgba(244,238,231,0))]" />
      <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center justify-between border-t border-stone-900/10 pt-4 text-[9px] uppercase tracking-[0.32em] text-stone-500 sm:inset-x-8 sm:pt-5 sm:text-[10px] sm:tracking-[0.4em] lg:inset-x-12">
        <span>{label}</span>
        <span>Следующий блок</span>
      </div>
    </motion.div>
  )
}
