'use client'

import { useState, useEffect, useMemo, useReducer } from 'react'
import tickets from '@/data/devteam-tickets.json'

type Ticket = {
  id: string
  title: string
  status: string
  points: number
  agent: string
  commit: string
  notes: string
}

const allTickets = tickets as Ticket[]

// Replay: reveal tickets in commit order with a "live" cadence
const AGENTS = {
  Planner: { color: '#22d3ee', emoji: '🧭', role: 'breaks features into tickets' },
  Coder: { color: '#e8322c', emoji: '⌨️', role: 'implements + refactors' },
  Reviewer: { color: '#f59e0b', emoji: '🔍', role: 'critiques + hardens' },
  QA: { color: '#34d399', emoji: '🧪', role: 'verifies + documents' },
} as const

const COLUMNS = [
  { key: 'backlog', label: 'Backlog' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
] as const

type Phase = { t: number; label: string; agent: keyof typeof AGENTS | 'user' }

const PHASES: Phase[] = [
  { t: 0, label: 'User drops the brief: "ship the penthouse upgrades and get both editions deployed"', agent: 'user' },
  { t: 1.2, label: 'Planner: "Four feature tickets + a monorepo restructure. Deploys after QA."', agent: 'Planner' },
  { t: 2.6, label: 'Coder picks up FEAT-001… FEAT-004 (lighting, photo mode, dossiers, perf monitor)', agent: 'Coder' },
  { t: 4.2, label: 'Coder: "Monorepo restructure — 101 files, both editions under apps/"', agent: 'Coder' },
  { t: 5.6, label: 'Reviewer: "npm Invalid Version on Vercel — 24 broken sharp entries. Repair, don\'t regenerate."', agent: 'Reviewer' },
  { t: 7.0, label: 'Coder: "output:standalone removed, plain next build, both apps green."', agent: 'Coder' },
  { t: 8.4, label: 'QA: "Zero console errors across presets. Docs pass: story README + ARCHITECTURE + DEMO-GUIDE."', agent: 'QA' },
  { t: 9.8, label: 'Shipped: both editions live on Vercel, repo documented, case study published.', agent: 'user' },
]

export default function DevTeamPage() {
  const [phaseIdx, setPhaseIdx] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    if (!playing) return
    if (phaseIdx >= PHASES.length - 1) { setPlaying(false); return }
    const next = PHASES[phaseIdx + 1]
    const wait = (next.t - PHASES[Math.max(0, phaseIdx)].t) * 1400 / speed
    const id = setTimeout(() => setPhaseIdx(i => i + 1), wait)
    return () => clearTimeout(id)
  }, [playing, phaseIdx, speed])

  const elapsed = phaseIdx < 0 ? 0 : PHASES[phaseIdx].t
  const visibleTickets = useMemo(() => {
    // Tickets move to done as phases progress
    const doneBy = new Map<string, number>([
      ['FEAT-001', 3.8], ['FEAT-002', 3.8], ['FEAT-003', 3.8], ['FEAT-004', 3.8],
      ['CHORE-005', 5.4], ['BUG-006', 6.6], ['BUG-007', 7.2],
      ['REVIEW-008', 9.4], ['DOCS-009', 9.6],
    ])
    const wipBy = new Map<string, number>([
      ['FEAT-001', 2.6], ['CHORE-005', 4.2], ['BUG-006', 5.6], ['BUG-007', 6.8], ['REVIEW-008', 8.6], ['DOCS-009', 9.2],
    ])
    return allTickets.map(tk => {
      if (elapsed >= (doneBy.get(tk.id) ?? Infinity)) return { ...tk, status: 'done' }
      if (elapsed >= (wipBy.get(tk.id) ?? Infinity)) return { ...tk, status: 'in_progress' }
      return { ...tk, status: 'backlog' }
    })
  }, [elapsed])

  const donePoints = visibleTickets.filter(t => t.status === 'done').reduce((s, t) => s + t.points, 0)
  const totalPoints = allTickets.reduce((s, t) => s + t.points, 0)

  return (
    <main className="min-h-[100dvh] bg-[#0a0a0f] text-white">
      <header className="border-b border-white/10 bg-black/30 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center gap-3">
          <span className="bg-[#e8322c] text-white text-xs font-extrabold px-3 py-1.5 rounded-full tracking-wide">GLM-5.3</span>
          <h1 className="text-lg md:text-xl font-extrabold">DevTeam Simulator</h1>
          <span className="text-xs text-white/50 hidden sm:inline">watch an AI team ship a feature</span>
          <span className="ml-auto text-[10px] md:text-xs text-white/40">Built by Roman · Z.ai Ambassador</span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        {/* Replay controls */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <button
            onClick={() => { if (phaseIdx >= PHASES.length - 1) setPhaseIdx(-1); setPlaying(p => !p) }}
            className="bg-[#e8322c] hover:bg-[#f04440] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
          >
            {playing ? '⏸ pause' : phaseIdx >= PHASES.length - 1 ? '↻ replay' : '▶ play the sprint'}
          </button>
          <button
            onClick={() => { setPlaying(false); setPhaseIdx(i => Math.min(PHASES.length - 1, i + 1)) }}
            className="bg-[#131318] border border-[#232329] hover:border-white/30 text-white/80 text-xs font-semibold px-3.5 py-2 rounded-full"
          >
            step ▸
          </button>
          <button
            onClick={() => { setPlaying(false); setPhaseIdx(i => Math.max(-1, i - 1)) }}
            className="bg-[#131318] border border-[#232329] hover:border-white/30 text-white/80 text-xs font-semibold px-3.5 py-2 rounded-full"
          >
            ◂ step
          </button>
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            speed
            {[1, 2, 4].map(s => (
              <button key={s} onClick={() => setSpeed(s)} className={`px-2 py-1 rounded-md font-mono ${speed === s ? 'bg-white/15 text-white' : 'hover:bg-white/10'}`}>{s}×</button>
            ))}
          </div>
          <div className="ml-auto text-xs text-white/50">
            story points: <b className="text-white/90">{donePoints}</b>/{totalPoints}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-5">
          <div>
            {/* Kanban */}
            <div className="grid md:grid-cols-3 gap-3">
              {COLUMNS.map(col => (
                <div key={col.key} className="bg-black/25 border border-white/8 rounded-2xl p-3 min-h-56">
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2.5 px-1 flex items-center justify-between">
                    <span>{col.label}</span>
                    <span className="text-white/30">{visibleTickets.filter(t => t.status === col.key).length}</span>
                  </div>
                  <div className="space-y-2">
                    {visibleTickets.filter(t => t.status === col.key).map(tk => {
                      const a = AGENTS[tk.agent as keyof typeof AGENTS]
                      return (
                        <div key={tk.id} className={`bg-[#131318] border rounded-xl p-2.5 transition-all duration-500 ${col.key === 'in_progress' ? 'border-white/25 shadow-[0_0_18px_rgba(255,255,255,0.06)]' : 'border-[#232329]'}`}>
                          <div className="flex items-center gap-1.5 text-[10px] text-white/40">
                            <span className="font-mono">{tk.id}</span>
                            <span className="ml-auto" style={{ color: a?.color }}>{a?.emoji} {tk.agent}</span>
                            <span className="text-white/30">{tk.points}pt</span>
                          </div>
                          <div className="text-xs font-semibold mt-1 leading-4">{tk.title}</div>
                          {col.key === 'done' && (
                            <div className="text-[10px] font-mono text-white/30 mt-1.5">✓ {tk.commit} — {tk.notes}</div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Activity log */}
            <div className="mt-4 bg-[#0d0d12] border border-[#232329] rounded-2xl p-4 font-mono text-xs h-56 overflow-auto" aria-live="polite">
              <div className="text-white/35 mb-2">$ tail -f /var/log/sprint</div>
              {PHASES.slice(0, phaseIdx + 1).map((ph, i) => {
                const a = ph.agent !== 'user' ? AGENTS[ph.agent] : null
                return (
                  <div key={i} className="leading-6 text-white/75">
                    <span className="text-white/30">[{ph.t.toFixed(1)}s]</span>{' '}
                    {a ? <span style={{ color: a.color }}>{a.emoji} {ph.agent}:</span> : <span className="text-[#e8322c]">👤 user:</span>} {ph.label}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Team roster */}
          <aside className="space-y-2.5">
            {(Object.keys(AGENTS) as (keyof typeof AGENTS)[]).map(name => {
              const a = AGENTS[name]
              const active = PHASES[phaseIdx]?.agent === name
              return (
                <div key={name} className={`rounded-xl border p-3 transition-all ${active ? 'bg-[#131318]' : 'bg-black/25 border-white/8'} ${active ? 'shadow-[0_0_18px_rgba(255,255,255,0.07)]' : ''}`} style={active ? { borderColor: a.color } : {}}>
                  <div className="flex items-center gap-2">
                    <span>{a.emoji}</span>
                    <b className="text-sm" style={{ color: a.color }}>{name}</b>
                    {active && <span className="ml-auto text-[9px] uppercase tracking-widest animate-pulse" style={{ color: a.color }}>working…</span>}
                  </div>
                  <div className="text-[11px] text-white/45 mt-1">{a.role}</div>
                </div>
              )
            })}
            <div className="bg-black/25 border border-white/8 rounded-xl p-3 text-[11px] text-white/45 leading-5">
              <b className="text-white/70">Honest labeling:</b> this sprint is a paced replay of the real ticket history of glm53-3d-penthouse-virtual-tour (commits 0b4b053 → 4b15bf3). The agents are role labels for the kinds of work GLM-5.3 performed — one model, wearing four hats.
            </div>
          </aside>
        </div>

        {/* Partner strip */}
        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          <a href="https://dashboard.openadapter.in/?ref=BDPBCR3R" target="_blank" rel="noreferrer" className="bg-[#131318] hover:bg-[#1a1a22] border border-[#232329] rounded-xl p-3.5 text-xs transition-colors">
            <div className="font-bold text-white/85">OpenAdapter — 20% off</div>
            <div className="text-white/45 mt-0.5">ref <span className="font-mono">BDPBCR3R</span></div>
          </a>
          <a href="https://z.ai/subscribe?ic=ROK78RJKNW" target="_blank" rel="noreferrer" className="bg-[#131318] hover:bg-[#1a1a22] border border-[#232329] rounded-xl p-3.5 text-xs transition-colors">
            <div className="font-bold text-white/85">Z.ai Coding Plan — 10% off</div>
            <div className="text-white/45 mt-0.5">code <span className="font-mono">ROK78RJKNW</span></div>
          </a>
        </div>
      </div>
    </main>
  )
}
