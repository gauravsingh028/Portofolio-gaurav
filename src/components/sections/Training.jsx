import { motion } from 'framer-motion'
import { BookOpen, ExternalLink } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Training() {
  const { training } = data
  return (
    <SectionWrapper id="training">
      <p className="section-subtitle">Learning Journey</p>
      <h2 className="section-title mb-12">Training & <span className="text-accent-500">Courses</span></h2>

      <div className="space-y-6">
        {training.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card p-6 hover:shadow-lg hover:shadow-accent-500/10 transition-all group"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center shrink-0">
                <BookOpen size={20} className="text-accent-500" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-display font-bold text-xl">{t.program}</h3>
                  <span className="text-xs font-mono text-accent-500">{t.duration}</span>
                </div>
                <p className="text-sm font-medium text-[rgb(var(--muted))] mb-3">{t.type}</p>
                <p className="text-sm text-[rgb(var(--muted))] leading-relaxed mb-4">{t.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.tech.map(tech => (
                    <span key={tech} className="text-xs font-mono px-2 py-0.5 rounded bg-accent-500/10 text-accent-500 border border-accent-500/20">{tech}</span>
                  ))}
                </div>
                <a href={t.certificate} className="inline-flex items-center gap-1.5 text-xs font-mono text-[rgb(var(--muted))] hover:text-accent-500 transition-colors">
                  <ExternalLink size={12} /> View Certificate
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
