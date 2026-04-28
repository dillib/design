import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MarketingLayout from '../components/MarketingLayout';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

function useCounter(start: number, rate: number) {
  const [n, setN] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setN(v => v + rate), 600);
    return () => clearInterval(id);
  }, [rate]);
  return n;
}

const CAPABILITIES = [
  { icon: 'doc',       title: 'Issue & sign',       body: 'One API call. eIDAS-qualified signature from Buypass AS. Live URL + QR in under 9 minutes.' },
  { icon: 'globe',     title: 'Serve globally',      body: 'CDN-served public viewer in 24 EU languages. 412 ms p95 cold load worldwide.' },
  { icon: 'shield',    title: 'Stay compliant',      body: '11 EU regulations mapped. Auto-updated within 30 days of every delegated act.' },
  { icon: 'spark',     title: 'AI-assisted',         body: 'AI fills fields from purchase orders, certifications, and supplier data. You review and sign.' },
  { icon: 'refresh',   title: 'Lifecycle events',    body: 'Append repairs, recalls, owner transfers. Append-only ledger. eIDAS chain-of-custody.' },
  { icon: 'truck',     title: 'Supply chain',        body: 'Invite tier-2 and tier-3 suppliers to provide data directly. Auto-verified.' },
];

const ANATOMY = [
  { top: '8%',  left: '60%', label: 'eIDAS QES', sub: 'Buypass QTSP · NO' },
  { top: '22%', left: '62%', label: 'ESPR fields', sub: '312 mapped attributes' },
  { top: '38%', left: '62%', label: 'Carbon methodology', sub: 'PEF · EN 15804' },
  { top: '54%', left: '62%', label: 'Supply chain', sub: 'Tier 1→3 verified' },
  { top: '70%', left: '62%', label: 'Append-only log', sub: 'Repairs · Recalls · Transfers' },
];

