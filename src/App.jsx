import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import {
  PROFILE, PROJECTS, KINDS, LAYERS, CATS, CAREER, DELTAS, SCALE, EDUCATION, CERTS, TOOLS,
} from './data'
import './App.css'

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const now = new Date()
const monthsBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()
const YEARS = Math.floor(monthsBetween(PROFILE.careerStart, now) / 12)
const fmtDur = (m) => {
  const y = Math.floor(m / 12), r = m % 12
  return `${y ? y + 'y ' : ''}${r}m`
}

function useWidth(ref) {
  const [w, setW] = useState(800)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [ref])
  return w
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })

/* ---------------- icons ---------------- */
const I = {
  logo: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 6 42 15 24 24 6 15Z" fill="var(--blue)" />
      <path d="M6 22 24 31 42 22" fill="none" stroke="var(--blue)" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M6 30 24 39 42 30" fill="none" stroke="var(--blue)" strokeWidth="3.2" strokeLinejoin="round" opacity=".55" />
      <circle cx="24" cy="15" r="3" fill="var(--panel)" />
    </svg>
  ),
  search: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>,
  sun: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>,
  moon: <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>,
  chev: <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>,
  check: <svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" /></svg>,
  play: <svg viewBox="0 0 24 24"><path d="M7 5v14l12-7Z" fill="currentColor" stroke="none" /></svg>,
  pause: <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM14 5h4v14h-4z" fill="currentColor" stroke="none" /></svg>,
  prev: <svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>,
  reset: <svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" /></svg>,
  seq: <svg viewBox="0 0 24 24"><path d="M5 3v18M19 3v18M5 8h12M17 8l-2-2M17 8l-2 2M19 15H7M7 15l2-2M7 15l2 2" /></svg>,
  net: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="6" height="5" /><rect x="15" y="4" width="6" height="5" /><rect x="9" y="15" width="6" height="5" /><path d="M6 9v3h12V9M12 12v3" /></svg>,
  copy: <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="1" /><path d="M16 8V4H4v12h4" /></svg>,
}

/* ---------------- header ---------------- */
function Header({ layer, setLayer, theme, setTheme, openPalette }) {
  const L = LAYERS.find((l) => l.n === layer)
  return (
    <header className="top">
      <a className="brand" href="#top" aria-label="Rohaya Mohd Noor, home">
        <span className="logo">{I.logo}</span>
        <span>
          <b>ROHAYA <em>NOOR</em></b>
          <small>SENIOR SOFTWARE ENGINEER</small>
        </span>
      </a>
      <div className="layersel">
        <div className="ls-h"><span>STACK LAYER</span><span className="ls-name">{L ? L.name.toUpperCase() : 'ALL'}</span></div>
        <div className="ls-b" role="group" aria-label="Filter by stack layer">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <button key={n} className={layer === n ? 'on' : ''} aria-pressed={layer === n}
              title={LAYERS.find((l) => l.n === n).name}
              onClick={() => setLayer(layer === n ? null : n)}>{n}</button>
          ))}
        </div>
      </div>
      <button className="search" onClick={openPalette}>
        {I.search}<span>Search systems, skills…</span><kbd>Ctrl K</kbd>
      </button>
      <nav className="nav" aria-label="Sections">
        <a href="#career">Career</a><a href="#impact">Impact</a><a href="#stack">Stack</a><a href="#contact">Contact</a>
      </nav>
      <div className="status"><i />OPEN TO OFFERS<small>{PROFILE.availability}</small></div>
      <div className="themes" role="group" aria-label="Theme">
        <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')} aria-label="Light theme">{I.sun}</button>
        <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')} aria-label="Dark theme">{I.moon}</button>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
