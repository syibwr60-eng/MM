import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

export function FinalSection() {
  const { ref, isVisible } = useReveal()

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden px-4 pb-8 pt-20 sm:px-8 sm:pb-10 sm:pt-24 lg:px-12"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,238,231,0.2),rgba(239,230,220,0.82)_45%,#e6ddd4)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(143,34,49,0.12),transparent_30%)]" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 w-full"
      >
        <p className="text-[11px] uppercase tracking-[0.45em] text-acid">
          Финальный экран
        </p>
        <h2 className="font-editorial mt-4 text-[18vw] font-semibold uppercase leading-[0.82] tracking-[0.02em] text-stone-900 sm:mt-5 sm:whitespace-nowrap sm:text-[16vw] lg:text-[11vw]">
          MIUCCIA
        </h2>
        <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-stone-700 sm:text-lg">
            Капсула для <span className="whitespace-nowrap">Miuccia Cafe</span>: носибельное продолжение атмосферы места, его архитектуры и ежедневных ритуалов.
          </p>
          <a
            href="#products"
            className="inline-flex w-fit items-center rounded-full border border-acid/15 bg-acid px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f9f5f0] transition hover:scale-[1.03] sm:px-7 sm:py-4 sm:text-[11px] sm:tracking-[0.35em]"
          >
            Смотреть модели
          </a>
        </div>
      </motion.div>
    </section>
  )
}