export default function HomePage() {
  const issued = useCounter(14_204_118, 2);

  return (
    <MarketingLayout active="Product">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg)', borderBottom: '1px solid var(--ink)' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--ink-04) 1px, transparent 1px), linear-gradient(90deg, var(--ink-04) 1px, transparent 1px)', backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse at 75% 50%, black, transparent 75%)' }} />
        <div aria-hidden style={{ position: 'absolute', top: 0, right: 0, width: 240, height: 240, background: 'var(--yellow)', clipPath: 'polygon(100% 0, 100% 100%, 0 0)', opacity: 0.95 }} />

        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '104px 28px 0', position: 'relative' }}>
          {/* kicker row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, marginBottom: 48, flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '5px 12px 5px 8px', background: 'var(--bg-elev)', border: '1px solid var(--ink)' }}>
              <span style={{ position: 'relative', width: 7, height: 7, display: 'inline-block' }}>
                <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--ink)', display: 'block' }} />
                <span style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '1px solid var(--ink)', opacity: 0.5, animation: 'ripple 1.6s ease-out infinite', display: 'block' }} />
              </span>
              <Mono style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink)' }}>ESPR enforcement · 2027-07-01 · T−14 mo</Mono>
            </div>
            <Mono style={{ fontSize: 11, color: 'var(--ink-72)', letterSpacing: '0.06em' }}>v3.4 · operational</Mono>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 64, alignItems: 'flex-end', paddingBottom: 96 }}>
            <div>
              <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(64px, 9vw, 152px)', fontWeight: 620, letterSpacing: '-0.055em', lineHeight: 0.9, margin: '0 0 32px', color: 'var(--ink)' }}>
                Every product,<br />a passport<span style={{ color: 'var(--yellow)' }}>.</span>
              </h1>
              <p style={{ fontSize: 'clamp(18px, 1.6vw, 22px)', color: 'var(--ink-72)', lineHeight: 1.4, letterSpacing: '-0.005em', margin: '0 0 36px', maxWidth: '46ch' }}>
                Issue, sign, and serve EU Digital Product Passports for textiles, electronics, and batteries — from spec sheet to scannable URL in <span style={{ color: 'var(--ink)', fontWeight: 550 }}>under nine minutes</span>.
              </p>
              <div style={{ display: 'flex', gap: 10, marginBottom: 48, flexWrap: 'wrap' }}>
                <Link to="/onboarding" style={{ padding: '15px 22px', background: 'var(--ink)', color: '#fff', fontSize: 15, fontWeight: 500, letterSpacing: '-0.005em', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  Book a 20-min demo <Icon name="arrowR" size={14} stroke="#fff" />
                </Link>
                <Link to="/passport/demo" style={{ padding: '15px 22px', background: 'var(--bg-elev)', color: 'var(--ink)', fontSize: 15, fontWeight: 500, border: '1px solid var(--ink)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  Scan a live passport <Icon name="qr" size={14} />
                </Link>
              </div>
              {/* live ticker */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, padding: '14px 16px', background: 'var(--bg-elev)', border: '1px solid var(--ink)', maxWidth: 520 }}>
                <span style={{ position: 'relative', width: 8, height: 8, display: 'inline-block' }}>
                  <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--yellow)', display: 'block' }} />
                  <span style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '1px solid var(--yellow)', opacity: 0.6, animation: 'ripple 1.6s ease-out infinite', display: 'block' }} />
                </span>
                <Mono style={{ fontSize: 11, color: 'var(--ink-72)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Live · issued</Mono>
                <Mono style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em', marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>{issued.toLocaleString()}</Mono>
              </div>
            </div>

            {/* Phone mockup */}
            <div style={{ position: 'relative', height: 520, display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
              <div style={{ position: 'absolute', left: '8%', bottom: 100, width: 180, height: 240, background: 'var(--bg-elev)', border: '1px solid var(--ink)', transform: 'rotate(-6deg)', boxShadow: '0 24px 48px var(--ink-12)', padding: 14 }}>
                <Mono style={{ fontSize: 9, letterSpacing: '0.08em', color: 'var(--ink-72)' }}>PASSPORT · DPP</Mono>
                <div style={{ flex: 1, marginTop: 10, height: 140, background: 'var(--bg-sunk)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 1, width: 72, height: 72 }}>
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div key={i} style={{ background: (i * 31 + 7) % 13 > 5 ? 'var(--ink)' : 'transparent' }} />
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 12, fontWeight: 600, letterSpacing: '-0.02em' }}>Merino Crew · Ink</div>
                  <Mono style={{ fontSize: 9, color: 'var(--ink-72)' }}>NT-MC-INK-M · ESPR</Mono>
                </div>
              </div>
              <div style={{ position: 'relative', width: 260, height: 500, background: 'var(--ink)', borderRadius: 42, padding: 8, boxShadow: '0 40px 80px var(--ink-24), 0 0 0 1px var(--ink)' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--bg-elev)', borderRadius: 34, overflow: 'hidden', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 80, height: 22, background: 'var(--ink)', borderRadius: 14, zIndex: 5 }} />
                  <div style={{ padding: '12px 20px 0', display: 'flex', justifyContent: 'space-between' }}>
                    <Mono style={{ fontSize: 11, fontWeight: 600 }}>9:41</Mono>
                    <Mono style={{ fontSize: 10, color: 'var(--ink-72)' }}>5G ▓▓▓</Mono>
                  </div>
                  <div style={{ position: 'relative', margin: '24px 14px 0', height: 300, background: 'var(--ink)', overflow: 'hidden', borderRadius: 8 }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #2A2B22 0%, #3A3B32 100%)' }} />
                    <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 120, height: 120, background: 'var(--bg-elev)', display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 1.5, padding: 7 }}>
                      {Array.from({ length: 100 }).map((_, i) => (
                        <div key={i} style={{ background: (i * 47 + 11) % 17 > 7 ? 'var(--ink)' : 'transparent' }} />
                      ))}
                    </div>
                    <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, background: 'var(--yellow)', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Icon name="check" size={12} />
                      <Mono style={{ fontSize: 10, fontWeight: 600, color: 'var(--ink)' }}>VERIFIED · eIDAS QES</Mono>
                    </div>
                  </div>
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ fontFamily: 'var(--display)', fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em' }}>Merino Crew · Ink</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <span className="chip chip-sage" style={{ fontSize: 9 }}>A−</span>
                      <span className="chip" style={{ fontSize: 9 }}>6.4 kg CO₂e</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* counter row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid var(--ink)' }}>
            {[
              { n: '14,204,118+', l: 'passports issued',  s: 'all-time' },
              { n: '412 ms',      l: 'p95 cold load',     s: 'public viewer' },
              { n: '11 / 11',     l: 'EU regulations',    s: 'covered' },
              { n: '99.997 %',    l: 'uptime',            s: 'trailing 90 d' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '24px 22px', borderRight: i < 3 ? '1px solid var(--ink)' : 'none' }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 620, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{s.n}</div>
                <Mono style={{ display: 'block', marginTop: 10, fontSize: 11, color: 'var(--ink-72)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.l}</Mono>
                <Mono style={{ display: 'block', marginTop: 3, fontSize: 10.5, color: 'var(--ink-72)' }}>{s.s}</Mono>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ─────────────────────────────────── */}
      <section style={{ padding: '140px 28px', background: 'var(--bg-sunk)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 64 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Capabilities</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px,4.4vw,56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 18px' }}>Everything a passport needs.<br />Nothing it doesn&apos;t.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: '1px solid var(--hairline)', background: 'var(--bg-elev)' }}>
            {CAPABILITIES.map(({ icon, title, body }, i) => (
              <div key={title} style={{ padding: '32px 28px', borderRight: (i % 3) < 2 ? '1px solid var(--hairline)' : 'none', borderBottom: i < 3 ? '1px solid var(--hairline)' : 'none' }}>
                <div style={{ width: 36, height: 36, background: 'var(--yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon name={icon} size={18} />
                </div>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: 20, fontWeight: 540, letterSpacing: '-0.015em', margin: '0 0 10px' }}>{title}</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-3)', lineHeight: 1.55, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section style={{ padding: '140px 28px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 64 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>How it works</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px,4.4vw,56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 0' }}>From data to signed passport in three steps.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: '1px solid var(--ink)' }}>
            {[
              { n: '01', title: 'Connect your data', body: 'Import from PIM, ERP, or CSV. AI reads spec sheets and purchase orders to prefill regulated fields. You review and correct.' },
              { n: '02', title: 'Sign with eIDAS', body: 'One click sends to Buypass AS — a Norway-listed QTSP. Qualified Electronic Signature issued in seconds.' },
              { n: '03', title: 'Publish & track', body: 'Live URL and QR code ready for labelling. Track scans by region, product, and time. Consumers scan; regulators verify.' },
            ].map(({ n, title, body }, i) => (
              <div key={n} style={{ padding: '40px 36px', borderRight: i < 2 ? '1px solid var(--ink)' : 'none' }}>
                <Mono style={{ fontSize: 48, fontWeight: 700, color: 'var(--yellow)', display: 'block', lineHeight: 1, marginBottom: 24, letterSpacing: '-0.05em' }}>{n}</Mono>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: 22, fontWeight: 560, letterSpacing: '-0.02em', margin: '0 0 12px' }}>{title}</h3>
                <p style={{ fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.6, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Regulations strip ────────────────────────────── */}
      <section style={{ padding: '80px 28px', background: 'var(--ink)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <Mono style={{ fontSize: 11, color: 'var(--yellow)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Compliance</Mono>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em', margin: '10px 0 0', color: '#fff' }}>11 EU regulations. All covered.</h3>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['ESPR', 'EU BR', 'CSRD', 'REACH', 'EUDR', 'WEEE', 'ELV', 'PPWR', 'F-gas', 'CPR', 'TSR'].map(r => (
              <span key={r} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', fontFamily: 'var(--mono)', fontSize: 11, color: '#fff', letterSpacing: '0.04em' }}>{r}</span>
            ))}
          </div>
          <Link to="/regulations" style={{ padding: '12px 18px', background: 'var(--yellow)', color: 'var(--ink)', fontSize: 14, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            See full coverage <Icon name="arrowR" size={13} />
          </Link>
        </div>
      </section>

      {/* ── Quote ────────────────────────────────────────── */}
      <section style={{ padding: '120px 28px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 560, letterSpacing: '-0.035em', lineHeight: 1.15 }}>
            &ldquo;We went from compliance panic to shipped passports in a single sprint. The AI auto-filled 80% of our fields.&rdquo;
          </div>
          <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 99, background: 'var(--yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14, border: '1px solid var(--ink)' }}>EB</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 500, fontSize: 14 }}>Elin Bremer, CTO</div>
              <Mono style={{ fontSize: 11, color: 'var(--ink-4)' }}>Northfield Textiles · Stockholm</Mono>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA terminal ─────────────────────────────────── */}
      <section style={{ padding: '120px 28px', background: 'var(--yellow)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(40px,5vw,72px)', fontWeight: 620, letterSpacing: '-0.04em', lineHeight: 0.95, margin: 0 }}>
              First passport in under 9 minutes.
            </h2>
            <p style={{ fontSize: 18, margin: '24px 0 36px', maxWidth: '40ch', lineHeight: 1.45 }}>No credit card required. Full API access from day one. Bring your own QTSP.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/onboarding" style={{ padding: '16px 24px', background: 'var(--ink)', color: '#fff', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                Start free <Icon name="arrowR" size={14} stroke="#fff" />
              </Link>
              <Link to="/app/dashboard" style={{ padding: '16px 24px', background: 'transparent', border: '1px solid var(--ink)', color: 'var(--ink)', fontSize: 15, fontWeight: 500 }}>
                Book a demo
              </Link>
            </div>
          </div>
          <div style={{ background: '#0E0F08', border: '1px solid rgba(255,255,255,0.12)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, display: 'inline-block' }} />
              ))}
              <Mono style={{ fontSize: 10, color: 'rgba(255,255,255,0.40)', marginLeft: 8 }}>terminal</Mono>
            </div>
            <pre style={{ padding: '20px 22px', fontFamily: 'var(--mono)', fontSize: 13, lineHeight: 1.8, margin: 0, color: 'rgba(255,255,255,0.85)', whiteSpace: 'pre-wrap' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}># Install</span>{'\n'}
              <span style={{ color: '#FFDF00' }}>$</span>{' npm i @photonictag/sdk\n\n'}
              <span style={{ color: 'rgba(255,255,255,0.4)' }}># Issue your first passport</span>{'\n'}
              <span style={{ color: '#FFDF00' }}>$</span>{' pt issue --sku NT-MC-INK-M \\\n'}
              {'  --regulation ESPR \\\n'}
              {'  --sign qes://buypass\n\n'}
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>✓ Passport issued</span>{'\n'}
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>→ https://photonictag.eu/p/TX0448B</span>
            </pre>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
