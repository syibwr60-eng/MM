import { motion } from 'framer-motion'

const heroText = 'КАПСУЛА МЕРЧА'

export function HeroSection({ product }) {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden px-4 pb-5 pt-14 sm:px-8 sm:pb-8 sm:pt-20 lg:px-12">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12, opacity: 0.45 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(143,34,49,0.12),transparent_24%),linear-gradient(180deg,rgba(244,238,231,0.04),rgba(244,238,231,0.28)_40%,rgba(233,225,216,0.94))]" />
        <img
          src={product.print}
          alt=""
          aria-hidden="true"
          className="absolute right-[-22%] top-[8%] z-0 h-[52vh] w-[88vw] object-contain opacity-45 mix-blend-multiply sm:right-[-10%] sm:top-[10%] sm:h-[48vh] sm:w-[46vw] lg:right-[2%] lg:top-[12%] lg:h-[52vh] lg:w-[28vw]"
          loading="eager"
        />
        <img
          src={product.mockup}
          alt={product.name}
          className="h-full w-full object-cover object-center opacity-78 blur-[0.4px] saturate-[0.82]"
          loading="eager"
        />
      </motion.div>

      <div className="relative z-10 grid w-full gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-4 text-[10px] uppercase tracking-[0.34em] text-acid sm:mb-5 sm:text-[11px] sm:tracking-[0.45em]"
          >
            <span className="whitespace-nowrap">Miuccia Cafe</span> / презентация капсулы
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="font-editorial max-w-6xl text-[21vw] font-semibold uppercase leading-[0.8] tracking-poster text-stone-900 sm:whitespace-nowrap sm:text-[14vw] lg:text-[9vw]"
          >
            MIUCCIA
          </motion.h1>

          <div className="font-editorial mt-4 max-w-4xl text-[9vw] font-medium uppercase leading-[0.9] tracking-[0.02em] text-acid drop-shadow-[0_8px_22px_rgba(143,34,49,0.12)] sm:mt-8 sm:text-[5vw] lg:text-[3.5vw]">
            {heroText.split(' ').map((word, wordIndex) => (
              <span key={word} className="mr-[0.18em] inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.4 + wordIndex * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-5 max-w-[14rem] rounded-full border border-acid/15 bg-white/70 px-4 py-3 text-[9px] uppercase tracking-[0.24em] text-stone-700 backdrop-blur sm:max-w-xs sm:text-[10px] sm:tracking-[0.28em]"
          >
            Главный образ: {product.name}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="justify-self-start text-left sm:justify-self-end sm:text-right"
        >
          <div className="mt-4 text-[10px] uppercase tracking-[0.28em] text-stone-500 sm:mt-6 sm:text-[11px] sm:tracking-[0.35em]">
            Скролл, чтобы посмотреть капсулу
          </div>
        </motion.div>
      </div>
    </section>
  )
}
