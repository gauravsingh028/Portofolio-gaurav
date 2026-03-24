import { motion } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Education() {
  const { education } = data
  return (
    <SectionWrapper id="education">
      <p className="section-subtitle">Academic Background</p>
      <h2 className="section-title mb-12">My <span className="text-accent-500">Education</span></h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-500 via-accent-500/30 to-transparent" />

        <div className="space-y-12">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Timeline dot */}
              <div className={`absolute left-3.5 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-accent-500 border-4 border-[rgb(var(--bg))] shadow-lg shadow-accent-500/30 z-10 mt-6`} />

              {/* Card */}
              <div className={`ml-14 md:ml-0 card p-6 hover:shadow-lg hover:shadow-accent-500/10 transition-all md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:mr-[calc(50%+2rem)]' : 'md:ml-[calc(50%+2rem)]'}`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{edu.icon}</span>
                  <span className="font-display font-bold text-accent-500 text-lg">{edu.grade}</span>
                </div>
                <h3 className="font-display font-bold text-xl mb-1">{edu.institution}</h3>
                <p className="text-accent-500 font-medium text-sm mb-1">{edu.degree} — {edu.field}</p>
                <div className="flex flex-wrap gap-3 text-xs text-[rgb(var(--muted))] mb-3">
                  <span className="flex items-center gap-1"><MapPin size={11} />{edu.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} />{edu.duration}</span>
                </div>
                {edu.coursework.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.coursework.map(c => (
                      <span key={c} className="text-xs px-2 py-0.5 rounded bg-accent-500/10 text-accent-500 font-mono">{c}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
