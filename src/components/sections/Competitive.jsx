import { motion } from 'framer-motion'
import { ExternalLink, Code2, Zap } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Competitive() {
  const { competitiveProgramming } = data
  return (
    <SectionWrapper id="competitive">
      <p className="section-subtitle">Problem Solving</p>
      <h2 className="section-title mb-12">Competitive <span className="text-accent-500">Programming</span></h2>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {competitiveProgramming.map((cp, i) => (
          <motion.a
            key={cp.platform}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="card p-6 group hover:shadow-xl hover:shadow-accent-500/10 transition-all block"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{cp.icon}</span>
              <ExternalLink size={14} className="text-[rgb(var(--muted))] group-hover:text-accent-500 transition-colors" />
            </div>
            <h3 className="font-display font-bold text-xl mb-1">{cp.platform}</h3>
            <p className="text-xs font-mono text-[rgb(var(--muted))] mb-4">@{cp.username}</p>

            <div className="flex items-end gap-2">
              <span className="text-4xl font-display font-bold text-accent-500">{cp.problems}</span>
              <span className="text-sm text-[rgb(var(--muted))] mb-1">problems solved</span>
            </div>

            <div className="mt-4 h-1.5 rounded-full bg-[rgb(var(--border))] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.min((cp.problems / 150) * 100, 100)}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                className={`h-full bg-gradient-to-r ${cp.color} rounded-full`}
              />
            </div>
          </motion.a>
        ))}
      </div>

      {/* DSA topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} className="text-accent-500" />
          <h3 className="font-display font-bold text-lg">DSA Topics Mastered</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Arrays', 'Strings', 'Recursion', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting', 'Searching', 'Heaps', 'Hash Maps', 'Bit Manipulation'].map(topic => (
            <span key={topic} className="text-xs font-mono px-3 py-1.5 rounded-full border border-[rgb(var(--border))] text-[rgb(var(--muted))] hover:border-accent-500 hover:text-accent-500 transition-all cursor-default">
              {topic}
            </span>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
