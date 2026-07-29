import {
  Activity,
  Ambulance,
  ArrowUpRight,
  Brain,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'
import './Landing.css'

const metrics = [
  { value: '215M', label: 'Cidadãos cadastrados' },
  { value: '6.4K', label: 'Municípios integrados' },
  { value: '99,99%', label: 'Disponibilidade' },
  { value: 'HL7 FHIR', label: 'Padrão adotado' },
]

const profiles = [
  {
    to: '/cidadao',
    title: 'Cidadão',
    desc: 'Carteira digital, prontuário, receitas, vacinas e teleconsulta.',
    icon: UserRound,
    tone: 'teal',
  },
  {
    to: '/medico',
    title: 'Médico',
    desc: 'Prontuário nacional, prescrição digital ICP-Brasil e IA clínica.',
    icon: Stethoscope,
    tone: 'teal',
  },
  {
    to: '/enfermeiro',
    title: 'Enfermeiro',
    desc: 'Triagem, escalas, administração de medicação e vacinação.',
    icon: HeartPulse,
    tone: 'amber',
  },
  {
    to: '/gestor',
    title: 'Gestor Nacional',
    desc: 'Dashboard: ocupação, mortalidade, filas e mapa epidemiológico.',
    icon: Activity,
    tone: 'pink',
  },
]

const infra = [
  {
    title: 'IA Nacional',
    desc: 'Diagnóstico assistido, predição de surtos e ocupação hospitalar.',
    icon: Brain,
  },
  {
    title: 'Central de Regulação',
    desc: 'Leitos, UTI e SAMU em tempo real, fila única nacional.',
    icon: Ambulance,
  },
  {
    title: 'LGPD & ICP-Brasil',
    desc: 'Criptografia AES-256, MFA, biometria e logs imutáveis.',
    icon: ShieldCheck,
  },
]

export function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="container landing-header-inner">
          <Logo />
          <nav className="landing-nav">
            <a href="#modulos">Módulos</a>
            <a href="#perfis">Perfis</a>
            <a href="#seguranca">Segurança</a>
          </nav>
          <Link to="/gestor" className="btn btn-primary landing-cta">
            Acessar plataforma
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container hero-inner">
          <div className="badge fade-up">
            <span className="badge-dot" />
            Protótipo demonstrativo · Dados simulados
          </div>
          <h1 className="fade-up fade-up-delay-1">
            Uma plataforma. <span>Todo o SUS.</span>
          </h1>
          <p className="hero-copy fade-up fade-up-delay-2">
            O SSPU unifica prontuário eletrônico, regulação de leitos, farmácia,
            laboratórios, SAMU e IA clínica em um único sistema nacional —
            mantendo os princípios de universalidade e integralidade.
          </p>
          <div className="hero-actions fade-up fade-up-delay-3">
            <Link to="/cidadao" className="btn btn-primary">
              Entrar como Cidadão
            </Link>
            <Link to="/gestor" className="btn btn-ghost">
              Ver Dashboard Nacional
            </Link>
          </div>
        </div>
      </section>

      <section className="metrics" id="modulos">
        <div className="container metrics-grid">
          {metrics.map((m) => (
            <div key={m.label} className="metric">
              <div className="stat-value">{m.value}</div>
              <div className="stat-label">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="perfis">
        <div className="container">
          <div className="section-head">
            <h2>Escolha seu perfil</h2>
            <p>Cada perfil enxerga o SSPU do seu ponto de vista.</p>
          </div>
          <div className="grid-2 profiles">
            {profiles.map((p) => {
              const Icon = p.icon
              return (
                <Link key={p.to} to={p.to} className={`card card-interactive profile-card tone-${p.tone}`}>
                  <div className="profile-icon">
                    <Icon size={22} />
                  </div>
                  <div className="profile-body">
                    <h3>
                      {p.title}
                      <ArrowUpRight size={18} />
                    </h3>
                    <p>{p.desc}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" id="seguranca">
        <div className="container">
          <div className="section-head">
            <h2>Infraestrutura de escala nacional</h2>
            <p>Microserviços, HL7 FHIR, Data Lake nacional e alta disponibilidade 99,99%.</p>
          </div>
          <div className="grid-3">
            {infra.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="card infra-card">
                  <div className="profile-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container landing-footer-inner">
          <span>SSPU · Protótipo demonstrativo</span>
          <span>Universalidade · Integralidade · Equidade</span>
        </div>
      </footer>
    </div>
  )
}
