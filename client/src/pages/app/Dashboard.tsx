import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

/* ── Sparkline ─────────────────────────────────────────────── */
function Sparkline({ data, color = 'var(--ok-line)', h = 32, w = 120 }: {
  data: number[];
  color?: string;
  h?: number;
  w?: number;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 2) - 1}`)
    .join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={color} opacity="0.10" />
    </svg>
  );
}

/* ── KPI card ─────────────────────────────────────────────── */
function KPI({ eyebrow, value, delta, trend, suffix }: {
  eyebrow: string;
  value: string;
  delta?: string;
  trend: number[];
  suffix?: string;
}) {
  const isNeg = delta?.startsWith('-');
  const isPos = delta?.startsWith('+');
  const deltaColor = isPos ? 'var(--amber-deep)' : isNeg ? 'var(--err)' : 'var(--ink-4)';
  return (
    <div style={{ padding: '18px 20px', borderRight: '1px solid var(--line)' }}>
      <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>{eyebrow}</Mono>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginTop: 6 }}>
        <div className="h-1 tnum" style={{ fontSize: 28, lineHeight: 1 }}>{value}</div>
        {suffix && <span style={{ fontSize: 13, color: 'var(--ink-4)', fontWeight: 400, marginBottom: 2 }}>{suffix}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, fontSize: 11.5 }}>
        <span style={{ color: deltaColor, fontFamily: 'var(--mono)', fontVariantNumeric: 'tabular-nums' }}>{delta} 7d</span>
        <span style={{ flex: 1 }} />
        <Sparkline data={trend} color={isNeg ? 'var(--err)' : 'var(--ok-line)'} w={70} h={20} />
      </div>
    </div>
  );
}

/* ── AI Inbox ─────────────────────────────────────────────── */
const INBOX_ITEMS = [
  { sev: 'err',  ic: 'alert',     t: 'Linen Trouser · SVHC declaration expires in 4d', s: 'Tenuta Tessile not responded · 2 follow-ups sent', a: 'Escalate' },
  { sev: 'warn', ic: 'spark',     t: 'AI: Carbon footprint for AW26 Outdoor is 22% above category average', s: 'Suggested 3 supplier alternatives', a: 'Review' },
  { sev: 'sage', ic: 'spark',     t: 'AI drafted recall notice for B-2026-04-EX (12 SKUs)', s: 'Pending your approval · safety advisory', a: 'Approve & sign' },
  { sev: 'ok',   ic: 'check',     t: 'Buypass eIDAS rotation completed · 8 401 passports re-signed', s: 'No customer-facing changes', a: 'View log' },
  { sev: 'sage', ic: 'graph',     t: 'Down Puffer · Black saw a 3× scan spike on 2026-04-23', s: 'Likely Vogue mention · trace to source?', a: 'Investigate' },
  { sev: 'warn', ic: 'truck',     t: 'Bremer Wolle GmbH supplier audit due in 21d', s: 'Last audit Q4/2025 · GOTS scope', a: 'Schedule' },
  { sev: 'sage', ic: 'spark',     t: 'AI: 3 fields auto-filled in TX0462B from purchase order', s: 'Confidence ≥92% · awaiting your accept', a: 'Review' },
];

function sevBg(sev: string) {
  if (sev === 'err') return 'var(--err-soft)';
  if (sev === 'warn') return 'var(--warn-soft)';
  if (sev === 'sage') return '#FFF4C2';
  return 'var(--ok-soft)';
}
function sevColor(sev: string) {
  if (sev === 'err') return 'var(--err)';
  if (sev === 'warn') return 'var(--warn)';
  if (sev === 'sage') return '#6F5408';
  return 'var(--amber-deep)';
}

function Inbox() {
  return (
    <div className="card">
      <div className="row" style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
        <Icon name="inbox" size={15} />
        <span className="h-3">AI inbox</span>
        <span className="chip chip-sage" style={{ marginLeft: 6 }}>{INBOX_ITEMS.length} new</span>
        <span className="spacer" />
        <button className="btn btn-sm btn-ghost"><Icon name="filter" size={12} />Filter</button>
        <button className="btn btn-sm btn-ghost"><Icon name="settings" size={12} /></button>
      </div>
      <div className="divide-2">
        {INBOX_ITEMS.map((item, idx) => (
          <div key={idx} className="row" style={{ padding: '12px 18px', gap: 12, alignItems: 'flex-start' }}>
            <span style={{
              width: 28, height: 28, borderRadius: 6,
              background: sevBg(item.sev),
              color: sevColor(item.sev),
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Icon name={item.ic} size={14} strokeWidth={1.7} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.005em' }}>{item.t}</div>
              <div className="small" style={{ marginTop: 3 }}>{item.s}</div>
            </div>
            <button className="btn btn-sm" style={{ flexShrink: 0 }}>{item.a} <Icon name="arrowR" size={11} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Scan map ─────────────────────────────────────────────── */
const REGIONS: [string, number][] = [
  ['DE', 32], ['FR', 18], ['IT', 14], ['ES', 11], ['NL', 8], ['SE', 6], ['UK', 5], ['Other', 6]
];
const SCAN_TREND = [1200, 1380, 1420, 1290, 1610, 1880, 2120, 1980, 2310, 2150, 2580, 2890, 3100, 2940];

function ScanMap() {
  return (
    <div className="card">
      <div className="row" style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
        <span className="h-3">Scans · last 7d</span>
        <span className="spacer" />
        <span className="chip chip-ok">+18%</span>
        <Mono style={{ color: 'var(--ink-4)' }}>94,210 total</Mono>
      </div>
      <div style={{ padding: 18, overflowX: 'auto' }}>
        <Sparkline data={SCAN_TREND} w={480} h={68} color="var(--ok-line)" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 0, marginTop: 18, borderTop: '1px solid var(--line-2)' }}>
          {REGIONS.map(([r, p]) => (
            <div key={r} style={{ padding: '10px 8px', borderRight: '1px solid var(--line-2)' }}>
              <Mono style={{ color: 'var(--ink-4)', fontSize: 10, display: 'block' }}>{r}</Mono>
              <div className="tnum" style={{ fontSize: 17, fontWeight: 540, letterSpacing: '-0.02em', marginTop: 2 }}>
                {p}<span style={{ fontSize: 11, color: 'var(--ink-4)' }}>%</span>
              </div>
              <div style={{ height: 3, background: '#EFEAD8', marginTop: 6, borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${Math.min(p * 3, 100)}%`, background: 'var(--ok-line)', borderRadius: 2 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Activity feed ─────────────────────────────────────────── */
