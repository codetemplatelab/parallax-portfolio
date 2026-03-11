export const easeOut = [0.16, 1, 0.3, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 26, scale: 0.98, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: easeOut },
  },
}

export const stagger = (delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: delay } },
})

export const hoverLift = {
  y: -10,
  scale: 1.02,
  transition: { type: 'spring', stiffness: 220, damping: 18 },
}