function Hero() {
  const stats = [
    { v: `${YEARS}+`, l: 'years shipping' },
    { v: PROJECTS.length, l: 'systems in the explorer' },
    { v: '−80%', l: 'deployment time' },
    { v: '2', l: 'teams led' },
  ]
  return (
    <section className="hero" id="top">
      <div className="hero-id">
        <p className="prompt"><span>$</span> whoami</p>
        <h1>{PROFILE.name}</h1>
        <p className="role">{PROFILE.title} · {PROFILE.tagline}</p>
        <p className="sum">{PROFILE.summary}</p>
        <div className="cta">
          <a className="btn primary" href="#contact">Open a connection</a>
          <a className="btn" href="#career">Run traceroute</a>
        </div>
      </div>
      <dl className="hero-stats">
        {stats.map((s) => (
          <div key={s.l}><dt>{s.l}</dt><dd>{s.v}</dd></div>
        ))}
      </dl>
    </section>
  )
}

/* ---------------- sidebar ---------------- */
function Sidebar({ cat, setCat, pid, selectProject, layer, stepState, jumpStep }) {
  const list = PROJECTS.filter((p) => cat === 'ALL' || p.cat === cat)
  return (
    <aside className="panel side" aria-label="Systems built">
      <h2 className="ptitle">SYSTEMS BUILT</h2>
      <div className="tabs" role="tablist">
        {CATS.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
            {c}<span>{c === 'ALL' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length}</span>
          </button>
        ))}
      </div>
      <ul className="plist">
        {list.map((p) => {
          const sel = p.id === pid
          const dim = layer && !p.layers.includes(layer)
          return (
            <li key={p.id} className={(sel ? 'sel ' : '') + (dim ? 'dim' : '')}>
              <button className="pitem" onClick={() => selectProject(p.id)} aria-expanded={sel}>
                <span className={'dot c-' + p.cat} />
                <span className="pt"><b>{p.name}</b><small>{p.sub}</small></span>
                <span className={'chev' + (sel ? ' down' : '')}>{I.chev}</span>
              </button>
              {sel && (
                <ol className="steps">
                  {p.steps.map((s, si) => {
                    const st = stepState(si)
                    return (
                      <li key={si} className={st}>
                        <button onClick={() => jumpStep(si)}>
                          <span className="sb">{st === 'done' ? I.check : si + 1}</span>
                          <span className="pt"><b>{s.title.toUpperCase()}</b><small>{s.sub}</small></span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              )}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

/* ---------------- sequence diagram ---------------- */
function Sequence({ project, flat, idx, onPick }) {
  const wrap = useRef(null)
  const W = useWidth(wrap)
  const n = project.actors.length
  const narrow = W < 600
  const padL = narrow ? 56 : 150, padR = narrow ? 46 : 90
  const xs = project.actors.map((_, i) => padL + (i * (W - padL - padR)) / (n - 1))
  const ax = Object.fromEntries(project.actors.map((a, i) => [a.id, xs[i]]))

  const { rows, heads, H, first } = useMemo(() => {
    let y = 18
    const rows = [], heads = [], first = []
    project.steps.forEach((s, si) => {
      heads.push({ si, y, title: s.title })
      first.push(rows.length)
      y += 34
      s.msgs.forEach(() => { rows.push(y); y += 54 })
      y += 8
    })
    return { rows, heads, H: y + 16, first }
  }, [project])

  useEffect(() => {
    const sc = wrap.current
    if (!sc || idx < 0) return
    const t = rows[idx]
    if (t > sc.scrollTop + sc.clientHeight - 70 || t < sc.scrollTop + 30)
      sc.scrollTo({ top: Math.max(0, t - 110), behavior: reduced ? 'auto' : 'smooth' })
    if (idx === 0) sc.scrollTo({ top: 0 })
  }, [idx, rows])

  return (
    <div className="seq">
      <div className={'actors' + (narrow ? ' narrow' : '')}>
        {project.actors.map((a, i) => (
          <div key={a.id} className="actor" style={{ left: xs[i], width: narrow ? Math.max(64, (W - padL - padR) / (n - 1) - 6) : undefined }}>
            <b>{a.name}</b><small>{a.sub}</small>
          </div>
        ))}
      </div>
      <div className="seqscroll" ref={wrap}>
        <svg width={W} height={H} role="img" aria-label={`Sequence diagram for ${project.name}`}>
          <defs>
            {Object.entries(KINDS).map(([k, v]) => (
              <marker key={k} id={'ah-' + k} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 10 5 0 10Z" style={{ fill: v.c }} />
              </marker>
            ))}
          </defs>
          {xs.map((x, i) => <line key={i} x1={x} x2={x} y1={0} y2={H} className="life" />)}
          {heads.map((h) => (
            <g key={h.si} className={'shead' + (first[h.si] <= idx ? ' on' : '')}>
              <line x1={8} x2={W - 8} y1={h.y + 14} y2={h.y + 14} />
              <text x={12} y={h.y + 18}>STEP {h.si + 1} · {h.title.toUpperCase()}</text>
            </g>
          ))}
          {flat.map((m, i) => {
            if (i > idx) return null
            const x1 = ax[m.f], x2 = ax[m.t], y1 = rows[i] + 6, y2 = rows[i] + 34
            const cur = i === idx
            let ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
            if (x2 < x1) ang += 180
            const c = KINDS[m.kind].c
            const lw = m.label.length * 6.7 + 14
            return (
              <g key={project.id + i} className={'msg' + (cur ? ' cur' : '')} onClick={() => onPick(i)}>
                <text x={10} y={y1 + 4} className="tno">#{i + 1}</text>
                <circle cx={x1} cy={y1} r={3} style={{ fill: c }} />
                <line x1={x1} y1={y1} x2={x2} y2={y2} pathLength="1" className="draw"
                  style={{ stroke: c }} strokeWidth={cur ? 2.6 : 1.6} />
                <line x1={x1} y1={y1} x2={x2} y2={y2} className="head" stroke="transparent"
                  strokeWidth={cur ? 2.6 : 1.6} markerEnd={`url(#ah-${m.kind})`} />
                <g transform={`translate(${(x1 + x2) / 2} ${(y1 + y2) / 2}) rotate(${ang})`}>
                  {cur && <rect x={-lw / 2} y={-19} width={lw} height={17} rx={2} style={{ fill: c }} />}
                  <text y={-6} textAnchor="middle" className={'lbl' + (cur ? ' on' : '')} style={{ fill: cur ? '#fff' : c }}>{m.label}</text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

/* ---------------- architecture view ---------------- */
function Arch({ project, flat, idx }) {
  const wrap = useRef(null)
  const W = useWidth(wrap)
  const H = 400
  const n = project.actors.length
  const bw = Math.max(92, Math.min(160, W / n - 22)), bh = 62
  const xs = project.actors.map((_, i) => (W / n) * (i + 0.5))
  const pos = Object.fromEntries(project.actors.map((a, i) => [a.id, i]))
  const cy = H / 2 + 10
  const path = (a, b) => {
    const [i, j] = a < b ? [a, b] : [b, a]
    const up = (j - i) % 2 === 1
    const yEdge = up ? cy - bh / 2 : cy + bh / 2
    const lift = 46 + (j - i - 1) * 46
    return `M${xs[i]} ${yEdge} Q${(xs[i] + xs[j]) / 2} ${up ? yEdge - lift * 2 : yEdge + lift * 2} ${xs[j]} ${yEdge}`
  }
  const pairs = {}
  flat.forEach((m, i) => {
    const a = pos[m.f], b = pos[m.t]
    const k = Math.min(a, b) + '-' + Math.max(a, b)
    pairs[k] ??= { a: Math.min(a, b), b: Math.max(a, b), kind: null, count: 0 }
    if (i <= idx) { pairs[k].kind = m.kind; pairs[k].count++ }
  })
  const cur = flat[idx]
  const active = cur ? [pos[cur.f], pos[cur.t]] : []
  return (
    <div className="arch" ref={wrap}>
      <svg width={W} height={H} role="img" aria-label={`Architecture of ${project.name}`}>
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" className="gridl" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#grid)" />
        {Object.entries(pairs).map(([k, p]) => (
          <path key={k} d={path(p.a, p.b)} className={'edge' + (p.kind ? ' on' : '')}
            style={p.kind ? { stroke: KINDS[p.kind].c } : null} />
        ))}
        {cur && (() => {
          const a = pos[cur.f], b = pos[cur.t]
          const d = path(a, b)
          const rev = a > b
          return (
            <g key={'pk' + idx}>
              <circle r="7" style={{ fill: KINDS[cur.kind].c }} className="packet">
                <animateMotion dur={reduced ? '0.01s' : '0.9s'} fill="freeze" path={d}
                  keyPoints={rev ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
              </circle>
            </g>
          )
        })()}
        {project.actors.map((a, i) => {
          const on = active.includes(i)
          return (
            <g key={a.id} transform={`translate(${xs[i] - bw / 2} ${cy - bh / 2})`} className={'node' + (on ? ' on' : '')}>
              <rect x="4" y="4" width={bw} height={bh} className="shadow" />
              <rect width={bw} height={bh} className="box" style={on ? { stroke: KINDS[cur.kind].c } : null} />
              <rect width={bw} height="5" style={{ fill: on ? KINDS[cur.kind].c : 'var(--line)' }} />
              <text x={bw / 2} y={30} textAnchor="middle" className="nn">{a.name.length * 7.4 > bw - 8 ? a.name.slice(0, Math.floor((bw - 8) / 7.4) - 1) + '…' : a.name}</text>
              <text x={bw / 2} y={48} textAnchor="middle" className="ns">{a.sub}</text>
            </g>
          )
        })}
      </svg>
      {cur && (
        <p className="archcap" style={{ '--c': KINDS[cur.kind].c }}>
          <span className="tag">{KINDS[cur.kind].label}</span>
          {project.actors[pos[cur.f]].name} → {project.actors[pos[cur.t]].name}: <b>{cur.label}</b>
        </p>
      )}
    </div>
  )
}

/* ---------------- details ---------------- */
function Details({ project, flat, idx, panel, setPanel }) {
  const m = flat[idx]
  const over = panel === 'overview' || !m
  const s = m ? project.steps[m.step] : null
  const name = (id) => project.actors.find((a) => a.id === id).name
  return (
    <aside className="panel det" aria-live="polite">
      <div className="dhead">
        <h2 className="ptitle">{over ? 'PROJECT' : 'STEP DETAILS'}</h2>
        {m && (
          <button className="ghost" onClick={() => setPanel(over ? 'step' : 'overview')}>
            {over ? 'STEP ›' : '‹ OVERVIEW'}
          </button>
        )}
      </div>
      {over ? (
        <div className="dbody">
          <p className="kick">{project.org.toUpperCase()} · {project.period.toUpperCase()}</p>
          <h3 className="big">{project.name}</h3>
          <p className="lead">{project.role}</p>
          <p className="txt">{project.summary}</p>
          <div className="impact"><b>{project.impact.value}</b><span>{project.impact.label}</span></div>
          <div className="chips">{project.stack.map((t) => <span key={t}>{t}</span>)}</div>
          <p className="layers">LAYERS {project.layers.slice().sort((a, b) => b - a).map((l) => `L${l}`).join(' · ')}</p>
        </div>
      ) : (
        <div className="dbody">
          <p className="kick">STEP {m.step + 1} OF {project.steps.length}</p>
          <h3 className="big">{s.title}</h3>
          <p className="lead">{s.sub}</p>
          <p className="txt">{s.desc}</p>
          <div className="pcard" style={{ '--c': KINDS[m.kind].c }}>
            <div><span className="tag">{KINDS[m.kind].label.toUpperCase()}</span>{name(m.f).toUpperCase()} → {name(m.t).toUpperCase()}</div>
            <code>{m.label}</code>
            <small>MESSAGE {idx + 1} OF {flat.length} · {m.info}</small>
          </div>
          <dl className="kv">
            {project.kv.map(([k, v]) => <div key={k}><dt>{k.toUpperCase()}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      )}
    </aside>
  )
}

/* ---------------- packet flow ---------------- */
function Flow({ project, flat, idx, setIdx, playing, setPlaying, speed, setSpeed, reset }) {
  const sc = useRef(null)
  useEffect(() => {
    const el = sc.current
    if (!el) return
    const row = el.querySelector('tr.cur')
    if (row) {
      const top = row.offsetTop
      if (top > el.scrollTop + el.clientHeight - 40 || top < el.scrollTop + 30) el.scrollTo({ top: top - 80 })
    } else el.scrollTo({ top: 0 })
  }, [idx])
  const used = [...new Set(flat.map((m) => m.kind))]
  const name = (id) => project.actors.find((a) => a.id === id).name
  return (
    <section className="panel flow" aria-label="Packet flow">
      <div className="fhead">
        <h2 className="ptitle">PACKET FLOW</h2>
        <ul className="legend">
          {used.map((k) => <li key={k} style={{ '--c': KINDS[k].c }}>{KINDS[k].label}</li>)}
          <li className="note">Illustrative flow</li>
        </ul>
        <div className="ctrls">
          <label className="speed"><span className="sr">Speed</span>
            <select value={speed} onChange={(e) => setSpeed(+e.target.value)}>
              {[0.5, 1, 2, 3].map((s) => <option key={s} value={s}>{s}×</option>)}
            </select>
          </label>
          <button className="cb" aria-label="Previous message" onClick={() => { setPlaying(false); setIdx((i) => Math.max(-1, i - 1)) }}>{I.prev}</button>
          <button className="cb primary" onClick={() => setPlaying(!playing)}>{playing ? I.pause : I.play}{playing ? 'PAUSE' : 'PLAY'}</button>
          <button className="cb" onClick={() => { setPlaying(false); setIdx((i) => Math.min(flat.length - 1, i + 1)) }}>STEP</button>
          <button className="cb" onClick={reset}>{I.reset}RESET</button>
        </div>
      </div>
      <div className="tscroll" ref={sc}>
        <table className="ftable stack">
          <thead><tr><th>NO.</th><th>STEP</th><th>SOURCE</th><th>DESTINATION</th><th>KIND</th><th>MESSAGE</th><th>DETAIL</th></tr></thead>
          <tbody>
            {flat.slice(0, idx + 1).map((m, i) => (
              <tr key={i} className={i === idx ? 'cur' : ''} onClick={() => { setPlaying(false); setIdx(i) }}>
                <td data-l="No."><span className="no" style={{ background: KINDS[m.kind].c }}>{i + 1}</span></td>
                <td data-l="Step">{project.steps[m.step].title}</td>
                <td data-l="Source">{name(m.f)}</td>
                <td data-l="Destination">{name(m.t)}</td>
                <td data-l="Kind"><span style={{ color: KINDS[m.kind].c }}>●</span> {KINDS[m.kind].label}</td>
                <td data-l="Message">{m.label}</td>
                <td data-l="Detail" className="muted">{m.info}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {idx < 0 && <p className="empty">Press PLAY or STEP to trace <b>{project.name}</b>, or click any step on the left.</p>}
      </div>
    </section>
  )
}

/* ---------------- sections ---------------- */
function SectionHead({ id, title, cmd }) {
  return (
    <div className="sh">
      <h2 id={id + '-h'}>{title}</h2>
      <p className="prompt"><span>$</span> {cmd}</p>
    </div>
  )
}

function Career() {
  const [open, setOpen] = useState(1)
  const spans = CAREER.map((c) => c.from ? monthsBetween(new Date(...c.from), c.to ? new Date(...c.to) : now) + 1 : 0)
  const max = Math.max(...spans)
  return (
    <section className="band" id="career" aria-labelledby="career-h">
      <SectionHead id="career" title="TRACEROUTE · CAREER" cmd={`traceroute rohaya.dev — ${CAREER.length} hops, ${YEARS}+ years`} />
      <ol className="trace">
        {CAREER.map((c, i) => (
          <li key={c.org} className={open === i ? 'open' : ''}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span className="hop">{i + 1}</span>
              <span className="host"><b>{c.org}</b><small>{c.role}</small></span>
              <span className="period">{c.period}</span>
              <span className={'lat' + (spans[i] ? '' : ' none')}>{spans[i] > 0 && <i style={{ width: (spans[i] / max) * 100 + '%' }} />}</span>
              <span className="ms">{spans[i] ? fmtDur(spans[i]) : '—'}</span>
              <span className={'chev' + (open === i ? ' down' : '')}>{I.chev}</span>
            </button>
            {open === i && <ul className="bul">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  )
}

function Impact() {
  return (
    <section className="band alt" id="impact" aria-labelledby="impact-h">
      <SectionHead id="impact" title="BENCHMARKS · IMPACT" cmd="cat results.log | sort -r" />
      <div className="impact-grid">
        <div className="deltas">
          <h3 className="sub">PERFORMANCE DELTAS</h3>
          {DELTAS.map((d) => (
            <div className="delta" key={d.label}>
              <div className="dl"><b>{d.label}</b><small>{d.note}</small></div>
              <div className="bar"><i className={d.sign === '+' ? 'up' : 'down'} style={{ width: d.v + '%' }} /></div>
              <span className="dv">{d.sign}{d.v}%</span>
            </div>
          ))}
        </div>
        <div className="scale">
          <h3 className="sub">SCALE</h3>
          <dl>
            {SCALE.map((s) => <div key={s.label}><dd>{s.v}</dd><dt>{s.label}</dt></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Stack({ layer, setLayer }) {
  return (
    <section className="band" id="stack" aria-labelledby="stack-h">
      <SectionHead id="stack" title="STACK · 7 LAYERS" cmd="show stack --layers  (click a layer to filter the explorer)" />
      <ol className="osi">
        {LAYERS.map((l) => {
          const count = PROJECTS.filter((p) => p.layers.includes(l.n)).length
          return (
            <li key={l.n} className={layer === l.n ? 'on' : ''}>
              <button onClick={() => { setLayer(layer === l.n ? null : l.n); if (layer !== l.n) go('explorer') }} aria-pressed={layer === l.n}>
                <span className="ln">L{l.n}</span>
                <span className="lname"><b>{l.name.toUpperCase()}</b><small>{count} system{count === 1 ? '' : 's'}</small></span>
                <span className="litems">{l.items.map((t) => <span key={t}>{t}</span>)}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="tools"><b>ALSO USE</b> {TOOLS.join(' · ')}</p>
    </section>
  )
}

function Education() {
  const Card = ({ x }) => (
    <li><span className="yr">{x.year}</span><b>{x.title}</b><small>{x.where}</small></li>
  )
  return (
    <section className="band alt" id="education" aria-labelledby="education-h">
      <SectionHead id="education" title="CREDENTIALS" cmd="ls ~/education ~/certs" />
      <div className="edu">
        <div><h3 className="sub">EDUCATION</h3><ul className="cards">{EDUCATION.map((x) => <Card key={x.title} x={x} />)}</ul></div>
        <div><h3 className="sub">COURSES & CERTIFICATIONS</h3><ul className="cards">{CERTS.map((x) => <Card key={x.title} x={x} />)}</ul></div>
      </div>
    </section>
  )
}

function Contact({ copy }) {
  const [st, setSt] = useState(0)
  const connect = () => {
    if (st > 0 && st < 3) return
    setSt(1)
    const d = reduced ? 0 : 550
    setTimeout(() => setSt(2), d)
    setTimeout(() => setSt(3), d * 2)
  }
  const lines = [
    { k: 'SYN', dir: 'r', who: 'You → Rohaya', c: 'var(--blue)' },
    { k: 'SYN-ACK', dir: 'l', who: 'Rohaya → You', c: 'var(--green)' },
    { k: 'ACK', dir: 'r', who: 'You → Rohaya', c: 'var(--green)' },
  ]
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-h">
      <SectionHead id="contact" title="OPEN A CONNECTION" cmd="nc rohaya 443" />
      <div className="cgrid">
        <div className="hs">
          <div className="ends"><span>YOU</span><span>ROHAYA</span></div>
          {lines.map((l, i) => (
            <div key={l.k} className={'hl ' + l.dir + (st > i ? ' on' : '')} style={{ '--c': l.c }}>
              <i /><span>{l.k}</span>
            </div>
          ))}
          <button className={'btn primary wide' + (st === 3 ? ' ok' : '')} onClick={connect}>
            {st === 3 ? 'CONNECTION ESTABLISHED' : st ? 'HANDSHAKING…' : 'ESTABLISH CONNECTION'}
          </button>
        </div>
        <dl className={'conn' + (st === 3 ? ' live' : '')}>
          <div><dt>EMAIL</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button className="mini" onClick={() => copy(PROFILE.email, 'Email copied')}>{I.copy}Copy</button></dd></div>
          <div><dt>PHONE</dt><dd><a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
            <button className="mini" onClick={() => copy(PROFILE.phone, 'Phone copied')}>{I.copy}Copy</button></dd></div>
          <div><dt>LOCATION</dt><dd>{PROFILE.location}</dd></div>
          <div><dt>LANGUAGES</dt><dd>{PROFILE.languages}</dd></div>
          <div><dt>AVAILABILITY</dt><dd>{PROFILE.availability} · Malaysian</dd></div>
        </dl>
      </div>
    </section>
  )
}

/* ---------------- command palette ---------------- */
function Palette({ items, onClose }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const list = items.filter((it) => (it.label + ' ' + it.hint + ' ' + it.group).toLowerCase().includes(q.toLowerCase())).slice(0, 12)
  const run = (it) => { onClose(); it.run() }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)) }
    else if (e.key === 'Enter' && list[i]) run(list[i])
    else if (e.key === 'Escape') onClose()
  }
  return (
    <div className="scrim" onMouseDown={onClose}>
      <div className="pal" role="dialog" aria-label="Search" onMouseDown={(e) => e.stopPropagation()}>
        <div className="pin">{I.search}
          <input autoFocus value={q} placeholder="Search systems, sections, skills…" onChange={(e) => { setQ(e.target.value); setI(0) }} onKeyDown={onKey} />
          <kbd>ESC</kbd>
        </div>
        <ul>
          {list.map((it, k) => (
            <li key={it.group + it.label}>
              <button className={k === i ? 'on' : ''} onMouseEnter={() => setI(k)} onClick={() => run(it)}>
                <span className="pg">{it.group}</span><b>{it.label}</b><small>{it.hint}</small>
              </button>
            </li>
          ))}
          {!list.length && <li className="none">No match for “{q}”</li>}
        </ul>
      </div>
    </div>
  )
}

/* ---------------- app ---------------- */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try { const t = localStorage.getItem('rmn-theme'); if (t) return t } catch { /* ignore */ }
    const d = document.documentElement.dataset.theme
    if (d === 'dark' || d === 'light') return d
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('rmn-theme', theme) } catch { /* ignore */ }
  }, [theme])

  const [pid, setPid] = useState('einvoice')
  const [cat, setCat] = useState('ALL')
  const [layer, setLayer] = useState(null)
  const [idx, setIdx] = useState(-1)
  const [playing, setPlaying] = useState(!reduced)
  const [speed, setSpeed] = useState(1)
  const [view, setView] = useState('seq')
  const [panel, setPanel] = useState('step')
  const [pal, setPal] = useState(false)
  const [toast, setToast] = useState('')

  const project = PROJECTS.find((p) => p.id === pid)
  const flat = useMemo(() => project.steps.flatMap((s, si) => s.msgs.map((m) => ({ ...m, step: si }))), [project])
  const lastOf = useMemo(() => {
    const r = []
    flat.forEach((m, i) => { r[m.step] = i })
    return r
  }, [flat])

  useEffect(() => {
    if (!playing) return
    const atEnd = idx >= flat.length - 1
    const t = setTimeout(() => {
      if (atEnd) setIdx(-1)
      else { setIdx((i) => i + 1); setPanel('step') }
    }, (atEnd ? 3200 : idx < 0 ? 1600 : 1400) / speed)
    return () => clearTimeout(t)
  }, [playing, idx, flat.length, speed])

  const selectProject = useCallback((id) => {
    setPid(id); setIdx(-1); setPanel('step'); setPlaying(!reduced)
  }, [])
  const jumpStep = (si) => { setPlaying(false); setIdx(lastOf[si]); setPanel('step') }
  const stepState = (si) => {
    const cur = flat[idx]?.step
    if (cur === si) return 'cur'
    return lastOf[si] <= idx ? 'done' : 'todo'
  }
  const reset = () => { setIdx(-1); setPlaying(true) }

  const say = (t) => { setToast(t); setTimeout(() => setToast(''), 2200) }
  const copy = (text, msg) => {
    navigator.clipboard?.writeText(text).then(() => say(msg), () => say('Copy blocked — select the text instead'))
      ?? say('Copy blocked — select the text instead')
  }

  const items = useMemo(() => [
    ...PROJECTS.map((p) => ({ group: 'SYSTEM', label: p.name, hint: p.sub + ' · ' + p.stack.join(' '), run: () => { selectProject(p.id); setCat('ALL'); go('explorer') } })),
    ...[['career', 'Career traceroute', 'experience jobs'], ['impact', 'Impact benchmarks', 'metrics results'], ['stack', 'Stack by layer', 'skills'], ['education', 'Credentials', 'education certifications uitm alibaba'], ['contact', 'Contact', 'email phone hire']]
      .map(([id, label, hint]) => ({ group: 'SECTION', label, hint, run: () => go(id) })),
    ...LAYERS.map((l) => ({ group: 'LAYER', label: `L${l.n} · ${l.name}`, hint: l.items.join(' '), run: () => { setLayer(l.n); go('explorer') } })),
    { group: 'ACTION', label: 'Copy email', hint: PROFILE.email, run: () => copy(PROFILE.email, 'Email copied') },
    { group: 'ACTION', label: 'Toggle theme', hint: 'light dark', run: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [selectProject])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p); return }
      if (pal || /INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) return
      if (e.key === '/') { e.preventDefault(); setPal(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pal])

  return (
    <div className="shell">
      <Header layer={layer} setLayer={setLayer} theme={theme} setTheme={setTheme} openPalette={() => setPal(true)} />
      <Hero />
      <main className="explorer" id="explorer">
        <Sidebar cat={cat} setCat={setCat} pid={pid} selectProject={selectProject} layer={layer} stepState={stepState} jumpStep={jumpStep} />
        <section className="panel center" aria-label="Diagram">
          <div className="ctool">
            <div className="seg" role="tablist">
              <button role="tab" aria-selected={view === 'arch'} className={view === 'arch' ? 'on' : ''} onClick={() => setView('arch')}>{I.net}ARCHITECTURE</button>
              <button role="tab" aria-selected={view === 'seq'} className={view === 'seq' ? 'on' : ''} onClick={() => setView('seq')}>{I.seq}SEQUENCE</button>
            </div>
            <p className="cnote"><b>{project.name}</b> · {project.org}</p>
          </div>
          {view === 'seq'
            ? <Sequence project={project} flat={flat} idx={idx} onPick={(i) => { setPlaying(false); setIdx(i); setPanel('step') }} />
            : <Arch project={project} flat={flat} idx={idx} />}
        </section>
        <Details project={project} flat={flat} idx={idx} panel={panel} setPanel={setPanel} />
        <Flow project={project} flat={flat} idx={idx} setIdx={(f) => { setIdx(f); setPanel('step') }} playing={playing} setPlaying={setPlaying} speed={speed} setSpeed={setSpeed} reset={reset} />
      </main>
      <Career />
      <Impact />
      <Stack layer={layer} setLayer={setLayer} />
      <Education />
      <Contact copy={copy} />
      <footer className="foot">
        <span>{PROFILE.name} · {PROFILE.title}</span>
        <span>Built with React 19 · press <kbd>Ctrl K</kbd> to search</span>
      </footer>
      {pal && <Palette items={items} onClose={() => setPal(false)} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