const ACTIVITY_ROWS = [
  ['14:22', 'Elin', 'signed',           'TX0448B Merino Crew · Ink',           'eIDAS · Buypass'],
  ['13:48', 'AI',   'auto-filled',      '5 fields in TX0462B Indigo Denim',    'PEF · 96% conf.'],
  ['11:04', 'Karl', 'invited',          'Bremer Wolle GmbH',                   'as Tier-2 supplier'],
  ['09:31', 'AI',   'flagged',          'TX0455B Linen Trouser',               'SVHC expires 4d'],
  ['Yest.', 'Mira', 'transferred',      'TX0418A → Vestiaire Collective',      'eIDAS chain-of-custody'],
  ['Yest.', 'AI',   'detected anomaly', 'Down Puffer scan spike +210%',        'press mention?'],
];

function Activity() {
  return (
    <div className="card">
      <div className="row" style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
        <span className="h-3">Activity</span>
        <span className="spacer" />
        <Link to="/app/signatures" className="small" style={{ color: 'var(--amber-deep)' }}>Audit log →</Link>
      </div>
      <div className="divide-2" style={{ padding: '4px 0' }}>
        {ACTIVITY_ROWS.map((r, i) => (
          <div key={i} className="row" style={{ padding: '8px 18px', gap: 10, fontSize: 12.5 }}>
            <Mono style={{ color: 'var(--ink-4)', width: 46 }}>{r[0]}</Mono>
            <span style={{ minWidth: 42, color: r[1] === 'AI' ? 'var(--amber-deep)' : 'var(--ink-2)', fontWeight: 500 }}>{r[1]}</span>
            <span className="muted">{r[2]}</span>
            <span style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r[3]}</span>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{r[4]}</Mono>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Compliance coverage ─────────────────────────────────── */
const COVERAGE_ITEMS: [string, number][] = [
  ['ESPR · Annex II', 98],
  ['eIDAS signing', 100],
  ['Translations', 96],
  ['SVHC declarations', 88],
  ['Carbon methodology', 92],
];

function Coverage() {
  return (
    <div className="card">
      <div className="row" style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
        <span className="h-3">Compliance coverage</span>
        <span className="spacer" />
        <Mono style={{ color: 'var(--ink-4)' }}>SKU-weighted</Mono>
      </div>
      <div style={{ padding: 18 }}>
        {COVERAGE_ITEMS.map(([k, v]) => (
          <div key={k} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 13 }}>{k}</span>
              <Mono className="tnum" style={{ color: v < 90 ? 'var(--warn)' : 'var(--amber-deep)' }}>{v}%</Mono>
            </div>
            <div style={{ height: 4, background: '#EFEAD8', borderRadius: 2 }}>
              <div style={{ height: '100%', width: `${v}%`, background: v < 90 ? 'var(--warn)' : 'var(--ok-line)', borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Quick actions ─────────────────────────────────────────── */
const QUICK_ACTIONS = [
  ['plus',      'New passport',      '/app/editor'],
  ['copy',      'Bulk import CSV',   '/app/integrations'],
  ['truck',     'Invite supplier',   '/app/suppliers'],
  ['signature', 'Re-sign batch',     '/app/signatures'],
  ['alert',     'Initiate recall',   '/app/recalls'],
] as const;

function QuickActions() {
  return (
    <div className="card">
      <div className="row" style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
        <span className="h-3">Quick actions</span>
      </div>
      <div className="divide-2">
        {QUICK_ACTIONS.map(([ic, l, h]) => (
          <Link key={l} to={h} className="row" style={{ padding: '10px 18px', gap: 10, color: 'var(--ink-2)', textDecoration: 'none' }}>
            <Icon name={ic} size={14} stroke="var(--ink-3)" />
            <span style={{ flex: 1, fontSize: 13 }}>{l}</span>
            <Icon name="arrowR" size={12} stroke="var(--ink-4)" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ── Upcoming events ─────────────────────────────────────── */
const UPCOMING = [
  { date: '2026-05-18', title: 'Buypass cert. rotation',  sub: 'no action needed', kind: '' },
  { date: '2026-06-01', title: 'GOTS audit · Bremer Wolle', sub: 'schedule',       kind: '' },
  { date: '2027-07-01', title: 'ESPR enforcement begins', sub: '82 days remaining', kind: 'amber' },
];

function Upcoming() {
  return (
    <div className="card" style={{ padding: 18 }}>
      <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>Upcoming</Mono>
      <div className="divide-2" style={{ marginTop: 10 }}>
        {UPCOMING.map((ev, i) => (
          <div key={i} style={{ padding: '10px 0' }}>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{ev.date}</Mono>
            <div className="row" style={{ gap: 8, marginTop: 2 }}>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{ev.title}</span>
              <span className="spacer" />
              <span className={`chip${ev.kind === 'amber' ? ' chip-amber' : ''}`}>{ev.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function DashboardPage() {
  const [period, setPeriod] = useState('7d');

  return (
    <AppShell
      active="dashboard"
      eyebrow="Northfield Textiles · Production"
      title="Dashboard"
      actions={
        <Link to="/app/editor" className="btn btn-sage btn-sm" style={{ height: 30 }}>
          <Icon name="plus" size={12} />New passport
        </Link>
      }
    >
      <div style={{ padding: '20px 24px 40px', maxWidth: 1280, width: '100%', alignSelf: 'flex-start' }}>
        {/* Greeting + period selector */}
        <div className="row" style={{ marginBottom: 18, gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 className="h-1" style={{ margin: 0, fontSize: 34 }}>Good morning, Elin.</h1>
            <p className="lead" style={{ margin: '6px 0 0', fontSize: 15 }}>
              2 things need your eye today.{' '}
              <span style={{ color: 'var(--amber-deep)', fontWeight: 500 }}>AI cleared 14 from your queue overnight.</span>
            </p>
          </div>
          <span className="spacer" />
          <div className="row" style={{ gap: 6 }}>
            {(['7d', '30d', 'QTD', 'YTD'] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`btn btn-sm${period === p ? ' btn-primary' : ''}`}
                style={{ height: 28, padding: '4px 10px' }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* KPI strip */}
        <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', overflow: 'hidden', marginBottom: 20 }}>
          <KPI eyebrow="Live passports"    value="22,418" delta="+312"  trend={[20, 21, 22, 21, 22, 23, 22, 22, 22, 23, 22.4]} />
          <KPI eyebrow="Scans · 7d"        value="94.2"   suffix="k"    delta="+18%" trend={[60, 68, 72, 69, 80, 88, 94]} />
          <KPI eyebrow="Sig. validity"     value="100"    suffix="%"    delta="0"    trend={[100, 100, 100, 99.9, 100, 100, 100]} />
          <KPI eyebrow="Trust grade · avg" value="A−"                   delta="+0.3" trend={[3.4, 3.5, 3.5, 3.6, 3.7, 3.7, 3.8]} />
          <KPI eyebrow="Attention"         value="2"                    delta="-3"   trend={[8, 7, 5, 4, 3, 5, 2]} />
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 }}>
          {/* Left column */}
          <div className="col" style={{ gap: 20 }}>
            <Inbox />
            <ScanMap />
            <Activity />
          </div>

          {/* Right column */}
          <div className="col" style={{ gap: 20 }}>
            {/* Daily briefing */}
            <div className="card" style={{ background: '#FFF8DC', border: '1px solid #E9C557', padding: 18 }}>
              <Mono style={{ color: '#3D2E08', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>Daily briefing · ✦ AI</Mono>
              <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.55, letterSpacing: '-0.005em' }}>
                Three of your <strong>22,418</strong> passports need attention before Friday.{' '}
                <strong>Tenuta Tessile</strong> is your blocker — escalate Andrea Conti. Carbon for AW26 Outdoor
                is trending high; I found <strong>3 alternative spinning suppliers</strong> in EU with 30% lower footprint.
              </p>
              <div className="row" style={{ gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                <button className="btn btn-sm btn-sage">Open queue →</button>
                <button className="btn btn-sm">Review suppliers</button>
                <button className="btn btn-sm btn-ghost">Dismiss</button>
              </div>
            </div>

            <Coverage />
            <QuickActions />
            <Upcoming />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .dash-grid { grid-template-columns: 1fr !important; }
          .kpi-grid  { grid-template-columns: repeat(2, 1fr) !important; }
          .kpi-grid > div { border-bottom: 1px solid var(--line); }
        }
        @media (max-width: 640px) {
          .kpi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </AppShell>
  );
}
