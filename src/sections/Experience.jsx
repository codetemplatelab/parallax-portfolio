import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import { experience } from '../data/experience'

const Experience = () => {
  return (
    <section id="experience" className="section-shell section-space scroll-mt-24">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        <SectionHeading
          eyebrow="Experience"
          title="Leadership across distributed systems and cloud transformations."
          subtitle="A timeline of platform strategy, reliability programs, and multi-cloud migrations."
        />
      </motion.div>

      <motion.div
        className="mt-10 grid gap-6"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {experience.map((role) => (
          <motion.div key={role.company} variants={fadeUp} whileHover={hoverLift} className="glass-panel relative pl-10">
            <span className="absolute left-4 top-6 h-2 w-2 rounded-full bg-amber-300" />
            <span className="absolute left-[18px] top-10 h-[calc(100%-2rem)] w-px bg-white/10" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-white">{role.role}</p>
                <p className="text-sm text-amber-200/80">{role.company}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/70">
                {role.period}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-300/80">{role.summary}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Experience
