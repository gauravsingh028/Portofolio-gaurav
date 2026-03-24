import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Cpu, Layers, Trophy } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'

const stats = [
  { label: 'Projects Built', value: '3+', icon: Layers },
  { label: 'Certificates', value: '4', icon: Trophy },
  { label: 'CGPA', value: '7.2', icon: Cpu },
  { label: 'Languages', value: '5+', icon: Code2 },
]

const interests = [
  'Full Stack Development', 'Data Structures & Algorithms',
  'Database Engineering', 'UI/UX Design',
  'Open Source', 'Problem Solving',
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="section-subtitle">Who I am</p>
          <h2 className="section-title mb-6">About <span className="text-accent-500">Me</span></h2>
          <div className="space-y-4 text-[rgb(var(--muted))] leading-relaxed">
            <p>I'm a Computer Science Engineering student at Lovely Professional University, deeply passionate about building digital experiences that matter. I specialize in full-stack development with hands-on expertise in React, Node.js, and database management.</p>
            <p>My journey in tech started with curiosity about how things work under the hood — from Huffman compression algorithms to real-time web applications. I enjoy the challenge of translating complex problems into elegant, efficient solutions.</p>
            <p>Beyond coding, I actively participate in hackathons, maintain competitive programming profiles, and continuously learn through platforms like Udemy and NPTEL.</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {interests.map(i => (
              <span key={i} className="text-xs font-mono px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500">
                {i}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ label, value, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="card p-6"
              >
                <Icon size={20} className="text-accent-500 mb-3" />
                <div className="text-3xl font-display font-bold mb-1">{value}</div>
                <div className="text-xs text-[rgb(var(--muted))] font-mono">{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Career goal card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="card p-6 border-l-4 border-l-accent-500"
          >
            <div className="text-xs font-mono text-accent-500 uppercase tracking-widest mb-2">Career Goal</div>
            <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
              To join an innovative tech company where I can apply my full-stack skills, contribute to impactful products, and grow into a senior engineering role while exploring emerging technologies like AI/ML.
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
