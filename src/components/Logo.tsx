import { Activity } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Logo.css'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className={`logo ${compact ? 'logo-compact' : ''}`}>
      <span className="logo-mark" aria-hidden>
        <Activity size={compact ? 18 : 20} strokeWidth={2.4} />
      </span>
      <span className="logo-text">
        <strong>SSPU</strong>
        {!compact && <small>Sistema Nacional</small>}
      </span>
    </Link>
  )
}
