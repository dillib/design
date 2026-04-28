import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import Icon from './Icon';
import Mono from './Mono';

const NAV = [
  { k: 'dashboard',    label: 'Dashboard',    icon: 'home',      href: '/app/dashboard' },
  { k: 'catalog',      label: 'Catalog',      icon: 'pkg',       href: '/app/catalog', count: '22.4k' },
  { k: 'suppliers',    label: 'Suppliers',    icon: 'truck',     href: '/app/suppliers', count: '41' },
  { k: 'sigs',         label: 'Signatures',   icon: 'signature', href: '/app/signatures' },
  { k: 'recalls',      label: 'Recalls',      icon: 'alert',     href: '/app/recalls', count: '2', flag: 'warn' },
  { k: 'inbox',        label: 'AI inbox',     icon: 'inbox',     href: '/app/dashboard#inbox', count: '7', flag: 'sage' },
  { k: 'integ',        label: 'Integrations', icon: 'link',      href: '/app/integrations' },
  { k: 'settings',     label: 'Settings',     icon: 'settings',  href: '/app/settings' },
];

const PALETTE_ITEMS = [
  { k: 'TX0448B', t: 'Merino Crew · Ink',      sub: 'NT-MC-INK-M · live · 1.4k scans', kind: 'passport', href: '/app/editor' },
  { k: 'TX0451B', t: 'Oxford Shirt · White',   sub: 'NT-OXF-WHT-M · draft · needs review', kind: 'passport', href: '/app/editor' },
  { k: 'TX0455B', t: 'Linen Trouser · Natural', sub: 'NT-LIN-NTL-M · 1 attention', kind: 'passport', href: '/app/editor' },
  { k: 'sup-1',   t: 'Bremer Wolle GmbH',      sub: 'Tier-2 · spinning · 11 SKUs', kind: 'supplier', href: '/app/suppliers' },
  { k: 'reg-1',   t: 'ESPR · 2024/1781',       sub: 'Ecodesign for Sustainable Products', kind: 'reg', href: '/regulations' },
  { k: 'reg-2',   t: 'EU Battery Regulation · 2023/1542', sub: 'Mandatory 2027-02-18', kind: 'reg', href: '/regulations' },
  { k: 'act-1',   t: 'New passport',           sub: '⌘N', kind: 'action', href: '/app/editor' },
];

const AI_SUGGESTIONS = [
  'Why is the Linen Trouser passport flagged?',
  "Summarize this week's scan trends.",
  "Which suppliers haven't responded in 7+ days?",
  'Draft a recall notice for batch B-2026-04-EX.',
  'Do my woolen socks need a passport from 2027?',
  'Compare carbon footprint across the AW26 collection.',
];

