import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Download, Sparkles } from 'lucide-react'
import data from '../../data/data.json'

const { personal } = data

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden">
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.div {...fadeUp(0.1)} className="mb-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-500 bg-accent-500/10 border border-accent-500/20 px-3 py-1.5 rounded-full">
                <span className={`w-2 h-2 rounded-full bg-accent-500 ${personal.available ? 'animate-pulse' : ''}`} />
                {personal.available ? 'Available for opportunities' : 'Not available'}
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05] mb-6">
              Hey, I'm{' '}
              <span className="relative">
                <span className="text-accent-500">Gaurav</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 10" fill="none">
                  <motion.path
                    d="M 0 8 Q 100 0 200 8"
                    stroke="rgb(255,68,51)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </svg>
              </span>{' '}
              Singh
            </motion.h1>

            <motion.p {...fadeUp(0.3)} className="text-lg md:text-xl text-[rgb(var(--muted))] font-body mb-4 leading-relaxed">
              {personal.tagline}
            </motion.p>

            <motion.p {...fadeUp(0.35)} className="text-base text-[rgb(var(--muted))] font-body mb-8 leading-relaxed max-w-lg">
              {personal.bio}
            </motion.p>

            <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-3 mb-10">
              <a href={personal.resume} download className="btn-primary flex items-center gap-2">
                <Download size={16} />
                Download Resume
              </a>
              <a href="#contact" className="btn-outline flex items-center gap-2">
                <Mail size={16} />
                Contact Me
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.55)} className="flex items-center gap-4">
              <a href={personal.github} target="_blank" rel="noreferrer"
                className="p-2.5 rounded-xl border border-[rgb(var(--border))] hover:border-accent-500 hover:text-accent-500 text-[rgb(var(--muted))] transition-all hover:scale-110">
                <Github size={18} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer"
                className="p-2.5 rounded-xl border border-[rgb(var(--border))] hover:border-accent-500 hover:text-accent-500 text-[rgb(var(--muted))] transition-all hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${personal.email}`}
                className="p-2.5 rounded-xl border border-[rgb(var(--border))] hover:border-accent-500 hover:text-accent-500 text-[rgb(var(--muted))] transition-all hover:scale-110">
                <Mail size={18} />
              </a>
              <span className="text-sm text-[rgb(var(--muted))] font-mono">Connect with me</span>
            </motion.div>
          </div>

          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-accent-500/30 scale-110"
              />
              {/* Decorative dots */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-accent-500 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${deg}deg) translateY(-${i % 2 === 0 ? 165 : 160}px) translateX(-50%)`,
                    opacity: i % 2 === 0 ? 1 : 0.4,
                  }}
                />
              ))}

              {/* Image container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-accent-500/30 shadow-2xl shadow-accent-500/20">
                {personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="w-full h-full object-cover"
                    onError={e => {
                      e.target.style.display = 'none'
                      e.target.parentNode.style.background = 'linear-gradient(135deg, rgb(37,37,58), rgb(19,19,31))'
                      e.target.parentNode.innerHTML = `<div class="w-full h-full flex items-center justify-center text-8xl font-display font-bold text-accent-500">GS</div>`
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl font-display font-bold text-accent-500 bg-gradient-to-br from-[rgb(37,37,58)] to-[rgb(19,19,31)]">
                    GS
                  </div>
                )}
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 card px-4 py-2 flex items-center gap-2 shadow-xl"
              >
                <Sparkles size={14} className="text-accent-500" />
                <span className="text-xs font-mono font-medium">CSE @ LPU</span>
              </motion.div>

              {/* Years badge */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 card px-4 py-2 shadow-xl"
              >
                <span className="text-xs font-mono font-medium text-accent-500">⚡ Full Stack</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <a href="#about" className="flex flex-col items-center gap-2 text-[rgb(var(--muted))] hover:text-accent-500 transition-all group">
            <span className="text-xs font-mono uppercase tracking-widest">scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
