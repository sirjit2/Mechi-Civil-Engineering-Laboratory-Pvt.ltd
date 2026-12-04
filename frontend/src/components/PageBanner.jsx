import { motion } from 'motion/react'

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function PageBanner({ eyebrow, title, text, image }) {
  return (
    <div className="relative flex min-h-[380px] items-end overflow-hidden bg-deep pb-14 pt-36 text-white md:min-h-[460px]">
      <motion.img src={image} alt="" className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2 }} />
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-deep/45" />
      <div className="wrap relative">
        <motion.p {...rise(0)} className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-sun">{eyebrow}</motion.p>
        <motion.h1 {...rise(0.1)} className="text-4xl font-bold sm:text-6xl md:text-7xl">{title}</motion.h1>
        <motion.p {...rise(0.2)} className="mt-4 max-w-2xl text-lg text-white/85">{text}</motion.p>
      </div>
    </div>
  )
}
