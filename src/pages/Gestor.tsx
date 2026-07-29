import { Shell } from '../components/Shell'
import './dashboards.css'

const nav = [
  { label: 'Visão Nacional', active: true },
  { label: 'Ocupação hospitalar' },
  { label: 'Mapa epidemiológico' },
  { label: 'Filas nacionais' },
  { label: 'Estoque farmácia' },
  { label: 'SAMU' },
  { label: 'Indicadores' },
]

const ufs = [
  { uf: 'SP', geral: 78, uti: 84 },
  { uf: 'RJ', geral: 71, uti: 79 },
  { uf: 'MG', geral: 63, uti: 68 },
  { uf: 'BA', geral: 66, uti: 72 },
  { uf: 'RS', geral: 58, uti: 62 },
  { uf: 'PR', geral: 61, uti: 65 },
  { uf: 'PE', geral: 74, uti: 81 },
  { uf: 'CE', geral: 69, uti: 73 },
]

const outbreaks = [
  { name: 'Dengue', place: 'Ribeirão Preto/SP · 4.820 casos', delta: '+34%', tone: 'danger' },
  { name: 'Influenza H3N2', place: 'Porto Alegre/RS · 1.240 casos', delta: '+12%', tone: 'warn' },
  { name: 'COVID-19 (nova var.)', place: 'Manaus/AM · 890 casos', delta: '+8%', tone: 'warn' },
  { name: 'Sarampo', place: 'Salvador/BA · 43 casos', delta: '-15%', tone: 'ok' },
]

const queues = [
  { name: 'Cirurgia Catarata', people: '42.800 pessoas', wait: 128, meta: 90 },
  { name: 'Ressonância Magnética', people: '91.200 pessoas', wait: 56, meta: 30 },
  { name: 'Consulta Cardiologia', people: '154.300 pessoas', wait: 38, meta: 30 },
  { name: 'Cirurgia Bariátrica', people: '18.700 pessoas', wait: 412, meta: 180 },
]

const prompts = [
  '“Onde há vaga de UTI em SP agora?”',
  '“Qual município está com surto de dengue?”',
  '“Quais medicamentos vencem em 30 dias?”',
]

export function Gestor() {
  return (
    <Shell role="Gestor Nacional" name="Sec. Nacional de Saúde" meta="Ministério da Saúde" nav={nav}>
      <div className="title-row">
        <div>
          <h1>Central Nacional de Saúde</h1>
          <p className="lead">Atualizado em tempo real · 6.412 municípios conectados</p>
        </div>
        <span className="badge"><span className="badge-dot" /> Ao vivo</span>
      </div>

      <div className="grid-4 block">
        <div className="card kpi">
          <small className="delta up">+3% 24h</small>
          <div className="stat-value">72%</div>
          <div className="stat-label">Ocupação UTI nacional</div>
        </div>
        <div className="card kpi">
          <small className="delta down">-2%</small>
          <div className="stat-value">418K</div>
          <div className="stat-label">Fila regulação</div>
        </div>
        <div className="card kpi">
          <small className="delta warn">98 alertas</small>
          <div className="stat-value">1.284</div>
          <div className="stat-label">SAMU em operação</div>
        </div>
        <div className="card kpi">
          <small className="delta danger">4 críticos</small>
          <div className="stat-value">17</div>
          <div className="stat-label">Alertas epidemiológicos</div>
        </div>
      </div>

      <div className="dash-split block">
        <section className="card">
          <h3>Ocupação hospitalar por UF</h3>
          <p className="sub">Leitos gerais e UTI · média móvel 6h</p>
          <div className="bars">
            {ufs.map((u) => (
              <div key={u.uf} className="bar-row">
                <strong>{u.uf}</strong>
                <div className="bar-tracks">
                  <div className="bar"><span style={{ width: `${u.geral}%` }} /><em>{u.geral}%</em></div>
                  <div className="bar uti"><span style={{ width: `${u.uti}%` }} /><em>{u.uti}%</em></div>
                </div>
              </div>
            ))}
          </div>
          <div className="legend">
            <span><i className="lg" /> Leitos</span>
            <span><i className="lu" /> UTI</span>
          </div>
        </section>

        <section className="card">
          <h3>Mapa epidemiológico</h3>
          <p className="sub">Surtos ativos detectados pela IA nacional</p>
          <div className="list">
            {outbreaks.map((o) => (
              <div key={o.name} className="list-row">
                <div className="list-body">
                  <strong>{o.name}</strong>
                  <span>{o.place}</span>
                </div>
                <span className={`tag tag-${o.tone}`}>{o.delta}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card block">
        <h3>Fila única nacional</h3>
        <p className="sub">Tempo médio de espera vs meta pactuada</p>
        <div className="queue-grid">
          {queues.map((q) => (
            <article key={q.name} className="queue-card">
              <strong>{q.name}</strong>
              <span>{q.people}</span>
              <div className="queue-meta">
                <span>Espera atual: <b>{q.wait} dias</b></span>
                <span>Meta: {q.meta} dias</span>
              </div>
              <div className="progress">
                <span style={{ width: `${Math.min(100, (q.wait / q.meta) * 50)}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card block ai-national">
        <h3>Pergunte à IA Nacional</h3>
        <p className="sub">Linguagem natural sobre 215M cidadãos, 6.412 municípios e todo o histórico do SUS.</p>
        <div className="prompt-chips">
          {prompts.map((p) => (
            <button key={p} className="chip" type="button">{p}</button>
          ))}
        </div>
      </section>
    </Shell>
  )
}
