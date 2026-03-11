import { motion, useScroll, useTransform } from 'framer-motion'

const ParallaxLayer = ({ speed = 0.2, className = '', style = {}, children }) => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1400], [0, -1400 * speed])

  return (
    <motion.div className={className} style={{ y, ...style }}>
      {children}
    </motion.div>
  )
}

export default ParallaxLayer
