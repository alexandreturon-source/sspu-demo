import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import './Shell.css'

type NavItem = { label: string; href?: string; active?: boolean }

type ShellProps = {
  role: string
  name: string
  meta: string
  nav: NavItem[]
  children: React.ReactNode
}

export function Shell({ role, name, meta, nav, children }: ShellProps) {
  return (
    <div className="shell">
      <aside className="shell-aside">
        <Logo compact />
        <div className="shell-user">
          <span className="shell-role">{role}</span>
          <strong>{name}</strong>
          <small>{meta}</small>
        </div>
        <nav className="shell-nav">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href || '#'}
              className={item.active ? 'active' : undefined}
              onClick={(e) => {
                if (!item.href || item.href === '#') e.preventDefault()
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Link to="/" className="shell-back">
          <ArrowLeft size={16} /> Trocar perfil
        </Link>
      </aside>
      <main className="shell-main">{children}</main>
    </div>
  )
}
