import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import data from '../data/data.json'

export default function Footer() {
  const { personal } = data
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[rgb(var(--border))] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="font-display font-bold text-lg mb-1">
            <span className="text-accent-500">G</span>aurav Singh
          </div>
          <p className="text-xs text-[rgb(var(--muted))] font-mono">B.Tech CSE @ LPU</p>
        </div>

        <p className="text-xs text-[rgb(var(--muted))] font-mono flex items-center gap-1">
          Built with <Heart size={10} className="text-accent-500 fill-accent-500" /> using React & Tailwind — {year}
        </p>

        <div className="flex items-center gap-3">
          {[
            { href: personal.github, icon: Github },
            { href: personal.linkedin, icon: Linkedin },
            { href: `mailto:${personal.email}`, icon: Mail },
          ].map(({ href, icon: Icon }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer"
              className="p-2 rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--muted))] hover:text-accent-500 hover:border-accent-500/40 transition-all hover:scale-110">
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
