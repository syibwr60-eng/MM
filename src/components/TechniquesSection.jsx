import { motion } from 'framer-motion'
import { ScanLine, Sparkles, Spline } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const icons = {
  DTF: ScanLine,
  Шелкография: Spline,
  Вышивка: Sparkles,
}

export function TechniquesSection({ items, products }) {
  const { ref, isVisible } = useReveal()
  const techniqueBackdrops = [
    products.find((product) => product.id === 'back-street-white-1')?.print ?? products[0].print,
    products.find((product) => product.id === 'back-street-black')?.print ?? products[1].print,
    products.find((product) => product.id === 'shadow-front')?.print ?? products[2].print,
  ]

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="grid gap-10 xl:grid-cols-[0.72fr_1.28fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-[11px] uppercase tracking-[0.38em] text-acid"
          >
            Технологии
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 44 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-editorial mt-5 max-w-md text-[12vw] font-semibold uppercase leading-[0.9] tracking-[0.01em] text-stone-900 sm:text-[8vw] lg:text-[4.6vw]"
          >
            Три аккуратных способа собрать капсулу.
          </motion.h2>
        </div>

        <div className="grid gap-5 sm:gap-6">
          {items.map((item, index) => {
            const Icon = icons[item.title]
            const backdrop = techniqueBackdrops[index]

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 48 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.14 + index * 0.12 }}
                className="group relative overflow-hidden rounded-[1.7rem] border border-stone-900/10 bg-white/60 p-4 shadow-[0_18px_48px_rgba(79,53,43,0.08)] sm:p-5"
              >
                <div className="relative z-10 grid gap-4 md:gap-5 xl:grid-cols-[minmax(0,0.68fr)_minmax(12rem,0.32fr)] xl:items-center">
                  <div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-acid/15 bg-acid/10 text-acid">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.28em] text-stone-500 sm:text-[10px] sm:tracking-[0.32em]">
                      {item.kicker}
                    </p>
                    <h3 className="font-editorial mt-2 text-[1.8rem] font-semibold uppercase leading-[0.92] tracking-[0.03em] text-stone-900 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-stone-700 sm:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                  <div className="relative overflow-hidden rounded-[1.3rem] border border-stone-900/10 bg-[linear-gradient(180deg,rgba(143,34,49,0.08),rgba(255,255,255,0.5))] p-3 xl:self-stretch">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(143,34,49,0.12),transparent_60%)]" />
                    <div className="relative flex min-h-[11rem] items-center justify-center rounded-[1rem] bg-white/60 p-3 sm:min-h-[12rem] xl:min-h-[13rem]">
                      <img
                        src={backdrop}
                        alt=""
                        loading="lazy"
                        className="max-h-[10rem] w-full object-contain mix-blend-multiply transition duration-700 group-hover:scale-105 sm:max-h-[11rem] xl:max-h-[12rem]"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
