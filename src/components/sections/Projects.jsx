import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Star } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

const FILTERS = ['All', 'Web App', 'Frontend', 'DSA']

const placeholders = {
  1: 'from-blue-600 to-indigo-700',
  2: 'from-emerald-600 to-teal-700',
  3: 'from-purple-600 to-pink-700',
}

export default function Projects() {
  const { projects } = data
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <SectionWrapper id="projects">
      <p className="section-subtitle">What I've built</p>
      <h2 className="section-title mb-6">Featured <span className="text-accent-500">Projects</span></h2>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-mono transition-all ${
              filter === f
                ? 'bg-accent-500 text-white'
                : 'border border-[rgb(var(--border))] text-[rgb(var(--muted))] hover:border-accent-500 hover:text-accent-500'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="card group overflow-hidden hover:shadow-xl hover:shadow-accent-500/10 transition-all duration-300"
            >
              {/* Image / Gradient */}
              <div className={`h-44 bg-gradient-to-br ${placeholders[project.id]} relative overflow-hidden`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70"
                  onError={e => e.target.style.display = 'none'}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {project.featured && (
                  <div className="absolute top-3 right-3 bg-accent-500 text-white text-xs font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Star size={10} fill="white" /> Featured
                  </div>
                )}
                <div className="absolute bottom-3 left-3 text-xs font-mono text-white/70 bg-black/40 px-2 py-0.5 rounded">
                  {project.date}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-bold text-lg leading-tight">{project.title}</h3>
                  <span className="text-xs font-mono text-accent-500 bg-accent-500/10 px-2 py-0.5 rounded ml-2 shrink-0">{project.category}</span>
                </div>
                <p className="text-sm text-[rgb(var(--muted))] mb-4 leading-relaxed line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded bg-[rgb(var(--border))] text-[rgb(var(--muted))]">{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[rgb(var(--border))]">
                  <a href={project.github} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-[rgb(var(--muted))] hover:text-accent-500 transition-colors">
                    <Github size={14} /> Code
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-[rgb(var(--muted))] hover:text-accent-500 transition-colors">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  )
}
