import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';
import BrandMark from '../../components/BrandMark';

/* ── Sample data ────────────────────────────────────────── */
const SAMPLE = [
  { id: 'TX0448B', sku: 'NT-MC-INK-M',   name: 'Merino Crew · Ink',           coll: 'AW26 Core',     status: 'live',      reg: 'ESPR',   upd: '2 h ago',  scans: '1.4k' },
  { id: 'TX0449B', sku: 'NT-MC-INK-S',   name: 'Merino Crew · Ink',           coll: 'AW26 Core',     status: 'live',      reg: 'ESPR',   upd: '2 h ago',  scans: '1.1k' },
  { id: 'TX0450B', sku: 'NT-MC-CLY-L',   name: 'Merino Crew · Clay',          coll: 'AW26 Core',     status: 'live',      reg: 'ESPR',   upd: '4 h ago',  scans: '982' },
  { id: 'TX0451B', sku: 'NT-OXF-WHT-M',  name: 'Oxford Shirt · White',        coll: 'AW26 Core',     status: 'draft',     reg: 'ESPR',   upd: '18 m ago', scans: '—' },
  { id: 'TX0452B', sku: 'NT-OXF-WHT-L',  name: 'Oxford Shirt · White',        coll: 'AW26 Core',     status: 'review',    reg: 'ESPR',   upd: '1 h ago',  scans: '—' },
  { id: 'TX0453B', sku: 'NT-WC-CHR-M',   name: 'Wool Cardigan · Charcoal',    coll: 'AW26 Heritage', status: 'live',      reg: 'ESPR',   upd: '1 d ago',  scans: '2.8k' },
  { id: 'TX0454B', sku: 'NT-WC-OAT-L',   name: 'Wool Cardigan · Oat',         coll: 'AW26 Heritage', status: 'live',      reg: 'ESPR',   upd: '1 d ago',  scans: '2.1k' },
  { id: 'TX0455B', sku: 'NT-LIN-NTL-M',  name: 'Linen Trouser · Natural',     coll: 'SS27 Drop 1',   status: 'attention', reg: 'ESPR',   upd: 'just now', scans: '—',   flag: 'SVHC declaration expiring' },
  { id: 'TX0456B', sku: 'NT-LIN-OLV-L',  name: 'Linen Trouser · Olive',       coll: 'SS27 Drop 1',   status: 'draft',     reg: 'ESPR',   upd: '3 h ago',  scans: '—' },
  { id: 'TX0457B', sku: 'NT-PUF-BLK-M',  name: 'Down Puffer · Black',         coll: 'AW26 Outdoor',  status: 'live',      reg: 'ESPR',   upd: '4 d ago',  scans: '4.2k' },
  { id: 'TX0458B', sku: 'NT-PUF-OLV-L',  name: 'Down Puffer · Olive',         coll: 'AW26 Outdoor',  status: 'live',      reg: 'ESPR',   upd: '4 d ago',  scans: '3.6k' },
  { id: 'TX0459B', sku: 'NT-RWB-RED-S',  name: 'Raw Wool Beanie · Red',       coll: 'Accessories',   status: 'live',      reg: 'ESPR',   upd: '1 w ago',  scans: '612' },
  { id: 'TX0460B', sku: 'NT-RWB-GRN-S',  name: 'Raw Wool Beanie · Forest',    coll: 'Accessories',   status: 'live',      reg: 'ESPR',   upd: '1 w ago',  scans: '418' },
  { id: 'TX0461B', sku: 'NT-SCK-CHR-S',  name: 'Wool Sock 3-pack · Charcoal', coll: 'Accessories',   status: 'live',      reg: 'ESPR',   upd: '1 w ago',  scans: '1.8k' },
  { id: 'TX0462B', sku: 'NT-DNM-IND-32', name: 'Indigo Denim · Slim 32',      coll: 'SS27 Drop 1',   status: 'review',    reg: 'ESPR',   upd: '2 h ago',  scans: '—' },
  { id: 'BR0102C', sku: 'NT-LMP-DSK-A',  name: 'Desk Lamp · Linen Shade',     coll: 'Home',          status: 'live',      reg: 'EU BR',  upd: '3 d ago',  scans: '304' },
] as const;

type PassportRow = {
  id: string;
  sku: string;
  name: string;
  coll: string;
  status: string;
  reg: string;
  upd: string;
  scans: string;
  flag?: string;
};

