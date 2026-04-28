import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

/* ── Section definitions ────────────────────────────────── */
const SECTIONS = [
  { id: 'identity',    n: '01', t: 'Identity',         done: true,  fields: 6,  total: 6,  ai: false, attn: 0 },
  { id: 'composition', n: '02', t: 'Composition',      done: true,  fields: 8,  total: 8,  ai: true,  attn: 0 },
  { id: 'origin',      n: '03', t: 'Origin & journey', done: true,  fields: 12, total: 12, ai: true,  attn: 0 },
  { id: 'footprint',   n: '04', t: 'Carbon footprint', done: false, fields: 5,  total: 7,  ai: true,  attn: 1 },
  { id: 'care',        n: '05', t: 'Care & repair',    done: true,  fields: 6,  total: 6,  ai: true,  attn: 0 },
  { id: 'eol',         n: '06', t: 'End-of-life',      done: false, fields: 3,  total: 5,  ai: false, attn: 1 },
  { id: 'compliance',  n: '07', t: 'Compliance',       done: true,  fields: 9,  total: 9,  ai: false, attn: 0 },
  { id: 'sign',        n: '08', t: 'Sign & publish',   done: false, fields: 0,  total: 1,  ai: false, attn: 0 },
];

/* ── Top bar ─────────────────────────────────────────────── */
function TopBar() {
  return (
    <div style={{
      height: 48, background: 'var(--ink)', color: 'var(--paper)',
      display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14, flexShrink: 0,
      borderBottom: '1px solid rgba(250,250,247,0.12)',
    }}>
      <Link to="/app/catalog" style={{ color: 'rgba(250,250,247,0.72)', textDecoration: 'none', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <Icon name="arrowL" size={13} stroke="rgba(250,250,247,0.72)" /> Catalog
      </Link>
      <div style={{ width: 1, height: 18, background: 'rgba(250,250,247,0.12)' }} />
      <Mono style={{ fontSize: 10.5, color: 'rgba(250,250,247,0.56)', letterSpacing: '0.06em' }}>TX0448B · NT-MC-INK-M</Mono>
      <span style={{ fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.005em' }}>Merino Crew · Ink</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 7px', background: 'rgba(250,250,247,0.12)', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.04em' }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--yellow)' }} />
        DRAFT
      </span>
      <div style={{ flex: 1 }} />
      <Mono style={{ fontSize: 10.5, color: 'rgba(250,250,247,0.56)' }}>auto-saved · 14:22:41</Mono>
      <button style={{ padding: '6px 11px', background: 'transparent', color: 'var(--paper)', border: '1px solid rgba(250,250,247,0.24)', fontSize: 12, cursor: 'pointer', fontFamily: 'var(--mono)' }}>
        Preview
      </button>
      <button style={{ padding: '6px 12px', background: 'var(--yellow)', color: 'var(--ink)', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
        Sign &amp; publish →
      </button>
    </div>
  );
}

/* ── Progress bar ────────────────────────────────────────── */
function ProgressBar({ pct }: { pct: number }) {
  return (
    <div style={{ height: 3, background: 'var(--paper-cream)', position: 'relative' }}>
      <div style={{ height: '100%', width: `${pct}%`, background: 'var(--yellow)', transition: 'width 400ms ease' }} />
    </div>
  );
}

/* ── Left rail ───────────────────────────────────────────── */
const VALIDATIONS = [
  { k: 'ESPR · annex II',   v: '9/9' },
  { k: 'eIDAS readiness',   v: 'ready' },
  { k: 'SVHC declaration',  v: 'attention' },
  { k: 'Translation · DE',  v: 'complete' },
];

function LeftRail({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  return (
    <aside style={{
      width: 280, borderRight: '1px solid var(--hairline)', background: 'var(--paper)',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
    }}>
      {/* Progress summary */}
      <div style={{ padding: '20px 20px 18px', borderBottom: '1px solid var(--hairline)' }}>
        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Passport progress
        </Mono>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            49 / 54
          </div>
          <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)' }}>fields</Mono>
        </div>
        <div style={{ height: 4, background: 'var(--paper-cream)', marginTop: 14, position: 'relative', border: '1px solid var(--hairline)' }}>
          <div style={{ height: '100%', width: '90.7%', background: 'var(--yellow)' }} />
        </div>
        <Mono style={{ fontSize: 10, color: 'var(--fg-muted)', display: 'block', marginTop: 8 }}>
          2 sections need attention before signing
        </Mono>
      </div>

      {/* Section nav */}
      <nav style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
        {SECTIONS.map(s => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            style={{
              width: '100%', display: 'grid', gridTemplateColumns: '24px 1fr auto',
              gap: 10, padding: '10px 16px',
              background: active === s.id ? '#FFFDE6' : 'transparent',
              border: 'none',
              borderLeft: `2px solid ${active === s.id ? 'var(--ink)' : 'transparent'}`,
              textAlign: 'left', cursor: 'pointer', alignItems: 'center',
            }}
          >
            <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)' }}>{s.n}</Mono>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: active === s.id ? 500 : 400, letterSpacing: '-0.005em' }}>{s.t}</div>
              <Mono style={{ fontSize: 10, color: 'var(--fg-muted)', display: 'block', marginTop: 2 }}>
                {s.fields}/{s.total}{s.ai ? ' · AI assist' : ''}
              </Mono>
            </div>
            {s.attn > 0 ? (
              <span style={{ width: 14, height: 14, background: '#d4170d', color: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontFamily: 'var(--mono)' }}>{s.attn}</span>
            ) : s.done ? (
              <Icon name="check" size={14} stroke="#1a8a3f" strokeWidth={2.5} />
            ) : (
              <span style={{ width: 10, height: 10, border: '1px solid var(--hairline)', borderRadius: '50%' }} />
            )}
          </button>
        ))}
      </nav>

      {/* Validations */}
      <div style={{ padding: '14px 16px', borderTop: '1px solid var(--hairline)', background: 'var(--paper-cream)' }}>
        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Validations</Mono>
        <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {VALIDATIONS.map(({ k, v }) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: 'var(--fg-muted)' }}>{k}</span>
              <Mono style={{
                fontSize: 10.5,
                color: v === 'attention' ? '#d4170d' : (v.includes('/') || v === 'ready' || v === 'complete') ? '#1a8a3f' : 'var(--fg-muted)',
              }}>{v}</Mono>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ── Field component ─────────────────────────────────────── */
interface AISuggestion {
  conf: number;
  value: string;
  source: string;
}
interface BadgeInfo {
  k: 'req' | 'ok' | 'warn';
  t: string;
}

function Field({ label, mono, hint, value, ai, badge, children }: {
  label: string;
  mono: string;
  hint?: string;
  value?: string;
  ai?: AISuggestion;
  badge?: BadgeInfo;
  children?: React.ReactNode;
}) {
  const [accepted, setAccepted] = useState(false);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 200px', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--hairline-soft)', alignItems: 'flex-start' }}>
      {/* Label */}
      <div>
        <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{mono}</Mono>
        <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: '-0.005em', marginTop: 4 }}>{label}</div>
        {hint && <Mono style={{ fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginTop: 5, lineHeight: 1.4 }}>{hint}</Mono>}
      </div>

      {/* Input */}
      <div>
        {children || (
          <input
            defaultValue={value}
            style={{ width: '100%', padding: '9px 12px', border: '1px solid var(--hairline)', background: 'var(--paper-pure)', fontSize: 13.5, letterSpacing: '-0.005em', fontFamily: 'inherit', outline: 'none' }}
          />
        )}
      </div>

      {/* AI assist / badge */}
      <div>
        {ai && !accepted && (
          <div style={{ padding: '8px 10px', background: '#FFFDE6', border: '1px solid var(--ink)', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Mono style={{ fontSize: 9.5, color: 'var(--ink)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span>✦</span> AI suggestion · {ai.conf}% confidence
            </Mono>
            <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: '-0.005em' }}>{ai.value}</span>
            <Mono style={{ fontSize: 9.5, color: 'var(--ink-72)' }}>from {ai.source}</Mono>
            <div style={{ display: 'flex', gap: 5, marginTop: 3 }}>
              <button
                onClick={() => setAccepted(true)}
                style={{ padding: '2px 7px', background: 'var(--ink)', color: 'var(--paper)', border: 'none', fontFamily: 'var(--mono)', fontSize: 10, cursor: 'pointer', letterSpacing: '0.04em' }}
              >
                ACCEPT
              </button>
              <button style={{ padding: '2px 7px', background: 'transparent', border: '1px solid var(--ink)', fontFamily: 'var(--mono)', fontSize: 10, cursor: 'pointer', letterSpacing: '0.04em' }}>
                EDIT
              </button>
            </div>
          </div>
        )}
        {ai && accepted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 0' }}>
            <Icon name="check" size={13} stroke="#1a8a3f" strokeWidth={2.5} />
            <Mono style={{ fontSize: 10, color: '#1a8a3f' }}>Accepted</Mono>
          </div>
        )}
        {badge && (
          <Mono style={{ fontSize: 10, color: badge.k === 'req' ? '#d4170d' : 'var(--fg-muted)', display: 'block' }}>{badge.t}</Mono>
        )}
      </div>
    </div>
  );
}