function CommandPalette({ open, mode, setMode, onClose }: {
  open: boolean;
  mode: 'search' | 'ask';
  setMode: (m: 'search' | 'ask') => void;
  onClose: () => void;
}) {
  const [q, setQ] = useState('');
  const [aiState, setAi] = useState<'idle' | 'thinking' | 'answer'>('idle');
  const [activeIdx, setIdx] = useState(0);

  useEffect(() => { if (open) { setQ(''); setIdx(0); setAi('idle'); } }, [open, mode]);

  const filt = q
    ? PALETTE_ITEMS.filter(i => (i.t + ' ' + i.sub + ' ' + i.k).toLowerCase().includes(q.toLowerCase()))
    : PALETTE_ITEMS;

  if (!open) return null;
  const askIt = () => { setAi('thinking'); setTimeout(() => setAi('answer'), 1100); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(14,15,8,0.42)', backdropFilter: 'blur(2px)', animation: 'fadeIn 160ms ease', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '10vh 16px 16px' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 'min(640px,100%)', background: 'var(--bg-elev)', borderRadius: 14, boxShadow: 'var(--shadow-3)', border: '1px solid var(--line)', overflow: 'hidden', animation: 'fadeUp 180ms cubic-bezier(.2,.7,.2,1)' }}>
        <div className="row" style={{ padding: '4px 6px', borderBottom: '1px solid var(--line)' }}>
          <div className="row" style={{ gap: 0, padding: 4 }}>
            {[['search', 'Search'], ['spark', 'Ask AI']].map(([ic, l], i) => {
              const m = i === 0 ? 'search' : 'ask';
              return (
                <button key={m} onClick={() => setMode(m as 'search' | 'ask')} className="row" style={{ gap: 6, padding: '6px 10px', borderRadius: 6, border: 'none', background: mode === m ? 'var(--bg-sunk)' : 'transparent', color: mode === m ? 'var(--ink)' : 'var(--ink-3)', fontSize: 12.5, fontWeight: mode === m ? 500 : 400, cursor: 'pointer' }}>
                  <Icon name={ic} size={13} stroke={mode === 'ask' && m === 'ask' ? 'var(--sage)' : 'currentColor'} />{l}
                </button>
              );
            })}
          </div>
          <span className="spacer" />
          <button onClick={onClose} className="kbd" style={{ cursor: 'pointer' }}>esc</button>
        </div>
        <div className="row" style={{ padding: '14px 18px', gap: 10, borderBottom: '1px solid var(--line-2)' }}>
          <Icon name={mode === 'ask' ? 'spark' : 'search'} size={16} stroke={mode === 'ask' ? 'var(--sage)' : 'var(--ink-4)'} />
          <input
            autoFocus
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (mode === 'ask' && e.key === 'Enter') askIt(); }}
            placeholder={mode === 'ask' ? 'Ask anything about your passports, suppliers, regulations…' : 'Search passports, suppliers, regulations, actions…'}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 15, letterSpacing: '-0.005em', fontFamily: 'var(--sans)' }}
          />
          {mode === 'ask' && <button className="btn btn-sage btn-sm" onClick={askIt}><Icon name="arrowR" size={12} /></button>}
        </div>

        {mode === 'search' && (
          <div style={{ maxHeight: 380, overflow: 'auto' }}>
            {filt.length === 0 && <div className="muted" style={{ padding: 24, textAlign: 'center', fontSize: 13 }}>No results for &quot;{q}&quot;</div>}
            {filt.map((item, idx) => (
              <Link key={item.k} to={item.href} className="row" onClick={onClose} style={{ padding: '10px 18px', gap: 12, borderBottom: '1px solid var(--line-2)', background: idx === activeIdx ? 'var(--bg-sunk)' : 'transparent' }} onMouseEnter={() => setIdx(idx)}>
                <span className={`chip chip-${item.kind === 'passport' ? 'sage' : item.kind === 'reg' ? 'amber' : item.kind === 'action' ? 'ink' : ''}`} style={{ minWidth: 64, justifyContent: 'center' }}>{item.kind}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.005em' }}>{item.t}</div>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 10.5 }}>{item.sub}</Mono>
                </div>
                <Icon name="arrowR" size={13} stroke="var(--ink-4)" />
              </Link>
            ))}
          </div>
        )}

        {mode === 'ask' && aiState === 'idle' && (
          <div style={{ padding: '14px 18px 18px' }}>
            <Mono style={{ color: 'var(--ink-4)', display: 'block', marginBottom: 10, fontSize: 10 }}>SUGGESTIONS</Mono>
            {AI_SUGGESTIONS.map(s => (
              <button key={s} onClick={() => { setQ(s); askIt(); }} className="row" style={{ width: '100%', textAlign: 'left', padding: '9px 10px', borderRadius: 6, border: 'none', background: 'transparent', gap: 10, fontSize: 13, color: 'var(--ink-2)', cursor: 'pointer' }}>
                <Icon name="spark" size={12} stroke="var(--sage)" /> {s}
              </button>
            ))}
          </div>
        )}

        {mode === 'ask' && aiState === 'thinking' && (
          <div className="row" style={{ padding: 24, gap: 10, color: 'var(--ink-3)', fontSize: 13 }}>
            <span style={{ width: 16, height: 16, border: '2px solid var(--sage-soft)', borderTopColor: 'var(--sage)', borderRadius: 99, animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
            <span>Reading 3 passports, 2 supplier records, ESPR Annex II…</span>
          </div>
        )}

        {mode === 'ask' && aiState === 'answer' && (
          <div style={{ padding: '14px 18px 18px', maxHeight: 420, overflow: 'auto' }}>
            <Mono style={{ color: 'var(--sage)', display: 'block', marginBottom: 10, fontSize: 10 }}>ANSWER · grounded in 5 sources</Mono>
            <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>
              {q.toLowerCase().includes('flag') || q.toLowerCase().includes('linen') ? (
                <>The <strong>Linen Trouser · Natural (TX0455B)</strong> passport is flagged because the <strong>SVHC declaration</strong> from supplier <em>Tenuta Tessile S.r.l.</em> expires in <strong>4 days</strong> and they haven&apos;t acknowledged the renewal request sent on 2026-04-22.<br /><br />Two follow-ups already sent. Recommended action: escalate to their compliance lead Andrea Conti.</>
              ) : q.toLowerCase().includes('sock') || q.toLowerCase().includes('wool') ? (
                <><strong>Yes, from 2027-07-01.</strong> Woolen socks fall under CN code 6115, covered by the textile workplan in ESPR Annex II §3(b). Required fields: composition, country of last substantial transformation, repair info, recyclability.</>
              ) : (
                <>I can answer that, but I need a more specific question. Try one of the suggestions or include a passport ID, supplier name, or regulation code.</>
              )}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
              {['TX0455B', 'sup · Tenuta Tessile', 'ESPR §3(b)'].map(s => <span key={s} className="chip">{s}</span>)}
            </div>
            <div className="row" style={{ gap: 6, marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line-2)' }}>
              <button className="btn btn-sm">Open record →</button>
              <button className="btn btn-sm">Draft email</button>
              <span className="spacer" />
              <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>Haiku · 412 ms</Mono>
            </div>
          </div>
        )}

        <div className="row" style={{ padding: '8px 14px', borderTop: '1px solid var(--line-2)', background: 'var(--bg-sunk)', fontSize: 11, color: 'var(--ink-4)', gap: 14 }}>
          <span className="row" style={{ gap: 5 }}><span className="kbd">↑↓</span>navigate</span>
          <span className="row" style={{ gap: 5 }}><span className="kbd">↵</span>open</span>
          <span className="row" style={{ gap: 5 }}><span className="kbd">⌘K</span>palette</span>
          <span className="spacer" />
          <span>Tab to switch · {mode === 'ask' ? 'AI · Haiku' : 'Local fuzzy'}</span>
        </div>
      </div>
    </div>
  );
}

function AppSidebar({ active, collapsed, onToggle, onCmdK }: {
  active: string;
  collapsed: boolean;
  onToggle: () => void;
  onCmdK: () => void;
}) {
  const W = collapsed ? 60 : 224;
  return (
    <aside style={{ width: W, flexShrink: 0, borderRight: '1px solid var(--line)', background: 'var(--bg-elev)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0, transition: 'width 200ms cubic-bezier(.2,.7,.2,1)', zIndex: 10 }}>
      <div style={{ padding: collapsed ? '14px 0' : '14px 16px', display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 9, borderBottom: '1px solid var(--line)', height: 52 }}>
        <Link to="/app/dashboard"><BrandMark size={22} /></Link>
        {!collapsed && <span style={{ fontFamily: 'var(--display)', fontSize: 14.5, fontWeight: 580, letterSpacing: '-0.025em' }}>photonictag</span>}
        {!collapsed && <span className="spacer" />}
        {!collapsed && (
          <button onClick={onToggle} title="Collapse" style={{ background: 'transparent', border: 'none', color: 'var(--ink-4)', padding: 4, borderRadius: 4, cursor: 'pointer' }}>
            <Icon name="chevronR" size={14} />
          </button>
        )}
      </div>
      {!collapsed && (
        <div style={{ padding: '10px 12px' }}>
          <button onClick={onCmdK} className="row" style={{ width: '100%', justifyContent: 'space-between', padding: '7px 10px', background: 'var(--bg-sunk)', border: '1px solid var(--line)', borderRadius: 6, color: 'var(--ink-3)', fontSize: 12.5, cursor: 'pointer' }}>
            <span className="row" style={{ gap: 7 }}><Icon name="search" size={13} />Search · ask</span>
            <span className="kbd">⌘K</span>
          </button>
        </div>
      )}
      {collapsed && (
        <button onClick={onCmdK} title="⌘K" style={{ margin: '10px auto 0', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-sunk)', border: '1px solid var(--line)', borderRadius: 6, color: 'var(--ink-3)', cursor: 'pointer' }}>
          <Icon name="search" size={14} />
        </button>
      )}
      <nav style={{ flex: 1, overflow: 'auto', padding: '4px 8px' }}>
        {NAV.map(n => (
          <Link key={n.k} to={n.href} title={collapsed ? n.label : ''} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '8px 0' : '7px 10px', justifyContent: collapsed ? 'center' : 'flex-start', borderRadius: 6, color: active === n.k ? 'var(--ink)' : 'var(--ink-3)', background: active === n.k ? 'var(--bg-sunk)' : 'transparent', fontSize: 13, fontWeight: active === n.k ? 500 : 400, marginBottom: 1, position: 'relative', textDecoration: 'none' }}>
            <Icon name={n.icon} size={15.5} />
            {!collapsed && <span style={{ flex: 1 }}>{n.label}</span>}
            {!collapsed && n.count && <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: n.flag === 'warn' ? 'var(--err)' : n.flag === 'sage' ? 'var(--amber)' : 'var(--ink-4)' }}>{n.count}</span>}
            {collapsed && n.count && <span style={{ position: 'absolute', top: 4, right: 6, width: 6, height: 6, borderRadius: 99, background: n.flag === 'warn' ? 'var(--err)' : 'var(--amber)' }} />}
          </Link>
        ))}
      </nav>
      <div style={{ borderTop: '1px solid var(--line)', padding: collapsed ? '10px' : '10px 12px' }}>
        {!collapsed ? (
          <div className="row" style={{ gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 99, background: 'var(--yellow)', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, border: '1px solid var(--ink)' }}>EB</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Elin Bremer</div>
              <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>Northfield · Owner</Mono>
            </div>
            <Icon name="more" size={14} stroke="var(--ink-4)" />
          </div>
        ) : (
          <div style={{ width: 28, height: 28, borderRadius: 99, background: 'var(--yellow)', color: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, margin: '0 auto', border: '1px solid var(--ink)' }}>EB</div>
        )}
      </div>
    </aside>
  );
}

