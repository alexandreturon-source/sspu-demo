import { Send, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Shell } from '../components/Shell'
import './dashboards.css'

const nav = [
  { label: 'Início', active: true },
  { label: 'Carteira Digital' },
  { label: 'Agendamentos' },
  { label: 'Prontuário' },
  { label: 'Vacinas' },
  { label: 'Receitas' },
  { label: 'Chat IA' },
  { label: 'UBS próximas' },
]

const appointments = [
  { day: '08/12', time: '14:30', title: 'Cardiologia', place: 'UBS Vila Nova · Dr. Roberto Alves', status: 'Confirmada', tone: 'ok' },
  { day: '08/22', time: '09:00', title: 'Exame de Sangue', place: 'Lab. Central Municipal', status: 'Aguardando', tone: 'warn' },
  { day: '09/05', time: '10:15', title: 'Teleconsulta Clínico Geral', place: 'Videochamada SSPU', status: 'Confirmada', tone: 'ok' },
]

const vaccines = [
  { name: 'COVID-19 (Reforço)', date: '03/2026', next: '—' },
  { name: 'Influenza', date: '04/2026', next: '04/2027' },
  { name: 'Febre Amarela', date: '07/2018', next: 'Vitalícia' },
  { name: 'HPV', date: '—', next: 'Recomendada' },
]

const recipes = [
  { name: 'Losartana 50mg', dose: '1 cp 12/12h', valid: '30/09/2026' },
  { name: 'Sinvastatina 20mg', dose: '1 cp à noite', valid: '30/09/2026' },
]

export function Cidadao() {
  const [msg, setMsg] = useState('')
  const [chat, setChat] = useState([
    'Olá, Maria! Sou a IA do SSPU. Posso agendar consultas, tirar dúvidas sobre medicamentos e localizar UBS. Como posso ajudar?',
  ])

  function send() {
    if (!msg.trim()) return
    setChat((c) => [
      ...c,
      msg.trim(),
      'Entendi. Em uma versão conectada, eu consultaria a fila da UBS Vila Nova e confirmaria seu horário. (demo)',
    ])
    setMsg('')
  }

  return (
    <Shell role="Cidadão" name="Maria Silva Santos" meta="CPF 123.456.789-00" nav={nav}>
      <h1>Bem-vinda, Maria</h1>
      <p className="lead">Sua saúde, unificada no SSPU.</p>

      <div className="dash-grid">
        <section className="card wallet">
          <div className="wallet-top">
            <span className="tag tag-ok">
              <ShieldCheck size={14} /> Verificada · Biometria
            </span>
            <strong>Carteira Digital SSPU</strong>
          </div>
          <h2>Maria Silva Santos</h2>
          <div className="wallet-meta">
            <div><span>CPF</span><strong>123.456.789-00</strong></div>
            <div><span>Nascimento</span><strong>14/03/1985</strong></div>
            <div><span>Tipo sanguíneo</span><strong>O+</strong></div>
            <div><span>Alergias</span><strong>Dipirona</strong></div>
          </div>
        </section>

        <div className="grid-2 mini-stats">
          <div className="card"><div className="stat-value">3</div><div className="stat-label">Consultas ativas</div></div>
          <div className="card"><div className="stat-value">2</div><div className="stat-label">Exames pendentes</div></div>
          <div className="card"><div className="stat-value">18/20</div><div className="stat-label">Vacinas em dia</div></div>
          <div className="card"><div className="stat-value">2</div><div className="stat-label">Receitas ativas</div></div>
        </div>
      </div>

      <section className="card block">
        <h3>Próximos agendamentos</h3>
        <div className="list">
          {appointments.map((a) => (
            <div key={a.title + a.day} className="list-row">
              <div className="date-chip">
                <strong>{a.day}</strong>
                <span>{a.time}</span>
              </div>
              <div className="list-body">
                <strong>{a.title}</strong>
                <span>{a.place}</span>
              </div>
              <span className={`tag tag-${a.tone}`}>{a.status}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid-2 block">
        <section className="card">
          <h3>Vacinação</h3>
          <div className="table">
            <div className="table-head"><span>Vacina</span><span>Data</span><span>Próxima</span></div>
            {vaccines.map((v) => (
              <div key={v.name} className="table-row">
                <span>{v.name}</span>
                <span>{v.date}</span>
                <span>{v.next}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h3>Receitas digitais</h3>
          <div className="list">
            {recipes.map((r) => (
              <div key={r.name} className="recipe">
                <div>
                  <strong>{r.name}</strong>
                  <span className="tag tag-accent">ICP-Brasil</span>
                </div>
                <p>{r.dose}</p>
                <small>Válida até {r.valid}</small>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card block chat">
        <h3>Assistente IA SSPU</h3>
        <div className="chat-log">
          {chat.map((line, i) => (
            <div key={i} className={`bubble ${i % 2 === 0 ? 'bot' : 'user'}`}>{line}</div>
          ))}
        </div>
        <div className="chat-input">
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Pergunte sobre consultas, remédios ou UBS..."
          />
          <button className="btn btn-primary" onClick={send} type="button">
            <Send size={16} /> Enviar
          </button>
        </div>
      </section>
    </Shell>
  )
}
