import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

type EventStatus = 'ok' | 'warn';

const EVENTS: [string, string, string, string, string, string, string, EventStatus][] = [
  ['14:22:08', 'Elin Bremer',       'signed',    'TX0448B',              'passport',    'Buypass eIDAS QSig · 1024-bit',    'tx-0448b-2026-04-26-eb', 'ok'],
  ['14:21:41', 'AI · Haiku',        'auto-filled','TX0462B',              'passport',    '5 fields · purchase order',        'ai-tx-0462b-04-26',      'ok'],
  ['13:48:02', 'System',            'rotated',   'cert-2026-q2',         'certificate', 'Buypass · auto rotation',          'rot-2026-q2',            'ok'],
  ['13:47:55', 'System',            're-signed',  '8,401 passports',      'batch',       'post-rotation re-sign',            'rot-2026-q2-resign',     'ok'],
  ['11:04:18', 'Karl Olsen',        'invited',   'Bremer Wolle GmbH',    'supplier',    'as Tier-2 spinning',               'inv-bwg-1',              'ok'],
  ['10:31:00', 'Mira Salonen',      'transferred','TX0418A',              'passport',    'to Vestiaire Collective',          'cot-tx-0418a',           'ok'],
  ['09:31:14', 'AI · Haiku',        'flagged',   'TX0455B',              'passport',    'SVHC declaration expires 4d',      'flag-tx-0455b',          'warn'],
  ['09:08:50', 'Elin Bremer',       'published', 'TX0461A',              'passport',    'minor update · v1.4',              'pub-tx-0461a-v14',       'ok'],
  ['Yest 18:42','API · Centric PLM','synced',    '174 SKUs',             'integration', 'BOM updates',                      'sync-plm-04-25',         'ok'],
  ['Yest 14:11','Elin Bremer',      'revoked',   'API token · old-staging','token',     'rotation policy',                  'rev-tok-old-stg',        'ok'],
  ['Yest 09:00','AI · Haiku',       'detected',  '3× scan spike TX0457B','anomaly',    'press mention?',                   'an-tx-0457b-04-25',      'warn'],
  ['2d ago',   'System',            'exported',  'audit-q1-2026.pdf',    'export',      'requested by Mira Salonen',        'exp-q1-2026',            'ok'],
];

function StatusDot({ s }: { s: string }) {
  return (
    <span style={{
      width: 7, height: 7, borderRadius: 99,
      background: s === 'ok' ? 'var(--amber)' : 'var(--warn)',
      display: 'inline-block', flexShrink: 0,
    }} />
  );
}

