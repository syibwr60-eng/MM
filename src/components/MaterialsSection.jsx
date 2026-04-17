import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

export function MaterialsSection({ items, texture }) {
  const sectionRef = useRef(null)
  const { ref, isVisible } = useReveal()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const textureScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const textureY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <motion.img
        src={texture}
        alt="Texture detail"
        style={{ scale: textureScale, y: textureY }}
        className="absolute inset-y-0 right-[-10%] hidden h-full w-[50%] object-cover opacity-[0.08] blur-[1px] lg:block"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(249,245,240,0.94),rgba(245,239,232,0.88),rgba(238,230,220,0.92))]" />

      <div ref={ref} className="relative z-10 grid gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.3em] text-acid sm:text-[11px] sm:tracking-[0.38em]"
          >
            Материалы
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-editorial mt-4 max-w-[16rem] text-[10.5vw] font-semibold uppercase leading-[0.98] tracking-[0.015em] text-stone-900 sm:mt-5 sm:max-w-xl sm:text-[8vw] lg:text-[5.2vw]"
          >
            Форма, тактильность и тихая аккуратность.
          </motion.h2>
        </div>

        <div className="grid gap-5 sm:gap-6">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + index * 0.1 }}
              className="border-t border-stone-900/10 py-5 sm:py-7"
            >
              <p className="text-[9px] uppercase tracking-[0.22em] text-stone-500 sm:text-[11px] sm:tracking-[0.34em]">
                {item.subtitle}
              </p>
              <h3 className="font-editorial mt-2.5 text-[1.65rem] font-semibold uppercase leading-[1] tracking-[0.03em] text-stone-900 sm:mt-3 sm:text-[2.2rem] sm:leading-[0.96]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-xl text-[14px] leading-[1.7] text-stone-700 sm:mt-4 sm:text-base sm:leading-relaxed">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