/* ── Status cell ─────────────────────────────────────────── */
function StatusCell({ s, flag }: { s: string; flag?: string }) {
  const isAttention = s === 'attention';
  const label = s.charAt(0).toUpperCase() + s.slice(1);
  return (
    <div>
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5,
        color: s === 'draft' ? 'var(--fg-subtle)' : 'var(--ink)',
        fontWeight: isAttention ? 600 : 400,
      }}>
        {isAttention ? (
          <span style={{
            display: 'inline-flex', width: 14, height: 14, alignItems: 'center',
            justifyContent: 'center', border: '1px solid var(--ink)',
            fontFamily: 'var(--mono)', fontSize: 9, fontWeight: 700, lineHeight: 1,
          }}>!</span>
        ) : (
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: s === 'live' ? 'var(--ink)' : 'transparent',
            border: s === 'live' ? 'none' : '1px solid var(--ink-40)',
            display: 'inline-block', flexShrink: 0,
          }} />
        )}
        {label}
      </span>
      {flag && (
        <div style={{ marginTop: 4, fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--fg-muted)', letterSpacing: '0.02em' }}>
          {flag}
        </div>
      )}
    </div>
  );
}

/* ── Sidebar ─────────────────────────────────────────────── */
const NAV_ITEMS: [string, string, string][] = [
  ['catalog',      'Catalog',      '22,418'],
  ['suppliers',    'Suppliers',    '41'],
  ['signatures',   'Signatures',   '—'],
  ['recalls',      'Recalls',      '0'],
  ['integrations', 'Integrations', '5'],
];

const COLLECTIONS = ['AW26 Core', 'AW26 Heritage', 'AW26 Outdoor', 'SS27 Drop 1', 'Accessories', 'Home'];
const SAVED_VIEWS = ['Needs attention · 12', 'Drafts · 38', 'Awaiting supplier · 7', 'Top-scanned · 50'];

function CatalogSidebar({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  return (
    <aside className="pt-sidebar" style={{
      width: 240, borderRight: '1px solid var(--hairline)', background: 'var(--paper-pure)',
      display: 'flex', flexDirection: 'column', flexShrink: 0, overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 9,
        borderBottom: '1px solid var(--hairline)', height: 56, boxSizing: 'border-box',
      }}>
        <BrandMark size={20} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, letterSpacing: '-0.03em' }}>photonictag</span>
        <Mono style={{ marginLeft: 'auto', padding: '1px 6px', border: '1px solid var(--hairline)', fontSize: 9.5, letterSpacing: '0.06em', color: 'var(--fg-subtle)' }}>NT</Mono>
      </div>

      {/* Nav */}
      <nav style={{ padding: '18px 12px', flex: 1, overflowY: 'auto' }}>
        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 12px', display: 'block', marginBottom: 6 }}>
          Workspace
        </Mono>
        {NAV_ITEMS.map(([k, l, n]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`pt-side-btn${tab === k ? ' on' : ''}`}
          >
            <span>{l}</span>
            <Mono className="pt-mono" style={{ fontSize: 10.5, color: 'var(--fg-subtle)' }}>{n}</Mono>
          </button>
        ))}

        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '24px 12px 8px', display: 'block' }}>
          Collections
        </Mono>
        {COLLECTIONS.map(c => (
          <a key={c} href="#" className="pt-link">{c}</a>
        ))}

        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '24px 12px 8px', display: 'block' }}>
          Saved views
        </Mono>
        {SAVED_VIEWS.map(c => (
          <a key={c} href="#" className="pt-link">{c}</a>
        ))}
      </nav>

      {/* User foot */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 28, height: 28, background: 'var(--yellow)', color: 'var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 600, letterSpacing: '-0.01em', border: '1px solid var(--ink)',
        }}>EB</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, letterSpacing: '-0.005em' }}>Elin Bremer</div>
          <Mono style={{ fontSize: 9.5, color: 'var(--fg-subtle)' }}>Northfield Textiles</Mono>
        </div>
      </div>
    </aside>
  );
}

