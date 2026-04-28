import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

type RecallSeverity = 'high' | 'med' | 'low';
type RecallStatus = 'drafting' | 'in-progress' | 'closed';

interface Recall {
  id: string;
  t: string;
  sev: RecallSeverity;
  status: RecallStatus;
  units: number;
  reached: number;
  sku: string;
  why: string;
  open: string;
  closed?: string;
}

const RECALLS: Recall[] = [
  { id: 'B-2026-04-EX', t: 'Down Puffer · Black · AW25', sev: 'high', status: 'drafting',     units: 1842, reached: 0,   sku: 'TX0457B', why: 'Down filling traced to non-RDS source · ethical risk',  open: '04-26' },
  { id: 'B-2026-03-AC', t: "Kid's Hoodie · Cobalt",      sev: 'med',  status: 'in-progress',   units: 412,  reached: 368, sku: 'TX0421C', why: 'Drawcord length exceeds EN 14682 spec',                  open: '04-19' },
  { id: 'B-2026-01-LZ', t: 'Wool Coat · Charcoal',       sev: 'low',  status: 'closed',         units: 96,   reached: 96,  sku: 'TX0388A', why: 'Mislabeled care symbol (cosmetic)',                       open: '01-12', closed: '02-08' },
];

const REACH_PLAN = [
  ['Passport scan banner', 'automatic',       1842, 'instant'],
  ['Email to registered owners', 'via Klaviyo', 312,  '5 min'],
  ['Retail partner notice', '12 partners',       9,   '24h'],
  ['Public press release', 'RAPEX + Safety Gate', 1,   '2h'],
  ['Dashboard banner · admin', 'internal',       41,  'instant'],
];

const AFFECTED_SUPPLY = [
  ['Source supplier', 'Eastern Down Co. · CN', 'flagged'],
  ['Tier-1',          'Atelier Colmar · FR',    'clean'],
  ['Batch',           'B-2025-08-DC',            'rebuild needed'],
];

const NOTICE: Record<string, string> = {
  'B-2026-04-EX': "We've identified that the down filling for the AW25 Down Puffer in Black may originate from a non-RDS-certified farm. While there's no safety risk, this conflicts with our animal-welfare commitments. We're asking customers to scan their passport to receive a full refund or exchange.",
  'B-2026-03-AC': "We've identified that the drawcord on the Kid's Hoodie in Cobalt exceeds the maximum length specified in EN 14682 for children's garments. As a precaution, we request customers to stop using the hood and contact us for a free replacement or refund.",
  'B-2026-01-LZ': "A mislabeling of care symbols was identified on the Wool Coat in Charcoal. The correct washing instruction is dry-clean only. This is a cosmetic error with no safety implications. Corrected labels are available on request.",
};

