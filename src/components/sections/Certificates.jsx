import { motion } from 'framer-motion'
import { ExternalLink, Award } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Certificates() {
  const { certificates } = data
  return (
    <SectionWrapper id="certificates">
      <p className="section-subtitle">Credentials</p>
      <h2 className="section-title mb-12">My <span className="text-accent-500">Certificates</span></h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="card p-6 group relative overflow-hidden cursor-pointer"
          >
            {/* Gradient accent top */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />

            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
              {cert.icon}
            </div>

            <h3 className="font-display font-bold text-base mb-1 leading-tight">{cert.name}</h3>
            <p className="text-sm text-[rgb(var(--muted))] mb-1">{cert.issuer}</p>
            <p className="text-xs font-mono text-accent-500">{cert.date}</p>

            <div className="mt-4 pt-4 border-t border-[rgb(var(--border))] flex items-center gap-2 text-xs font-mono text-[rgb(var(--muted))] group-hover:text-accent-500 transition-colors">
              <Award size={12} />
              <span>View Certificate</span>
              <ExternalLink size={10} className="ml-auto" />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