/* ── App bar ─────────────────────────────────────────────── */
function CatalogAppBar() {
  return (
    <div style={{
      height: 56, borderBottom: '1px solid var(--hairline)', background: 'var(--paper-pure)',
      display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12, flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)', letterSpacing: '0.02em' }}>
        <span>Northfield Textiles</span>
        <span style={{ color: 'var(--ink-24)' }}>/</span>
        <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Catalog</span>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px', border: '1px solid var(--hairline)', minWidth: 280 }}>
        <Icon name="search" size={14} stroke="var(--fg-subtle)" />
        <Mono style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>Search SKU, GTIN, supplier…</Mono>
        <Mono style={{ fontSize: 9.5, marginLeft: 'auto', padding: '1px 5px', border: '1px solid var(--hairline)', color: 'var(--fg-subtle)' }}>⌘K</Mono>
      </div>
      <button className="pt-iconbtn" title="Notifications"><Icon name="bell" size={14} /></button>
      <button className="pt-iconbtn" title="Help" style={{ fontFamily: 'var(--mono)', fontSize: 13 }}>?</button>
    </div>
  );
}

/* ── Page header ─────────────────────────────────────────── */
function PageHeader() {
  return (
    <div style={{ padding: '32px 32px 24px', background: 'var(--paper-pure)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.035em', margin: 0, lineHeight: 1 }}>Catalog</h1>
          <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 10, display: 'block' }}>
            22,418 passports · 4 collections · last sync 12s ago
          </Mono>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ padding: '9px 14px', background: 'transparent', border: '1px solid var(--hairline)', fontSize: 12.5, cursor: 'pointer', fontFamily: 'var(--font-sans)', color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            Import CSV
          </button>
          <button style={{ padding: '9px 14px', background: 'transparent', border: '1px solid var(--hairline)', fontSize: 12.5, cursor: 'pointer', fontFamily: 'var(--font-sans)', color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            Export
          </button>
          <Link to="/app/editor" style={{ padding: '9px 16px', background: 'var(--yellow)', color: 'var(--ink)', border: '1px solid var(--ink)', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '-0.005em', display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            + New passport
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Stats strip ─────────────────────────────────────────── */
const STATS = [
  { n: '22,418', l: 'Live passports' },
  { n: '38',     l: 'Drafts' },
  { n: '12',     l: 'Need attention' },
  { n: '4.2 M',  l: 'Scans · 30 d' },
  { n: '99.99 %',l: 'Signatures valid' },
];

function StatsStrip() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)', background: 'var(--paper-pure)' }}>
      {STATS.map((s, i) => (
        <div key={s.l} style={{ padding: '18px 24px', borderRight: i < STATS.length - 1 ? '1px solid var(--hairline)' : 'none' }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.l}</Mono>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.025em', fontVariantNumeric: 'tabular-nums', lineHeight: 1, marginTop: 8 }}>{s.n}</div>
        </div>
      ))}
    </div>
  );
}

/* ── Toolbar ─────────────────────────────────────────────── */
const FILTER_TABS: [string, string, string][] = [
  ['all',   'All',              '22,418'],
  ['live',  'Live',             '22,418'],
  ['draft', 'Drafts',           '38'],
  ['attn',  'Needs attention',  '12'],
  ['rev',   'In review',        '7'],
  ['scans', 'Recently scanned', '—'],
];

function Toolbar({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 24px', background: 'var(--paper-pure)', borderBottom: '1px solid var(--hairline)', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {FILTER_TABS.map(([k, l, n]) => (
          <button key={k} className={`pt-tab${tab === k ? ' on' : ''}`} onClick={() => setTab(k)}>
            {l}
            {n !== '—' && <span className="ct">{n}</span>}
          </button>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <button className="pt-tab"><Icon name="filter" size={12} /> Filter</button>
      <button className="pt-tab">Sort: Updated</button>
      <button className="pt-tab" title="Density">≡</button>
    </div>
  );
}

/* ── Table ───────────────────────────────────────────────── */
function CatalogTable({ rows, sel, setSel }: {
  rows: readonly PassportRow[];
  sel: string | null;
  setSel: (id: string) => void;
}) {
  return (
    <div style={{ flex: 1, overflow: 'auto', background: 'var(--paper-pure)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 1080 }}>
        <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
          <tr>
            <th className="pt-th" style={{ width: 32 }}><input type="checkbox" style={{ accentColor: '#000' }} /></th>
            <th className="pt-th" style={{ width: 140 }}>Passport</th>
            <th className="pt-th" style={{ width: 200 }}>SKU · GTIN</th>
            <th className="pt-th">Product</th>
            <th className="pt-th" style={{ width: 170 }}>Collection</th>
            <th className="pt-th" style={{ width: 80 }}>Reg.</th>
            <th className="pt-th" style={{ width: 110 }}>Updated</th>
            <th className="pt-th" style={{ width: 80, textAlign: 'right' }}>Scans</th>
            <th className="pt-th" style={{ width: 160 }}>Status</th>
            <th className="pt-th" style={{ width: 32 }}></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr
              key={r.id}
              className={`pt-row${sel === r.id ? ' selected' : ''}`}
              onClick={() => setSel(r.id)}
              style={{ cursor: 'pointer' }}
            >
              <td><input type="checkbox" style={{ accentColor: '#000' }} onClick={e => e.stopPropagation()} /></td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 500, color: 'var(--ink)' }}>{r.id}</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{r.sku}</td>
              <td style={{ fontWeight: 500, letterSpacing: '-0.005em', color: 'var(--ink)' }}>{r.name}</td>
              <td style={{ color: 'var(--fg-muted)' }}>{r.coll}</td>
              <td><span className="pt-chip">{r.reg}</span></td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{r.upd}</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: r.scans === '—' ? 'var(--fg-subtle)' : 'var(--ink)', fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>{r.scans}</td>
              <td><StatusCell s={r.status} flag={r.flag} /></td>
              <td style={{ color: 'var(--fg-subtle)' }}>›</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderTop: '1px solid var(--hairline)', background: 'var(--paper-pure)' }}>
        <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.06em' }}>16 of 22,418 · sorted by Updated, descending</Mono>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="pt-tab" disabled style={{ opacity: 0.4 }}>← Prev</button>
          <button className="pt-tab">Next →</button>
        </div>
      </div>
    </div>
  );
}

