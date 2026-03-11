import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import { testimonials } from '../data/testimonials'

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-shell section-space scroll-mt-24">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        <SectionHeading
          eyebrow="Testimonials"
          title="Teams trust the depth and clarity of the platform strategy."
          subtitle="Feedback from leaders who needed reliability and velocity without tradeoffs."
        />
      </motion.div>

      <motion.div
        className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            variants={fadeUp}
            whileHover={hoverLift}
            className={`glass-panel h-full ${index === 0 ? 'lg:row-span-2' : ''}`}
          >
            <p className="text-sm text-slate-200/80">“{testimonial.quote}”</p>
            <div className="mt-6">
              <p className="text-sm font-semibold text-white">{testimonial.name}</p>
              <p className="text-xs text-slate-300/70">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Testimonials
