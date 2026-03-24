import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Mail, MapPin, Phone, CheckCircle } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import data from '../../data/data.json'

export default function Contact() {
  const { personal } = data
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-[rgb(var(--text))] font-body text-sm focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all placeholder:text-[rgb(var(--muted))]"

  return (
    <SectionWrapper id="contact">
      <p className="section-subtitle">Let's talk</p>
      <h2 className="section-title mb-4">Get In <span className="text-accent-500">Touch</span></h2>
      <p className="text-[rgb(var(--muted))] mb-12 max-w-lg">
        I'm always open to new opportunities, collaborations, or just a friendly chat about tech. Drop me a message!
      </p>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-6">
          {[
            { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
            { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
            { icon: MapPin, label: 'Location', value: personal.location, href: '#' },
          ].map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={label}
              href={href}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 p-4 card group hover:border-accent-500/40 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0">
                <Icon size={16} className="text-accent-500" />
              </div>
              <div>
                <p className="text-xs font-mono text-[rgb(var(--muted))] uppercase tracking-widest">{label}</p>
                <p className="text-sm font-medium group-hover:text-accent-500 transition-colors">{value}</p>
              </div>
            </motion.a>
          ))}

          <div className="flex gap-3 pt-4">
            {[
              { href: personal.github, icon: Github, label: 'GitHub' },
              { href: personal.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: `mailto:${personal.email}`, icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 card text-sm font-mono text-[rgb(var(--muted))] hover:text-accent-500 hover:border-accent-500/40 transition-all hover:scale-105">
                <Icon size={15} /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-6 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[rgb(var(--muted))] mb-1.5 uppercase tracking-widest">Name</label>
              <input name="name" value={form.name} onChange={handle} placeholder="Your name" required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[rgb(var(--muted))] mb-1.5 uppercase tracking-widest">Email</label>
              <input name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" required className={inputClass} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[rgb(var(--muted))] mb-1.5 uppercase tracking-widest">Message</label>
            <textarea name="message" value={form.message} onChange={handle} rows={5} placeholder="Tell me about your project or opportunity..." required className={inputClass + ' resize-none'} />
          </div>

          <button type="submit" disabled={sending || sent} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70">
            {sent ? (
              <><CheckCircle size={16} /> Message Sent!</>
            ) : sending ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
            ) : (
              <><Send size={16} /> Send Message</>
            )}
          </button>
        </motion.form>
      </div>
    </SectionWrapper>
  )
}
