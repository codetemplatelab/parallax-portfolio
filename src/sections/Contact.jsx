import { Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import { profile } from '../data/profile'

const Contact = () => {
  return (
    <section id="contact" className="section-shell section-space scroll-mt-24">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        <SectionHeading
          eyebrow="Contact"
          title="Ready to map your next cloud architecture?"
          subtitle="Share your goals and I will respond with a scoped audit, delivery timeline, and priority roadmap."
        />
      </motion.div>

      <motion.div
        className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]"
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={fadeUp} className="grid gap-4">
          <div className="glass-panel">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Location</p>
            <div className="mt-3 flex items-center gap-3 text-slate-200">
              <MapPin size={16} />
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="glass-panel">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Email</p>
            <div className="mt-3 flex items-center gap-3 text-slate-200">
              <Mail size={16} />
              <span>{profile.email}</span>
            </div>
          </div>
          <div className="glass-panel">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Availability</p>
            <div className="mt-3 flex items-center gap-3 text-slate-200">
              <Phone size={16} />
              <span>{profile.availability}</span>
            </div>
          </div>
        </motion.div>

        <motion.form variants={fadeUp} whileHover={hoverLift} className="glass-panel space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Name</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400/70 focus:border-amber-200/50 focus:outline-none"
                placeholder="Your name"
                type="text"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Email</label>
              <input
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400/70 focus:border-amber-200/50 focus:outline-none"
                placeholder="you@company.com"
                type="email"
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Company</label>
            <input
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400/70 focus:border-amber-200/50 focus:outline-none"
              placeholder="Company or team"
              type="text"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-slate-300/70">What do you need?</label>
            <textarea
              className="mt-2 min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400/70 focus:border-amber-200/50 focus:outline-none"
              placeholder="Share your platform goals, migration scope, or reliability targets."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full border border-amber-200/40 bg-amber-400/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-200/80"
          >
            Send request
          </button>
        </motion.form>
      </motion.div>
    </section>
  )
}

export default Contact
