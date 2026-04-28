import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

const SUPS = [
  { id: 'BWG-1', n: 'Bremer Wolle GmbH',     c: 'DE', tier: 2, role: 'Spinning',          skus: 11, status: 'live',     grade: 'A',  resp: 'Manuel Bremer',  last: '2d',    certs: ['GOTS', 'RWS'],     score: 96 },
  { id: 'TT-2',  n: 'Tenuta Tessile S.r.l.', c: 'IT', tier: 2, role: 'Dyeing & finishing', skus: 8,  status: 'awaiting', grade: 'B+', resp: 'Andrea Conti',   last: '9d',    certs: ['Bluesign'],        score: 62 },
  { id: 'AC-3',  n: 'Atelier Colmar',        c: 'FR', tier: 1, role: 'CMT · cut/sew',      skus: 42, status: 'live',     grade: 'A',  resp: 'Hélène Voss',    last: '1d',    certs: ['SA8000'],          score: 91 },
  { id: 'PB-4',  n: 'Põhja Botanic OÜ',      c: 'EE', tier: 3, role: 'Fibre · linen',      skus: 6,  status: 'live',     grade: 'A−', resp: 'Liis Tamm',      last: '4d',    certs: ['EU-Eco'],          score: 89 },
  { id: 'KZ-5',  n: 'Kanto Zairyō K.K.',     c: 'JP', tier: 3, role: 'Cotton · BCI',       skus: 14, status: 'review',   grade: 'B',  resp: 'Hiro Tanaka',    last: '14d',   certs: ['BCI'],             score: 71 },
  { id: 'PT-6',  n: 'Porto Trims',           c: 'PT', tier: 1, role: 'Buttons & trim',     skus: 3,  status: 'live',     grade: 'A−', resp: 'Rui Marques',    last: '5d',    certs: ['REACH'],           score: 88 },
  { id: 'NB-7',  n: 'Nordic Buttons AB',     c: 'SE', tier: 1, role: 'Hardware',           skus: 9,  status: 'live',     grade: 'A',  resp: 'Sven Lind',      last: 'today', certs: ['REACH', 'OEKO'],   score: 94 },
  { id: 'AG-8',  n: 'Aegean Garments',       c: 'GR', tier: 1, role: 'CMT · knitwear',     skus: 18, status: 'awaiting', grade: 'B',  resp: 'Maria Pappas',   last: '7d',    certs: ['SA8000'],          score: 68 },
];

const CONVOS: Record<string, [string, string, string][]> = {
  'TT-2': [
    ['Andrea', '9d', 'Re: SVHC 2026 renewal — will get back to you next week.'],
    ['You', '9d', 'Hi Andrea — friendly reminder, expires 2026-04-30.'],
    ['AI', '5d', 'Auto-followup sent (paused — escalation recommended).'],
  ],
  'BWG-1': [
    ['Manuel', '2d', 'Attached the updated GOTS cert — valid through 2027-03.'],
    ['You', '3d', 'Hi Manuel — Q1 audit summary received, looks clean.'],
    ['AI', '2d', 'Trust score updated to 96 after cert renewal.'],
  ],
};

