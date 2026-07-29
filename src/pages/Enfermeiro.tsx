import { Shell } from '../components/Shell'
import './dashboards.css'

const nav = [
  { label: 'Painel', active: true },
  { label: 'Triagem' },
  { label: 'Escalas' },
  { label: 'Medicação' },
  { label: 'Vacinação' },
  { label: 'Evolução' },
]

const triage = [
  { name: 'Pedro Almeida', age: '8 anos', complaint: 'Febre 39°C + tosse', pa: '100/60', fc: '128', spo2: '94%', level: 'Vermelho · Emergência', tone: 'danger' },
  { name: 'Sandra Ribeiro', age: '55 anos', complaint: 'Dor abdominal', pa: '130/85', fc: '92', spo2: '98%', level: 'Amarelo · Urgente', tone: 'warn' },
  { name: 'Bruno Costa', age: '32 anos', complaint: 'Corte no braço', pa: '125/80', fc: '78', spo2: '99%', level: 'Verde · Pouco urgente', tone: 'ok' },
  { name: 'Helena Duarte', age: '68 anos', complaint: 'Cefaleia + tontura', pa: '170/100', fc: '96', spo2: '96%', level: 'Laranja · Muito urgente', tone: 'warn' },
  { name: 'Igor Barros', age: '24 anos', complaint: 'Retorno curativo', pa: '118/76', fc: '72', spo2: '99%', level: 'Azul · Não urgente', tone: 'info' },
]

const meds = [
  { time: '08:00', drug: 'Dipirona 1g EV', place: 'Leito 12 · J. Oliveira', status: 'Aplicado às 08:00', tone: 'ok' },
  { time: '10:00', drug: 'Enoxaparina 40mg SC', place: 'Leito 12 · J. Oliveira', status: 'Aplicado às 10:00', tone: 'ok' },
  { time: '14:00', drug: 'Ceftriaxona 1g EV', place: 'Leito 07 · A. Lima', status: 'Confirmar aplicação', tone: 'warn', action: true },
  { time: '18:00', drug: 'Insulina NPH 20UI SC', place: 'Leito 15 · C. Menezes', status: 'Confirmar aplicação', tone: 'warn', action: true },
  { time: '20:00', drug: 'Omeprazol 40mg EV', place: 'Leito 07 · A. Lima', status: 'Agendado', tone: 'info' },
]

export function Enfermeiro() {
  return (
    <Shell role="Enfermagem" name="Enf. Camila Torres" meta="COREN/SP 456.789 · UBS Vila Nova" nav={nav}>
      <h1>Painel de Enfermagem</h1>
      <p className="lead">Turno diurno · 5 pacientes na triagem · 3 medicações pendentes</p>

      <div className="grid-4 block">
        <div className="card"><div className="stat-value">5</div><div className="stat-label">Na fila de triagem</div></div>
        <div className="card"><div className="stat-value">12</div><div className="stat-label">Medicações do turno</div></div>
        <div className="card"><div className="stat-value">34</div><div className="stat-label">Vacinas aplicadas hoje</div></div>
        <div className="card"><div className="stat-value">2</div><div className="stat-label">Emergências (24h)</div></div>
      </div>

      <section className="card block">
        <h3>Triagem — Classificação de Manchester</h3>
        <div className="table wide">
          <div className="table-head">
            <span>Paciente</span>
            <span>Queixa</span>
            <span>PA</span>
            <span>FC</span>
            <span>SpO₂</span>
            <span>Classificação</span>
          </div>
          {triage.map((t) => (
            <div key={t.name} className="table-row">
              <span><strong>{t.name}</strong><br /><small>{t.age}</small></span>
              <span>{t.complaint}</span>
              <span>{t.pa}</span>
              <span>{t.fc}</span>
              <span>{t.spo2}%</span>
              <span className={`tag tag-${t.tone}`}>{t.level}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card block">
        <h3>Administração de medicação — turno atual</h3>
        <div className="list">
          {meds.map((m) => (
            <div key={m.time + m.drug} className="list-row">
              <div className="date-chip"><strong>{m.time}</strong></div>
              <div className="list-body">
                <strong>{m.drug}</strong>
                <span>{m.place}</span>
              </div>
              {m.action ? (
                <button className="btn btn-primary btn-sm" type="button">{m.status}</button>
              ) : (
                <span className={`tag tag-${m.tone}`}>{m.status}</span>
              )}
            </div>
          ))}
        </div>
      </section>
    </Shell>
  )
}