interface AppShellProps {
  active: string;
  eyebrow?: string;
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export default function AppShell({ active, eyebrow, title, actions, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [pal, setPal] = useState(false);
  const [mode, setMode] = useState<'search' | 'ask'>('search');
  const [mNav, setMNav] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setMode('search'); setPal(true); }
      if ((e.metaKey || e.ctrlKey) && e.key === '/') { e.preventDefault(); setMode('ask'); setPal(true); }
      if (e.key === 'Escape') setPal(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-app)' }}>
      {!mobile && (
        <AppSidebar
          active={active}
          collapsed={collapsed}
          onToggle={() => setCollapsed(c => !c)}
          onCmdK={() => { setMode('search'); setPal(true); }}
        />
      )}
      {mobile && mNav && (
        <div onClick={() => setMNav(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(14,15,8,0.4)', zIndex: 60 }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 260, background: 'var(--bg-elev)', height: '100%' }}>
            <AppSidebar active={active} collapsed={false} onToggle={() => {}} onCmdK={() => { setMode('search'); setPal(true); setMNav(false); }} />
          </div>
        </div>
      )}
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <header style={{ height: 52, borderBottom: '1px solid var(--line)', background: 'rgba(250,250,247,0.85)', backdropFilter: 'saturate(140%) blur(10px)', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 12, position: 'sticky', top: 0, zIndex: 10 }}>
          {mobile && (
            <button onClick={() => setMNav(true)} className="btn btn-ghost btn-sm" style={{ padding: 6 }}>
              <Icon name="menu" size={16} />
            </button>
          )}
          <div style={{ minWidth: 0 }}>
            {eyebrow && <Mono style={{ color: 'var(--ink-4)', display: 'block', lineHeight: 1, fontSize: 10 }}>{eyebrow}</Mono>}
            <div style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em', marginTop: eyebrow ? 2 : 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
          </div>
          <span className="spacer" />
          <div className="row" style={{ gap: 6 }}>
            <button className="btn btn-sm" onClick={() => { setMode('ask'); setPal(true); }} style={{ height: 30 }}>
              <Icon name="spark" size={12} stroke="var(--amber)" />Ask AI<span className="kbd" style={{ marginLeft: 4 }}>⌘/</span>
            </button>
            <button className="btn btn-sm" style={{ height: 30, padding: '4px 8px' }}><Icon name="bell" size={14} /></button>
            {actions}
          </div>
        </header>
        {children}
      </main>
      <CommandPalette open={pal} mode={mode} setMode={setMode} onClose={() => setPal(false)} />
      {mobile && (
        <button onClick={() => { setMode('ask'); setPal(true); }} style={{ position: 'fixed', right: 16, bottom: 16, width: 52, height: 52, borderRadius: 99, background: 'var(--ink)', color: '#fff', border: 'none', boxShadow: 'var(--shadow-3)', zIndex: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon name="spark" size={20} stroke="var(--amber)" />
        </button>
      )}
    </div>
  );
}
