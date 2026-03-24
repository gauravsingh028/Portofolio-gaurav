import { motion } from 'framer-motion'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Achievements() {
  const { achievements } = data
  return (
    <SectionWrapper id="achievements">
      <p className="section-subtitle">Milestones</p>
      <h2 className="section-title mb-12">My <span className="text-accent-500">Achievements</span></h2>

      <div className="grid md:grid-cols-3 gap-6">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="card p-6 border-b-2 border-b-accent-500 hover:shadow-lg hover:shadow-accent-500/10 transition-all"
          >
            <div className="text-4xl mb-4">{a.icon}</div>
            <span className="text-xs font-mono text-accent-500 bg-accent-500/10 px-2 py-0.5 rounded-full">{a.tag}</span>
            <h3 className="font-display font-bold text-lg mt-3 mb-2">{a.title}</h3>
            <p className="text-sm text-[rgb(var(--muted))] leading-relaxed">{a.description}</p>
            <p className="text-xs font-mono text-[rgb(var(--muted))] mt-3">{a.date}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
