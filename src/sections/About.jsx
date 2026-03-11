import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import { profile } from '../data/profile'

const About = () => {
  return (
    <section id="about" className="section-shell section-space scroll-mt-24">
      <motion.div
        className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={fadeUp} className="glass-panel">
          <SectionHeading
            eyebrow="About"
            title={profile.about.title}
            subtitle={profile.about.description}
          />
          <div className="mt-6 grid gap-3">
            {profile.about.highlights.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200/80">
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-4">
          <motion.div whileHover={hoverLift} className="glass-panel">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Operating principles</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200/80">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                Automate everything that repeats twice.
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                Visibility beats guesswork in every layer.
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                Reliability is a product, not a checklist.
              </li>
            </ul>
          </motion.div>

          <motion.div whileHover={hoverLift} className="glass-panel">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Availability</p>
            <p className="mt-3 text-lg text-white">{profile.availability}</p>
            <p className="mt-2 text-sm text-slate-300/70">Based in {profile.location}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About