export default function SignaturesPage() {
  const [tab, setTab] = useState('all');

  const filtered = EVENTS.filter(e => {
    if (tab === 'all') return true;
    if (tab === 'sig') return e[2] === 'signed' || e[2] === 're-signed';
    if (tab === 'ai') return e[1].startsWith('AI');
    if (tab === 'sys') return e[1] === 'System';
    if (tab === 'flag') return e[7] === 'warn';
    return true;
  });

  return (
    <AppShell
      active="sigs"
      eyebrow="Tamper-evident · eIDAS-2 QTS · WORM"
      title="Signatures & audit log"
      actions={
        <>
          <button className="btn btn-sm" style={{ height: 30 }}>
            <Icon name="download" size={12} />Export PDF
          </button>
          <button className="btn btn-sm" style={{ height: 30 }}>
            <Icon name="signature" size={12} />Verify chain
          </button>
        </>
      }
    >
      <div style={{ padding: '18px 24px 6px', maxWidth: 1280, width: '100%' }}>
        {/* Stats cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden', background: 'var(--bg-elev)', marginBottom: 18 }}>
          {([
            ['Active certificate', 'Buypass QSig 2026-Q2', 'expires 2026-07-18', 'ok'],
            ['Chain integrity', '100%', '22,418 / 22,418 verified', 'ok'],
            ['Last rotation', '13:48 today', 're-signed 8,401 SKUs', 'ok'],
            ['Audit retention', '7 years', 'Frankfurt · Stockholm', 'ok'],
          ] as [string, string, string, string][]).map((c, i) => (
            <div key={i} style={{ padding: '14px 18px', borderRight: i < 3 ? '1px solid var(--line)' : 'none' }}>
              <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{c[0].toUpperCase()}</Mono>
              <div style={{ fontSize: 15, fontWeight: 540, letterSpacing: '-0.01em', marginTop: 4 }}>{c[1]}</div>
              <div className="row" style={{ gap: 6, marginTop: 6 }}>
                <StatusDot s={c[3]} />
                <span className="small">{c[2]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Filter row */}
        <div className="row" style={{ marginBottom: 14, gap: 8, flexWrap: 'wrap' }}>
          <input className="input" placeholder="Search by passport, signer, hash, action…" style={{ maxWidth: 360 }} />
          <span style={{ width: 1, height: 20, background: 'var(--line)' }} />
          {([['all', 'All'], ['sig', 'Signatures'], ['ai', 'AI'], ['sys', 'System'], ['flag', 'Flagged · 2']] as [string, string][]).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`btn btn-sm ${tab === k ? 'btn-primary' : ''}`}>{l}</button>
          ))}
          <span className="spacer" />
          <button className="btn btn-sm"><Icon name="filter" size={12} />Range · 7d</button>
        </div>

        {/* Batch re-sign action bar */}
        <div className="row" style={{ marginBottom: 14, padding: '10px 14px', background: 'var(--sage-faint)', border: '1px solid var(--line)', borderRadius: 8, gap: 12 }}>
          <Icon name="signature" size={16} stroke="var(--amber)" />
          <div style={{ flex: 1, fontSize: 13 }}>
            <span style={{ fontWeight: 500 }}>Batch re-sign available</span>
            <span className="muted" style={{ marginLeft: 8 }}>14 passports have signatures expiring within 30 days</span>
          </div>
          <button className="btn btn-sage btn-sm">Re-sign batch (14)</button>
          <button className="btn btn-sm">Review list</button>
        </div>

        {/* Audit log table */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ background: 'var(--bg-sunk)' }}>
                {['Time', 'Actor', 'Action', 'Object', 'Kind', 'Detail', 'Hash', 'OK'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '9px 14px', fontWeight: 500, fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid var(--line)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--line-2)', background: e[7] === 'warn' ? 'var(--warn-soft)' : 'transparent' }}>
                  <td style={{ padding: '10px 14px', whiteSpace: 'nowrap' }} className="mono">{e[0]}</td>
                  <td style={{ padding: '10px 14px', fontWeight: 500, color: e[1].startsWith('AI') ? 'var(--amber)' : e[1] === 'System' ? 'var(--ink-4)' : 'var(--ink)' }}>{e[1]}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--ink-3)' }}>{e[2]}</td>
                  <td style={{ padding: '10px 14px' }} className="mono">{e[3]}</td>
                  <td style={{ padding: '10px 14px' }}><span className="chip">{e[4]}</span></td>
                  <td style={{ padding: '10px 14px', color: 'var(--ink-3)' }}>{e[5]}</td>
                  <td style={{ padding: '10px 14px', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} className="mono">
                    <span style={{ color: 'var(--ink-4)' }}>0x{e[6]}…</span>
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    {e[7] === 'warn'
                      ? <Icon name="alert" size={13} stroke="var(--warn)" />
                      : <Icon name="check" size={13} stroke="var(--amber)" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row" style={{ padding: '10px 14px', borderTop: '1px solid var(--line)', background: 'var(--bg-sunk)' }}>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>Showing {filtered.length} of 184,302 events · archived to immutable storage (eu-central-1, eu-north-1)</Mono>
            <span className="spacer" />
            <button className="btn btn-sm">Load more</button>
          </div>
        </div>

        {/* Chain of custody */}
        <div className="card" style={{ marginTop: 18, padding: 18, background: 'linear-gradient(160deg, var(--sage-faint), var(--bg-elev))' }}>
          <div className="row" style={{ gap: 10 }}>
            <Icon name="shield" size={20} stroke="var(--amber)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 540, fontSize: 14 }}>Chain of custody — verified</div>
              <Mono style={{ color: 'var(--ink-3)', fontSize: 11 }}>Last verified 14:22:08 · all 22,418 passport signatures cryptographically linked to root.</Mono>
            </div>
            <button className="btn btn-sm">Verify now</button>
            <button className="btn btn-sm">Anchor to ETH</button>
          </div>
        </div>

        {/* Signature status summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 18 }}>
          {([
            ['Valid', '22,404', 'chip-ok', 'All signatures verified and within validity period.'],
            ['Expiring soon', '14', 'chip-warn', 'Signatures expire within 30 days. Batch re-sign recommended.'],
            ['Expired', '0', '', 'No expired signatures. All passports covered.'],
          ] as [string, string, string, string][]).map(([label, count, chipClass, desc]) => (
            <div key={label} className="card" style={{ padding: 16 }}>
              <div className="row" style={{ gap: 8, marginBottom: 8 }}>
                <span className={`chip ${chipClass}`}>{label}</span>
                <span className="spacer" />
                <span className="tnum" style={{ fontSize: 20, fontWeight: 580, letterSpacing: '-0.025em' }}>{count}</span>
              </div>
              <div className="small">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
