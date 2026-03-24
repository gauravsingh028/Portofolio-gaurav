import { motion } from 'framer-motion'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

const categories = [
  { key: 'languages', label: 'Languages', emoji: '💻' },
  { key: 'frontend', label: 'Frontend', emoji: '🎨' },
  { key: 'backend', label: 'Backend', emoji: '⚙️' },
  { key: 'database', label: 'Database', emoji: '🗄️' },
  { key: 'tools', label: 'Tools', emoji: '🛠️' },
]

function SkillBar({ name, level, icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium">{name}</span>
        </div>
        <span className="text-xs font-mono text-accent-500">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[rgb(var(--border))] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-accent-500 to-accent-400 rounded-full"
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { skills } = data
  return (
    <SectionWrapper id="skills">
      <p className="section-subtitle">What I know</p>
      <h2 className="section-title mb-12">Technical <span className="text-accent-500">Skills</span></h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(({ key, label, emoji }) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-6 hover:shadow-lg hover:shadow-accent-500/10 transition-all"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-2xl">{emoji}</span>
              <h3 className="font-display font-bold text-lg">{label}</h3>
            </div>
            <div className="space-y-4">
              {skills[key].map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