/* ── Section hero ────────────────────────────────────────── */
function SectionHero({ n, t, sub, p }: { n: string; t: string; sub?: string; p: string }) {
  return (
    <div style={{ padding: '40px 48px 28px', borderBottom: '1px solid var(--hairline)', background: 'var(--paper)' }}>
      <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Section {n}</Mono>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 600, letterSpacing: '-0.035em', margin: 0, lineHeight: 1 }}>{t}</h2>
        <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{p}</Mono>
      </div>
      {sub && <p style={{ fontSize: 14.5, color: 'var(--fg-muted)', margin: '14px 0 0', maxWidth: '52ch', lineHeight: 1.5, letterSpacing: '-0.005em' }}>{sub}</p>}
    </div>
  );
}

/* ── Section content (Carbon footprint is active example) ── */
function FootprintSection() {
  return (
    <>
      <SectionHero
        n="04" t="Carbon footprint"
        sub="Required by ESPR art. 7 · disclose cradle-to-gate emissions in kg CO₂e and the methodology used to calculate them."
        p="5/7 fields · 2 attention"
      />
      <div style={{ padding: '8px 48px 48px' }}>
        <Field mono="04 · A" label="Total emissions" hint="Cradle-to-gate, kg CO₂e per item." ai={{ conf: 96, value: '6.4 kg CO₂e', source: 'PEF calc · v1.4 · 8 sources' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input defaultValue="6.4" style={{ width: 120, padding: '9px 12px', border: '1px solid var(--hairline)', background: 'var(--paper-pure)', fontSize: 13.5, fontFamily: 'inherit', outline: 'none' }} />
            <Mono style={{ fontSize: 12, color: 'var(--fg-muted)' }}>kg CO₂e</Mono>
            <span style={{ flex: 1 }} />
            <Mono style={{ fontSize: 11, color: '#1a8a3f' }}>↓ 65% vs. category avg.</Mono>
          </div>
        </Field>
        <Field mono="04 · B" label="Methodology" value="PEFCR Apparel & Footwear v1.3" badge={{ k: 'ok', t: 'EU JRC accepted' }} />
        <Field mono="04 · C" label="Spinning" hint="Phase 1 of 5" value="0.8 kg CO₂e" ai={{ conf: 88, value: '0.8 kg CO₂e', source: 'Bremer Wolle GmbH · supplier-provided' }} />
        <Field mono="04 · D" label="Knitting" hint="Phase 2 of 5" value="1.2 kg CO₂e" ai={{ conf: 92, value: '1.2 kg CO₂e', source: 'Filatura Naviglio · audit · Q4/2025' }} />
        <Field mono="04 · E" label="Dyeing" hint="Phase 3 of 5">
          <input
            style={{ width: '100%', padding: '9px 12px', border: '1px solid #d4170d', background: 'rgba(212,23,13,0.06)', fontSize: 13.5, fontFamily: 'inherit', outline: 'none' }}
            placeholder="Awaiting dyehouse data"
          />
          <Mono style={{ fontSize: 10.5, color: '#d4170d', marginTop: 6, display: 'block' }}>
            ● Required · supplier Tenuta Tessile not yet responded · 4 d
          </Mono>
        </Field>
        <Field mono="04 · F" label="Finishing" value="0.6 kg CO₂e" />
        <Field mono="04 · G" label="Distribution to EU DC" hint="Phase 5 of 5">
          <input
            style={{ width: '100%', padding: '9px 12px', border: '1px solid #d4170d', background: 'rgba(212,23,13,0.06)', fontSize: 13.5, fontFamily: 'inherit', outline: 'none' }}
            placeholder="Required field"
          />
          <Mono style={{ fontSize: 10.5, color: '#d4170d', marginTop: 6, display: 'block' }}>
            ● Required · pull from Maersk Supply API
          </Mono>
        </Field>
      </div>
    </>
  );
}

/* ── Section content for other sections ─────────────────── */
function IdentitySection() {
  return (
    <>
      <SectionHero n="01" t="Identity" sub="Core product identifiers — GTIN, SKU, brand name, and model." p="6/6 fields" />
      <div style={{ padding: '8px 48px 48px' }}>
        <Field mono="01 · A" label="Passport ID" value="TX0448B" />
        <Field mono="01 · B" label="SKU" value="NT-MC-INK-M" />
        <Field mono="01 · C" label="Product name" value="Merino Crew · Ink" />
        <Field mono="01 · D" label="Brand" value="Northfield Textiles" />
        <Field mono="01 · E" label="GTIN / EAN" value="4006381333931" />
        <Field mono="01 · F" label="Model year" value="AW2026" />
      </div>
    </>
  );
}

function CompositionSection() {
  return (
    <>
      <SectionHero n="02" t="Composition" sub="Material breakdown by weight percentage, per ESPR Annex II §2.1." p="8/8 fields · AI assist" />
      <div style={{ padding: '8px 48px 48px' }}>
        <Field mono="02 · A" label="Primary fibre" value="Merino wool" ai={{ conf: 98, value: '78% Merino wool (EU origin)', source: 'Bremer Wolle GmbH · certificate' }} />
        <Field mono="02 · B" label="Primary fibre %" value="78" />
        <Field mono="02 · C" label="Secondary fibre" value="Recycled PET" ai={{ conf: 94, value: 'rPET (GRS certified)', source: 'Filatura Naviglio · audit' }} />
        <Field mono="02 · D" label="Secondary fibre %" value="18" />
        <Field mono="02 · E" label="Other fibres" value="Elastane" />
        <Field mono="02 · F" label="Other fibres %" value="4" />
        <Field mono="02 · G" label="Country of origin" value="Italy" />
        <Field mono="02 · H" label="Last transformation" value="IT · Filatura Naviglio" />
      </div>
    </>
  );
}

function GenericSection({ n, t, sub }: { n: string; t: string; sub: string }) {
  return (
    <>
      <SectionHero n={n} t={t} sub={sub} p="Complete" />
      <div style={{ padding: '8px 48px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '24px 0', color: 'var(--fg-subtle)', fontSize: 13 }}>
          <Icon name="check" size={16} stroke="#1a8a3f" strokeWidth={2.5} />
          All fields completed
        </div>
      </div>
    </>
  );
}

function SignSection() {
  return (
    <>
      <SectionHero n="08" t="Sign & publish" sub="Review all sections, then sign with your eIDAS-qualified certificate to publish." p="Ready to sign" />
      <div style={{ padding: '32px 48px 48px' }}>
        <div style={{ marginBottom: 24, padding: 20, border: '1px solid var(--hairline)', background: 'var(--paper-cream)' }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>Pre-publish checks</Mono>
          {[
            { k: '9/9',    l: 'ESPR Annex II fields',     ok: true  },
            { k: '2 left', l: 'Required fields',          ok: false },
            { k: 'ready',  l: 'Buypass eIDAS slot',       ok: true  },
            { k: '24/24',  l: 'Translations (auto)',      ok: true  },
          ].map(c => (
            <div key={c.l} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, fontSize: 13 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.ok ? '#1a8a3f' : '#d4170d', flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--fg-muted)' }}>{c.l}</span>
              <Mono style={{ fontSize: 11, color: c.ok ? '#1a8a3f' : '#d4170d' }}>{c.k}</Mono>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ padding: '10px 20px', background: 'rgba(212,23,13,0.06)', border: '1px solid #d4170d', color: '#d4170d', fontSize: 13, cursor: 'not-allowed', fontFamily: 'inherit' }}>
            2 required fields missing
          </button>
          <button style={{ padding: '10px 20px', background: 'var(--ink)', color: 'var(--paper)', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', opacity: 0.4 }}>
            Sign &amp; publish →
          </button>
        </div>
      </div>
    </>
  );
}

/* ── Right rail ──────────────────────────────────────────── */
const RIGHT_TABS = ['Live preview', 'Activity', 'Issues · 2'];

const PRE_PUBLISH = [
  { k: '9/9',    l: 'ESPR Annex II fields',  ok: true  },
  { k: '2 left', l: 'Required fields',       ok: false },
  { k: 'ready',  l: 'Buypass eIDAS slot',    ok: true  },
  { k: '24/24',  l: 'Translations (auto)',   ok: true  },
];

function RightRail() {
  const [rightTab, setRightTab] = useState(0);

  return (
    <aside style={{
      width: 340, borderLeft: '1px solid var(--hairline)', background: 'var(--paper)',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
    }}>
      {/* Tab switcher */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--hairline)', display: 'flex', gap: 0 }}>
        {RIGHT_TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setRightTab(i)}
            style={{
              flex: 1, padding: '8px 6px',
              background: rightTab === i ? 'var(--ink)' : 'transparent',
              color: rightTab === i ? 'var(--paper)' : 'var(--ink-72)',
              border: rightTab === i ? 'none' : '1px solid var(--hairline)',
              borderRight: i < 2 ? 'none' : undefined,
              fontSize: 11.5, cursor: 'pointer', letterSpacing: '-0.005em',
              fontFamily: 'inherit',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Live preview */}
      {rightTab === 0 && (
        <div style={{ flex: 1, overflow: 'auto', padding: 18, background: 'var(--paper-cream)' }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Public viewer · what shoppers see
          </Mono>

          <div style={{ marginTop: 12, background: 'var(--paper-pure)', border: '1px solid var(--ink)', boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ padding: '14px 14px', borderBottom: '1px solid var(--hairline)' }}>
              <Mono style={{ fontSize: 8.5, color: 'var(--fg-subtle)', letterSpacing: '0.08em' }}>NORTHFIELD · TX0448B</Mono>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, letterSpacing: '-0.025em', marginTop: 4 }}>Merino Crew · Ink</div>
            </div>

            <div style={{ padding: '12px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 0, borderBottom: '1px solid var(--hairline)' }}>
              {[['A−', 'trust'], ['6.4', 'kg CO₂e'], ['8 yr', 'life']].map(([n, l], i) => (
                <div key={l} style={{ padding: '4px 8px', borderRight: i < 2 ? '1px solid var(--hairline)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, letterSpacing: '-0.025em' }}>{n}</div>
                  <Mono style={{ fontSize: 8.5, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</Mono>
                </div>
              ))}
            </div>

            <div style={{ padding: 14 }}>
              <Mono style={{ fontSize: 9, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Composition</Mono>
              <div style={{ display: 'flex', height: 6, marginTop: 8, border: '1px solid var(--ink)' }}>
                <div style={{ flex: 78, background: 'var(--ink)' }} />
                <div style={{ flex: 18, background: 'var(--yellow)' }} />
                <div style={{ flex: 4, background: 'transparent' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                {['78% merino', '18% rPET', '4% elas.'].map(t => (
                  <Mono key={t} style={{ fontSize: 9, color: 'var(--fg-muted)' }}>{t}</Mono>
                ))}
              </div>
            </div>

            <div style={{ padding: 14, borderTop: '1px solid var(--hairline)' }}>
              <Mono style={{ fontSize: 9, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Care</Mono>
              <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
                {['30°C', 'No tumble dry', 'Lay flat dry'].map(c => (
                  <span key={c} style={{ padding: '2px 6px', border: '1px solid var(--hairline)', fontFamily: 'var(--mono)', fontSize: 9 }}>{c}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: '10px 14px', borderTop: '1px solid var(--hairline)', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Mono style={{ fontSize: 9, color: 'rgba(250,250,247,0.72)', letterSpacing: '0.06em' }}>VERIFIED · ESPR 2024/1781</Mono>
              <Icon name="shield" size={12} stroke="var(--yellow)" />
            </div>
          </div>

          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', display: 'block', marginTop: 14, letterSpacing: '0.06em' }}>
            ● Live preview updates as you edit
          </Mono>
        </div>
      )}

      {/* Activity tab */}
      {rightTab === 1 && (
        <div style={{ flex: 1, overflow: 'auto', padding: 18 }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>
            Recent activity
          </Mono>
          {[
            ['14:22', 'Elin',  'signed',      'eIDAS · Buypass'],
            ['13:48', 'AI',    'auto-filled', '5 fields · PEF 96% conf.'],
            ['11:04', 'Karl',  'shared',      'link to Bremer Wolle'],
            ['09:31', 'AI',    'flagged',     'SVHC expires 4d'],
          ].map(([time, who, action, detail], i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--hairline-soft)', display: 'grid', gridTemplateColumns: '40px 1fr', gap: 10 }}>
              <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', paddingTop: 2 }}>{time}</Mono>
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 500, color: who === 'AI' ? 'var(--amber-deep)' : 'var(--ink)' }}>{who}</span>
                <span style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginLeft: 5 }}>{action}</span>
                <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', display: 'block', marginTop: 2 }}>{detail}</Mono>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Issues tab */}
      {rightTab === 2 && (
        <div style={{ flex: 1, overflow: 'auto', padding: 18 }}>
          <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>
            Open issues
          </Mono>
          {[
            { sev: 'err',  title: 'Dyeing emissions missing', sub: 'Tenuta Tessile · 4 days overdue', field: '04 · E' },
            { sev: 'err',  title: 'Distribution emissions missing', sub: 'Pull from Maersk Supply API', field: '04 · G' },
          ].map((issue, i) => (
            <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid var(--hairline-soft)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#d4170d', marginTop: 5, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: '-0.005em' }}>{issue.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{issue.sub}</div>
                  <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 4 }}>Field {issue.field}</Mono>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pre-publish checks footer */}
      <div style={{ padding: '14px 18px', borderTop: '1px solid var(--hairline)', background: 'var(--paper-pure)' }}>
        <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pre-publish checks</Mono>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {PRE_PUBLISH.map(c => (
            <div key={c.l} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.ok ? '#1a8a3f' : '#d4170d', flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--fg-muted)' }}>{c.l}</span>
              <Mono style={{ fontSize: 10.5, color: c.ok ? '#1a8a3f' : '#d4170d' }}>{c.k}</Mono>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ── Center content switcher ─────────────────────────────── */
function CenterContent({ active }: { active: string }) {
  return (
    <div style={{ flex: 1, overflow: 'auto', background: 'var(--paper)' }}>
      {active === 'identity'    && <IdentitySection />}
      {active === 'composition' && <CompositionSection />}
      {active === 'origin'      && <GenericSection n="03" t="Origin & journey" sub="Supply chain steps, country of origin and last substantial transformation." />}
      {active === 'footprint'   && <FootprintSection />}
      {active === 'care'        && <GenericSection n="05" t="Care & repair" sub="Washing instructions, repair guidance and expected product lifetime." />}
      {active === 'eol'         && (
        <>
          <SectionHero n="06" t="End-of-life" sub="Recycling instructions, disassembly info and waste fraction." p="3/5 fields · 1 attention" />
          <div style={{ padding: '8px 48px 48px' }}>
            <Field mono="06 · A" label="Recyclability" value="Kerbside recyclable" />
            <Field mono="06 · B" label="Disassembly steps" value="Remove all non-textile parts before recycling." />
            <Field mono="06 · C" label="Waste fraction" value="Textile (20 03 99)" />
            <Field mono="06 · D" label="Take-back programme">
              <input style={{ width: '100%', padding: '9px 12px', border: '1px solid #d4170d', background: 'rgba(212,23,13,0.06)', fontSize: 13.5, fontFamily: 'inherit', outline: 'none' }} placeholder="Required field" />
              <Mono style={{ fontSize: 10.5, color: '#d4170d', marginTop: 6, display: 'block' }}>● Required by ESPR § 7(2)(d)</Mono>
            </Field>
            <Field mono="06 · E" label="Repairability score">
              <input style={{ width: '100%', padding: '9px 12px', border: '1px solid #d4170d', background: 'rgba(212,23,13,0.06)', fontSize: 13.5, fontFamily: 'inherit', outline: 'none' }} placeholder="Score 1–10" />
              <Mono style={{ fontSize: 10.5, color: '#d4170d', marginTop: 6, display: 'block' }}>● Required</Mono>
            </Field>
          </div>
        </>
      )}
      {active === 'compliance'  && <GenericSection n="07" t="Compliance" sub="ESPR, REACH SVHC declarations and eIDAS signing readiness." />}
      {active === 'sign'        && <SignSection />}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function EditorPage() {
  const [active, setActive] = useState('footprint');

  const totalFields = SECTIONS.reduce((a, s) => a + s.total, 0);
  const doneFields  = SECTIONS.reduce((a, s) => a + s.fields, 0);
  const pct = Math.round((doneFields / totalFields) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <TopBar />
      <ProgressBar pct={pct} />
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <LeftRail active={active} setActive={setActive} />
        <CenterContent active={active} />
        <RightRail />
      </div>
    </div>
  );
}
