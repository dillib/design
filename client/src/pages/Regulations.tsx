import { Link } from 'react-router-dom';
import MarketingLayout from '../components/MarketingLayout';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const REGS = [
  { c: 'ESPR',  n: '2024/1781',  t: 'Ecodesign for Sustainable Products', f: 312, sectors: 'Textiles · Furniture · Iron & steel', hi: true },
  { c: 'EU BR', n: '2023/1542',  t: 'Battery Regulation',                  f: 184, sectors: 'EV · Industrial · Portable batteries' },
  { c: 'CSRD',  n: '2022/2464',  t: 'Corporate Sustainability Reporting',  f: 1100, sectors: 'Listed companies > 250 employees' },
  { c: 'CPR',   n: '2024/3110',  t: 'Construction Products',               f: 218, sectors: 'Cement · Steel · Insulation' },
  { c: 'REACH', n: '1907/2006',  t: 'Chemicals · SVHC',                    f: 96,  sectors: 'Cross-sector' },
  { c: 'EUDR',  n: '2023/1115',  t: 'Deforestation-free products',          f: 74,  sectors: 'Cattle · Cocoa · Coffee · Palm · Soy · Wood · Rubber' },
  { c: 'WEEE',  n: '2012/19/EU', t: 'Electrical & electronic waste',        f: 124, sectors: 'EEE' },
  { c: 'ELV',   n: '2000/53/EC', t: 'End-of-life vehicles',                 f: 212, sectors: 'Auto OEMs' },
  { c: 'PPWR',  n: '2025/40',    t: 'Packaging & packaging waste',          f: 96,  sectors: 'All packaged goods' },
  { c: 'F-gas', n: '2024/573',   t: 'Fluorinated greenhouse gases',          f: 48,  sectors: 'HVAC · Refrigeration' },
  { c: 'TSR',   n: '2025/2025',  t: 'Toy Safety Regulation',                 f: 152, sectors: 'Toys' },
];

const TIMELINE = [
  { d: '2024-07-18', r: 'ESPR', t: 'Regulation enters force', past: true },
  { d: '2025-12-30', r: 'EUDR', t: 'Deforestation enforcement', past: true },
  { d: '2026-12-31', r: 'CSRD', t: 'Wave 2 reporting', past: true },
  { d: '2027-02-18', r: 'BR',   t: 'Battery passport mandatory', live: true },
  { d: '2027-07-01', r: 'ESPR', t: 'Textiles enforcement begins', live: true, hi: true },
  { d: '2028-01-01', r: 'PPWR', t: 'Packaging restrictions' },
  { d: '2028-01-09', r: 'CPR',  t: 'Construction passports' },
  { d: '2028-07-20', r: 'TSR',  t: 'Toys safety passport' },
];

