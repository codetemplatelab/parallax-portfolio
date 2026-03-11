import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { iconMap } from '../components/iconMap'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import { skillGroups } from '../data/skills'

const Skills = () => {
  return (
    <section id="skills" className="section-shell section-space scroll-mt-24">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        <SectionHeading
          eyebrow="Skill Stack"
          title="Cloud capabilities layered like a production-ready platform."
          subtitle="Architecture, automation, and reliability systems that stay resilient under scale and cost pressure."
        />
      </motion.div>

      <motion.div
        className="mt-10 grid gap-6 lg:grid-cols-2"
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {skillGroups.map((group) => (
          <motion.div key={group.title} variants={fadeUp} whileHover={hoverLift} className="glass-panel h-full">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{group.title}</p>
                <p className="mt-2 text-sm text-slate-300/70">{group.description}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-amber-200">
                {group.items.length} pillars
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-200">
                      <Icon size={18} />
                    </span>
                    <span className="text-sm text-slate-200/90">{item.name}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Skills