export default function RecallsPage() {
  const [sel, setSel] = useState<Recall>(RECALLS[0]);
  const [search, setSearch] = useState('');

  const coverage = Math.round((sel.reached / sel.units) * 100);

  return (
    <AppShell
      active="recalls"
      eyebrow="Active recalls · 2 open · 18 closed YTD"
      title="Recalls"
      actions={
        <button className="btn btn-sage btn-sm" style={{ height: 30 }}>
          <Icon name="alert" size={12} />New recall
        </button>
      }
    >
      <div style={{ padding: '18px 24px 40px', maxWidth: 1280, width: '100%' }}>

        {/* High-severity alert banner */}
        <div className="card" style={{ padding: '16px 20px', background: 'var(--err-soft)', borderColor: 'transparent', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
          <Icon name="alert" size={20} stroke="var(--err)" />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 540, color: 'var(--err)' }}>1 high-severity recall pending your approval</div>
            <Mono style={{ color: 'var(--err)', opacity: 0.8, fontSize: 11 }}>B-2026-04-EX · AI-drafted notice ready · 1,842 units affected</Mono>
          </div>
          <button className="btn btn-sm" onClick={() => setSel(RECALLS[0])}>Review</button>
          <button className="btn btn-sm" style={{ background: 'var(--err)', color: '#fff', borderColor: 'var(--err)' }}>Approve &amp; dispatch</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
          {/* Left: recall list */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
              <span className="h-3">All recalls</span>
              <span className="spacer" />
              <input
                className="input"
                placeholder="Search…"
                style={{ width: 200, height: 28, fontSize: 12 }}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="divide-2">
              {RECALLS.filter(r => !search || r.t.toLowerCase().includes(search.toLowerCase()) || r.id.includes(search)).map(r => (
                <div
                  key={r.id}
                  onClick={() => setSel(r)}
                  style={{ padding: '14px 16px', cursor: 'pointer', background: sel.id === r.id ? 'var(--sage-faint)' : 'transparent' }}
                >
                  <div className="row" style={{ gap: 8, marginBottom: 6 }}>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{r.id}</Mono>
                    <span className={`chip ${r.sev === 'high' ? 'chip-err' : r.sev === 'med' ? 'chip-warn' : ''}`}>{r.sev}</span>
                    <span className={`chip ${r.status === 'closed' ? 'chip-ok' : r.status === 'drafting' ? 'chip-amber' : 'chip-warn'}`}>{r.status}</span>
                    <span className="spacer" />
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>opened {r.open}{r.closed ? ` · closed ${r.closed}` : ''}</Mono>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{r.t}</div>
                  <div className="small" style={{ marginTop: 3 }}>{r.why}</div>
                  <div className="row" style={{ marginTop: 10, gap: 14, fontSize: 11.5 }}>
                    <span><strong className="tnum">{r.units}</strong> <span className="muted">units</span></span>
                    <span><strong className="tnum">{r.reached}</strong> <span className="muted">reached</span></span>
                    <span><strong className="tnum">{Math.round(r.reached / r.units * 100)}%</strong> <span className="muted">coverage</span></span>
                    <span className="spacer" />
                    <div style={{ flex: 1, maxWidth: 140, height: 4, background: 'var(--bg-sunk)', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${Math.round(r.reached / r.units * 100)}%`, background: r.status === 'closed' ? 'var(--yellow)' : 'var(--warn)', borderRadius: 2 }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: detail panels */}
          <div className="col" style={{ gap: 14 }}>
            {/* AI-drafted notice */}
            <div className="card" style={{ padding: 18, background: 'linear-gradient(160deg, var(--sage-faint), var(--bg-elev))' }}>
              <Mono style={{ color: 'var(--amber)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' }}>✦ AI-drafted notice · {sel.id}</Mono>
              <div style={{ marginTop: 10, padding: 14, background: 'var(--bg-elev)', borderRadius: 8, border: '1px solid var(--line)', fontSize: 13, lineHeight: 1.5 }}>
                <strong>Voluntary safety advisory · {sel.t}</strong><br />
                <Mono style={{ color: 'var(--ink-4)', fontSize: 10, display: 'block', marginTop: 4 }}>
                  SKU {sel.sku} · units sold 2025-09-12 → 2026-02-04 · {sel.units.toLocaleString()} units
                </Mono>
                <p style={{ margin: '10px 0 0', color: 'var(--ink-2)' }}>{NOTICE[sel.id]}</p>
              </div>
              <div className="row" style={{ gap: 6, marginTop: 12 }}>
                <button className="btn btn-sage btn-sm">Approve &amp; sign</button>
                <button className="btn btn-sm">Edit copy</button>
                <button className="btn btn-sm btn-ghost">✦ Regenerate</button>
              </div>
            </div>

            {/* Reach plan */}
            <div className="card">
              <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
                <span className="h-3">Reach plan</span>
                <span className="spacer" />
                <span className="small muted">{coverage}% coverage so far</span>
              </div>
              <div className="divide-2">
                {REACH_PLAN.map((c, i) => (
                  <div key={i} className="row" style={{ padding: '10px 16px', gap: 10, fontSize: 12.5 }}>
                    <Icon name="check" size={13} stroke="var(--amber)" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div>{c[0]}</div>
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{c[1]} · {c[2] as number} recipients</Mono>
                    </div>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{c[3]}</Mono>
                  </div>
                ))}
              </div>
            </div>

            {/* Affected supply */}
            <div className="card">
              <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
                <span className="h-3">Affected supply</span>
              </div>
              <div className="divide-2">
                {AFFECTED_SUPPLY.map(r => (
                  <div key={r[0]} className="row" style={{ padding: '10px 16px', fontSize: 12.5 }}>
                    <span className="muted" style={{ width: 120 }}>{r[0]}</span>
                    <span style={{ flex: 1 }}>{r[1]}</span>
                    <span className={`chip ${r[2] === 'clean' ? 'chip-ok' : 'chip-warn'}`}>{r[2]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow stages */}
            <div className="card" style={{ padding: 18 }}>
              <div className="h-3" style={{ marginBottom: 14 }}>Recall workflow</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {([
                  ['Incident detected', 'completed'],
                  ['AI notice drafted', sel.status === 'drafting' || sel.status === 'in-progress' || sel.status === 'closed' ? 'completed' : 'pending'],
                  ['Legal review', sel.status === 'in-progress' || sel.status === 'closed' ? 'completed' : sel.status === 'drafting' ? 'active' : 'pending'],
                  ['Approve & sign', sel.status === 'in-progress' || sel.status === 'closed' ? 'completed' : 'pending'],
                  ['Notifications dispatched', sel.status === 'in-progress' || sel.status === 'closed' ? 'completed' : 'pending'],
                  ['Closed', sel.status === 'closed' ? 'completed' : 'pending'],
                ] as [string, string][]).map(([label, state]) => (
                  <div key={label} className="row" style={{ gap: 10, fontSize: 13 }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: 99, border: '2px solid',
                      borderColor: state === 'completed' ? 'var(--yellow)' : state === 'active' ? 'var(--warn)' : 'var(--line)',
                      background: state === 'completed' ? 'var(--yellow)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      {state === 'completed' && <Icon name="check" size={11} stroke="var(--ink)" />}
                    </div>
                    <span style={{ color: state === 'pending' ? 'var(--ink-4)' : 'var(--ink)' }}>{label}</span>
                    {state === 'active' && <span className="chip chip-warn">current</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