export default function RegulationsPage() {
  return (
    <MarketingLayout active="Regulations">
      {/* Hero */}
      <section style={{ padding: '120px 28px 80px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Regulations · 11 covered</Mono>
          <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(56px,8vw,120px)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 0.94, margin: '18px 0 24px', maxWidth: '15ch' }}>
            The EU rulebook,<br />set in mono<span style={{ color: 'var(--yellow)' }}>.</span>
          </h1>
          <p style={{ fontSize: 20, color: 'var(--fg-muted)', maxWidth: '52ch', lineHeight: 1.45, margin: '0 0 56px', letterSpacing: '-0.005em' }}>
            Every directive that touches a Digital Product Passport — the obligations, the fields, the deadlines, the consequences. Updated within 30 days of any delegated act.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 0, border: '1px solid var(--ink)' }}>
            {[
              { n: '14 mo', l: 'until ESPR enforcement', s: '2027-07-01' },
              { n: '€ 4M',  l: 'max ESPR penalty',        s: 'art. 75 · per infraction' },
              { n: '< 30d', l: 'platform update SLA',      s: 'after delegated act' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '28px 28px', borderRight: i < 2 ? '1px solid var(--ink)' : 'none' }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 48, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{s.n}</div>
                <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginTop: 12 }}>{s.l}</Mono>
                <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', display: 'block', marginTop: 4 }}>{s.s}</Mono>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '140px 28px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Compliance calendar</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', margin: '14px 0 0' }}>What&apos;s due, when.</h2>
          </div>
          <div style={{ borderTop: '1px solid var(--ink)' }}>
            {TIMELINE.map((e, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 80px 1fr 140px', gap: 24, padding: e.hi ? '24px 20px' : '24px 0', borderBottom: '1px solid var(--hairline)', alignItems: 'center', background: e.hi ? '#FFFAD6' : 'transparent' }}>
                <Mono style={{ fontSize: 13, color: e.past ? 'var(--fg-subtle)' : 'var(--ink)', textDecoration: e.past ? 'line-through' : 'none' }}>{e.d}</Mono>
                <Mono style={{ fontSize: 10.5, padding: '3px 7px', background: 'var(--ink)', color: '#fff', display: 'inline-block', justifySelf: 'start', letterSpacing: '0.04em' }}>{e.r}</Mono>
                <div style={{ fontSize: 18, fontWeight: e.hi ? 500 : 400, letterSpacing: '-0.01em', color: e.past ? 'var(--fg-muted)' : 'var(--ink)' }}>{e.t}</div>
                {e.live ? (
                  <span style={{ justifySelf: 'end', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', background: 'var(--yellow)', color: 'var(--ink)', fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 500, letterSpacing: '0.04em' }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--ink)', display: 'inline-block' }} />SUPPORTED
                  </span>
                ) : e.past ? (
                  <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', justifySelf: 'end' }}>past</Mono>
                ) : (
                  <Mono style={{ fontSize: 11, color: 'var(--fg-muted)', justifySelf: 'end' }}>upcoming</Mono>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage matrix */}
      <section style={{ padding: '140px 28px', background: 'var(--bg-sunk)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Coverage matrix</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', margin: '14px 0 0' }}>Eleven obligations, mapped to fields.</h2>
          </div>
          <div style={{ border: '1px solid var(--ink)', background: 'var(--bg-elev)', overflowX: 'auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '100px 140px 1.4fr 1.4fr 70px 110px', padding: '14px 22px', borderBottom: '1px solid var(--ink)', background: 'var(--ink)', color: '#fff', minWidth: 860 }}>
              {['Code', 'Reference', 'Title', 'Sectors', 'Fields', 'Coverage'].map(h => (
                <Mono key={h} style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)' }}>{h}</Mono>
              ))}
            </div>
            {REGS.map((r, i) => (
              <div key={r.n} style={{ display: 'grid', gridTemplateColumns: '100px 140px 1.4fr 1.4fr 70px 110px', padding: '18px 22px', borderTop: i === 0 ? 'none' : '1px solid var(--hairline)', alignItems: 'center', background: r.hi ? '#FFFAD6' : 'transparent', minWidth: 860 }}>
                <Mono style={{ fontSize: 11.5, fontWeight: 500 }}>{r.c}</Mono>
                <Mono style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.n}</Mono>
                <div style={{ fontSize: 14.5, letterSpacing: '-0.005em' }}>{r.t}</div>
                <Mono style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.sectors}</Mono>
                <Mono style={{ fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{r.f}</Mono>
                <span style={{ justifySelf: 'start', padding: '2px 7px', background: 'var(--yellow)', color: 'var(--ink)', fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 500, letterSpacing: '0.04em' }}>● 100%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ask Regulations AI */}
      <section style={{ padding: '140px 28px', background: 'var(--ink)', color: '#fff' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <Mono style={{ fontSize: 11, color: 'var(--yellow)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ask · grounded in regulation text</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(40px,5vw,72px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1, margin: '18px 0 24px', maxWidth: '14ch' }}>&ldquo;Do my woolen socks need a passport?&rdquo;</h2>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.5, maxWidth: '46ch', margin: '0 0 36px' }}>
              A live assistant trained only on the official EU regulation text and our compliance team&apos;s annotations. Cites article and paragraph. No hallucinations — if it doesn&apos;t know, it says so.
            </p>
            <Link to="/app/dashboard" style={{ padding: '14px 22px', background: 'var(--yellow)', color: 'var(--ink)', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Open the assistant <Icon name="arrowR" size={14} />
            </Link>
          </div>
          <div style={{ background: 'var(--bg-elev)', color: 'var(--ink)', padding: 24, border: '1px solid rgba(255,255,255,0.2)' }}>
            <Mono style={{ fontSize: 10, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Conversation · sample</Mono>
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ padding: '10px 12px', background: 'var(--ink)', color: '#fff', alignSelf: 'flex-end', maxWidth: '80%', fontSize: 13 }}>Do my woolen socks need a passport?</div>
              <div style={{ padding: '12px 14px', border: '1px solid var(--hairline)', fontSize: 13, lineHeight: 1.55 }}>
                <strong>Yes</strong>, from 2027-07-01. Socks fall under CN code 6115, covered by the textile workplan in ESPR Annex II §3(b). Required fields: composition, country of last substantial transformation, repair info, recyclability.
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--hairline-soft)', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['§ ESPR · art. 7', '§ Annex II · 3(b)', '§ CN 6115'].map(s => (
                    <span key={s} style={{ padding: '2px 6px', background: 'var(--bg-sunk)', border: '1px solid var(--hairline)', fontFamily: 'var(--mono)', fontSize: 10 }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
