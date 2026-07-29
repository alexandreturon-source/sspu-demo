import { Shell } from '../components/Shell'
import './dashboards.css'

const nav = [
  { label: 'Painel', active: true },
  { label: 'Pacientes' },
  { label: 'Prontuário' },
  { label: 'Prescrição Digital' },
  { label: 'Exames' },
  { label: 'IA Clínica' },
  { label: 'Teleconsulta' },
  { label: 'Agenda' },
]

const queue = [
  { name: 'João P. Oliveira', risk: 'Alto', age: '62 anos', cpf: '***.***.789-11', reason: 'Dor torácica', tone: 'danger' },
  { name: 'Ana Beatriz Lima', risk: 'Médio', age: '34 anos', cpf: '***.***.221-04', reason: 'Cefaleia recorrente', tone: 'warn' },
  { name: 'Carlos Menezes', risk: 'Alto', age: '71 anos', cpf: '***.***.902-88', reason: 'Controle HAS + DM', tone: 'danger' },
  { name: 'Larissa Souza', risk: 'Baixo', age: '28 anos', cpf: '***.***.554-30', reason: 'Pré-natal 24s', tone: 'ok' },
  { name: 'Roberto Nakamura', risk: 'Baixo', age: '49 anos', cpf: '***.***.117-62', reason: 'Rotina', tone: 'ok' },
]

const aiHints = [
  { title: 'Suspeita: SCA sem supra-ST', pct: 87, text: 'Combinação de dor torácica em irradiação + HAS + tabagismo. Sugere ECG + troponina seriada.', tone: 'danger' },
  { title: 'Interação medicamentosa detectada', pct: 94, text: 'Sinvastatina + Claritromicina prescrita anteontem → risco de rabdomiólise. Considerar substituto.', tone: 'warn' },
  { title: 'Rastreamento em atraso', pct: 100, text: 'Colonoscopia > 10 anos (idade 62). Protocolar solicitação.', tone: 'info' },
]

export function Medico() {
  return (
    <Shell role="Médico" name="Dr. Roberto Alves" meta="CRM/SP 123.456 · Cardiologia" nav={nav}>
      <h1>Painel Clínico</h1>
      <p className="lead">Terça, 28 de julho — 14 pacientes na agenda</p>

      <div className="grid-4 block">
        <div className="card"><div className="stat-value">14</div><div className="stat-label">Atendimentos hoje</div></div>
        <div className="card"><div className="stat-value">6</div><div className="stat-label">Pendentes de laudo</div></div>
        <div className="card"><div className="stat-value">9</div><div className="stat-label">Prescrições ICP hoje</div></div>
        <div className="card"><div className="stat-value">3</div><div className="stat-label">Alertas IA</div></div>
      </div>

      <div className="dash-split block">
        <section className="card">
          <h3>Fila de pacientes</h3>
          <div className="list">
            {queue.map((p) => (
              <div key={p.name} className="list-row patient-row">
                <div className="list-body">
                  <strong>{p.name}</strong>
                  <span>{p.age} · {p.cpf}</span>
                  <em>{p.reason}</em>
                </div>
                <span className={`tag tag-${p.tone}`}>{p.risk}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card prontuario">
          <span className="eyebrow">Prontuário Nacional</span>
          <div className="prontuario-head">
            <div>
              <h3>João P. Oliveira</h3>
              <p>62 anos · ***.***.789-11</p>
            </div>
            <span className="tag tag-danger">Risco Alto</span>
          </div>
          <div className="vitals">
            <div><span>PA</span><strong>148/92</strong></div>
            <div><span>FC</span><strong>88 bpm</strong></div>
            <div><span>SpO₂</span><strong>96%</strong></div>
          </div>
          <div className="cid-box">
            <span>Motivo · CID sugerido</span>
            <strong>Dor torácica</strong>
            <small>R07.4 · CID automático · IA</small>
          </div>
          <div className="rx-box">
            <strong>Nova prescrição</strong>
            <p>Assinatura ICP-Brasil aplicada automaticamente</p>
            <button className="btn btn-primary" type="button">Assinar e emitir</button>
          </div>
        </section>
      </div>

      <section className="card block">
        <h3>Sugestões da IA clínica</h3>
        <div className="ai-grid">
          {aiHints.map((h) => (
            <article key={h.title} className="ai-card">
              <div className="ai-top">
                <strong>{h.title}</strong>
                <span className={`tag tag-${h.tone}`}>{h.pct}%</span>
              </div>
              <p>{h.text}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  )
}