export default function SuppliersPage() {
  const [sel, setSel] = useState(SUPS[1]);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = SUPS.filter(s => {
    const matchTab = tab === 'all' || tab === 'await' && s.status === 'awaiting' || tab === 'flag' && s.score < 70 || tab === 't1' && s.tier === 1 || tab === 't2' && s.tier === 2 || tab === 't3' && s.tier === 3;
    const matchSearch = !search || s.n.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const convo = CONVOS[sel.id] || [];

  return (
    <AppShell
      active="suppliers"
      eyebrow="Network · 41 suppliers · 8 tiers"
      title="Suppliers"
      actions={
        <>
          <button className="btn btn-sm" style={{ height: 30 }}>
            <Icon name="download" size={12} />Export
          </button>
          <button className="btn btn-sage btn-sm" style={{ height: 30 }}>
            <Icon name="plus" size={12} />Invite supplier
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {/* Main list */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Filter bar */}
          <div className="row" style={{ padding: '12px 20px', borderBottom: '1px solid var(--line)', gap: 8, flexWrap: 'wrap' }}>
            <input
              className="input"
              placeholder="Search 41 suppliers, certs, contacts…"
              style={{ maxWidth: 340 }}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span style={{ width: 1, height: 18, background: 'var(--line)' }} />
            {([['all', 'All · 41'], ['await', 'Awaiting · 6'], ['flag', 'Flagged · 2'], ['t1', 'Tier 1 · 14'], ['t2', 'Tier 2 · 19'], ['t3', 'Tier 3 · 8']] as [string, string][]).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`btn btn-sm ${tab === k ? 'btn-primary' : ''}`} style={{ whiteSpace: 'nowrap' }}>{l}</button>
            ))}
            <span className="spacer" />
            <button className="btn btn-sm"><Icon name="filter" size={12} />Filter</button>
          </div>

          {/* Stats bar */}
          <div style={{ padding: '14px 20px', display: 'flex', gap: 14, borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
            {([['41', 'Suppliers'], ['8', 'Countries'], ['78%', 'Resp. rate · 30d'], ['B+', 'Avg. trust grade'], ['2', 'Flagged']] as [string, string][]).map(([v, l], i) => (
              <div key={i} style={{ flex: 1, paddingRight: 14, borderRight: i < 4 ? '1px solid var(--line-2)' : 'none' }}>
                <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{l.toUpperCase()}</Mono>
                <div className="h-3 tnum" style={{ fontSize: 22, marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ position: 'sticky', top: 0, background: 'var(--bg-elev)', zIndex: 1 }}>
                  {['Supplier', 'Tier', 'Role', 'Country', 'SKUs', 'Status', 'Contact', 'Grade', 'Last contact'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 14px', borderBottom: '1px solid var(--line)', fontWeight: 500, fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr
                    key={s.id}
                    onClick={() => setSel(s)}
                    style={{ cursor: 'pointer', background: sel.id === s.id ? 'var(--sage-faint)' : 'transparent', borderBottom: '1px solid var(--line-2)' }}
                  >
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 500 }}>{s.n}</div>
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{s.id}</Mono>
                    </td>
                    <td style={{ padding: '12px 14px' }}><span className="chip">T{s.tier}</span></td>
                    <td style={{ padding: '12px 14px', color: 'var(--ink-3)' }}>{s.role}</td>
                    <td style={{ padding: '12px 14px' }}><Mono>{s.c}</Mono></td>
                    <td style={{ padding: '12px 14px' }} className="tnum">{s.skus}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span className={`chip ${s.status === 'live' ? 'chip-ok' : s.status === 'awaiting' ? 'chip-warn' : 'chip-amber'}`}>{s.status}</span>
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--ink-3)' }}>{s.resp}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontWeight: 500, color: s.grade.startsWith('A') ? 'var(--amber)' : s.grade === 'B+' ? 'var(--warn)' : 'var(--ink-3)' }}>{s.grade}</span>
                    </td>
                    <td style={{ padding: '12px 14px', color: 'var(--ink-4)' }} className="mono">{s.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail aside */}
        <aside style={{ width: 380, borderLeft: '1px solid var(--line)', background: 'var(--bg-elev)', overflow: 'auto', flexShrink: 0 }}>
          {/* Header */}
          <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--line)' }}>
            <div className="row" style={{ gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'var(--bg-sunk)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600 }}>{sel.c}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 540, letterSpacing: '-0.01em' }}>{sel.n}</div>
                <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{sel.id} · Tier {sel.tier} · {sel.role}</Mono>
              </div>
            </div>
            <div className="row" style={{ gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
              <span className={`chip ${sel.status === 'live' ? 'chip-ok' : 'chip-warn'}`}>{sel.status}</span>
              <span className="chip chip-amber">Trust {sel.grade}</span>
              <span className="chip">{sel.skus} SKUs</span>
              {sel.certs.map(c => <span key={c} className="chip">{c}</span>)}
            </div>
            <div className="row" style={{ gap: 6, marginTop: 14 }}>
              <button className="btn btn-sage btn-sm" style={{ flex: 1 }}><Icon name="chat" size={12} />Message</button>
              <button className="btn btn-sm"><Icon name="doc" size={12} />Request data</button>
              <button className="btn btn-sm"><Icon name="more" size={12} /></button>
            </div>
          </div>

          {/* AI Summary */}
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line)', background: 'var(--sage-faint)' }}>
            <Mono style={{ color: 'var(--amber)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' }}>✦ AI summary</Mono>
            <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.5 }}>
              {sel.n} is your {sel.role.toLowerCase()} for {sel.skus} SKUs.{' '}
              {sel.status === 'awaiting'
                ? <>You&apos;re waiting on the <strong>SVHC declaration renewal</strong> — sent 9 days ago, no reply. {sel.resp} historically replies within 24h, so this is unusual. <strong>Recommend</strong>: escalate via phone.</>
                : <>All declarations current. Last audit Q4/2025 was clean. Score steady at {sel.score}/100.</>}
            </p>
          </div>

          {/* Trust score */}
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line)' }}>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Trust score · {sel.score}/100</Mono>
            <div style={{ height: 6, background: 'var(--bg-sunk)', borderRadius: 3 }}>
              <div style={{ height: '100%', width: `${sel.score}%`, background: sel.score > 85 ? 'var(--yellow)' : 'var(--warn)', borderRadius: 3 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12, fontSize: 12 }}>
              {([['Response time', '24h avg'], ['Audit recency', 'Q4/25'], ['Doc completeness', '94%'], ['Cert. validity', 'clean']] as [string, string][]).map(([k, v]) => (
                <div key={k}>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 10, display: 'block' }}>{k.toUpperCase()}</Mono>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation */}
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line)' }}>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 10 }}>Conversation</Mono>
            <div className="divide-2">
              {convo.length > 0 ? convo.map((m, i) => (
                <div key={i} style={{ padding: '8px 0', fontSize: 12.5 }}>
                  <div className="row" style={{ gap: 6 }}>
                    <span style={{ fontWeight: 500, color: m[0] === 'AI' ? 'var(--amber)' : 'var(--ink-2)' }}>{m[0]}</span>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{m[1]} ago</Mono>
                  </div>
                  <div className="muted" style={{ marginTop: 2 }}>{m[2]}</div>
                </div>
              )) : (
                <div style={{ padding: '8px 0', fontSize: 12.5, color: 'var(--ink-4)' }}>No recent messages.</div>
              )}
            </div>
            <button className="btn btn-sm" style={{ marginTop: 10, width: '100%' }}>
              <Icon name="spark" size={12} stroke="var(--amber)" />✦ Draft escalation
            </button>
          </div>

          {/* SKUs they touch */}
          <div style={{ padding: '14px 20px' }}>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 10 }}>SKUs they touch</Mono>
            {['TX0455B Linen Trouser · Natural', 'TX0457A Linen Shirt · Sand', 'TX0512A Curtain · Stone'].map(s => (
              <div key={s} style={{ padding: '6px 0', fontSize: 12.5, borderBottom: '1px solid var(--line-2)' }}>{s}</div>
            ))}
            <Link className="small" href="/app/catalog" style={{ color: 'var(--amber)', display: 'block', marginTop: 8 }}>See all {sel.skus} →</Link>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
