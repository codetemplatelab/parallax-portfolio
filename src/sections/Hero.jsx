import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, DollarSign, Globe, ShieldCheck } from 'lucide-react'
import { fadeUp, hoverLift, stagger } from '../components/motion'
import ParallaxLayer from '../components/ParallaxLayer'
import { profile } from '../data/profile'

const Hero = () => {
  const { scrollY } = useScroll()
  const cloudDrift = useTransform(scrollY, [0, 600], [0, -100])
  const glowDrift = useTransform(scrollY, [0, 600], [0, -140])

  return (
    <section id="home" className="section-shell section-space scroll-mt-24">
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-glass">
        <ParallaxLayer speed={0.25} className="absolute -left-20 -top-24 h-52 w-52 rounded-full bg-amber-400/30 blur-3xl" />
        <ParallaxLayer speed={0.35} className="absolute right-0 top-12 h-64 w-64 rounded-full bg-teal-400/30 blur-3xl" />
        <motion.div className="absolute bottom-10 left-8 h-40 w-40 rounded-full bg-orange-400/30 blur-3xl" style={{ y: glowDrift }} />

        <motion.div
          className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.div variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-200/80">Parallax Portfolio</p>
            <h1 className="mt-4 text-4xl font-display text-white sm:text-5xl lg:text-6xl">
              {profile.name}
              <span className="block text-amber-200">{profile.role}</span>
            </h1>
            <p className="mt-5 text-lg text-slate-200/80">{profile.headline}</p>
            <p className="mt-4 text-sm text-slate-300/80">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-amber-400/10 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:border-amber-200/70"
              >
                Explore case studies
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Start a platform audit
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                  <p className="text-xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-300/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            whileHover={hoverLift}
            className="relative grid gap-4"
          >
            <div className="glass-panel">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-200">
                  <Globe size={20} />
                </span>
                <div>
                  <p className="text-sm text-slate-300">Control Plane</p>
                  <p className="text-xl font-semibold text-white">Multi-Region Flight Deck</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Architecture layers</p>
                  <p className="mt-2 text-lg text-white">Edge · Core · Data · Observability</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Parallax depth</p>
                  <p className="mt-2 text-lg text-white">4 motion planes</p>
                </div>
              </div>
            </div>

            <div className="glass-panel grid gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-200">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-200">
                    <ShieldCheck size={18} />
                  </span>
                  <p className="text-sm font-semibold text-white">Reliability pulse</p>
                </div>
                <span className="text-xs text-slate-300/70">Last 30 days</span>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-sm text-slate-300/80">
                  <span>SLO Compliance</span>
                  <span>99.98%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[86%] rounded-full bg-amber-400/70" />
                </div>
              </div>
            </div>

            <motion.div className="glass-panel" style={{ y: cloudDrift }}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-200">
                  <DollarSign size={18} />
                </span>
                <div>
                  <p className="text-sm text-slate-300">FinOps Radar</p>
                  <p className="text-lg font-semibold text-white">45% cost compression</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