/* ── Detail panel ────────────────────────────────────────── */
const DETAIL_FIELDS = [
  ['Composition',       '78% merino · 18% rPET · 4% elastane'],
  ['Country of origin', 'IT · last substantial transformation'],
  ['Trust grade',       'A− · P92 vs. category'],
  ['Carbon footprint',  '6.4 kg CO₂e · 65% below avg.'],
  ['eIDAS signature',   'Buypass AS · valid until 2027-09'],
  ['Hash (sha256)',      '3f7a…b91c'],
  ['Issued',            '2026-04-19 14:22 CET'],
] as const;

function DetailPanel({ id, close }: { id: string; close: () => void }) {
  const r = SAMPLE.find(x => x.id === id);
  if (!r) return null;

  return (
    <div className="pt-detail" style={{
      width: 420, borderLeft: '1px solid var(--hairline)', background: 'var(--paper-pure)',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
    }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56, boxSizing: 'border-box' }}>
        <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Passport · {r.id}</Mono>
        <button onClick={close} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--fg-subtle)', lineHeight: 1, padding: 0, width: 24, height: 24 }}>×</button>
      </div>

      <div style={{ padding: 24, flex: 1, overflow: 'auto' }}>
        {/* Product image placeholder */}
        <div style={{ aspectRatio: '4/3', background: 'var(--paper)', border: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', position: 'absolute', top: 10, left: 12, letterSpacing: '0.06em' }}>PRODUCT IMAGE</Mono>
          <div style={{ width: 120, height: 120, border: '1px solid var(--ink-40)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '25%', background: 'var(--ink)', opacity: 0.06 }} />
          </div>
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.025em', margin: '20px 0 4px', lineHeight: 1.1 }}>{r.name}</h2>
        <Mono style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.sku} · GTIN 4006381333931</Mono>

        <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
          <span className="pt-chip">{r.reg}</span>
          <span className="pt-chip">{r.coll}</span>
          <span className="pt-chip"><StatusCell s={r.status} /></span>
        </div>

        <div style={{ marginTop: 24, borderTop: '1px solid var(--hairline)' }}>
          {DETAIL_FIELDS.map(([k, v]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--hairline-soft)' }}>
              <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{k}</Mono>
              <span style={{ fontSize: 13, letterSpacing: '-0.005em', color: 'var(--ink)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--hairline)', display: 'flex', gap: 8 }}>
        <Link to="/app/editor" style={{ flex: 1, padding: 10, background: 'var(--ink)', color: 'var(--paper)', textAlign: 'center', textDecoration: 'none', fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-sans)', letterSpacing: '-0.005em' }}>
          Open editor →
        </Link>
        <Link to={`/passport/${id}`} style={{ flex: 1, padding: 10, background: 'transparent', border: '1px solid var(--ink)', color: 'var(--ink)', textAlign: 'center', textDecoration: 'none', fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-sans)', letterSpacing: '-0.005em' }}>
          Public view
        </Link>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function CatalogPage() {
  const [sideTab, setSideTab] = useState('catalog');
  const [filterTab, setFilterTab] = useState('all');
  const [sel, setSel] = useState<string | null>('TX0448B');

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--paper-pure)', overflow: 'hidden' }}>
      {/* Catalog-internal sidebar (replaces AppShell sidebar for this page) */}
      <CatalogSidebar tab={sideTab} setTab={setSideTab} />

      {/* Main panel */}
      <div className="pt-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--paper-pure)', overflow: 'hidden' }}>
        <CatalogAppBar />
        <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
          <PageHeader />
          <StatsStrip />
          <Toolbar tab={filterTab} setTab={setFilterTab} />
          <CatalogTable rows={SAMPLE} sel={sel} setSel={setSel} />
        </div>
      </div>

      {/* Detail panel */}
      {sel && <DetailPanel id={sel} close={() => setSel(null)} />}

      <style>{`
        @media (max-width: 1280px) { .pt-detail { display: none !important; } }
        @media (max-width: 1100px) {
          .pt-sidebar { width: 64px !important; }
          .pt-sidebar nav, .pt-sidebar .pt-side-extras, .pt-sidebar .pt-side-foot-text { display: none !important; }
        }
      `}</style>
    </div>
  );
}
