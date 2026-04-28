import { useState } from 'react';
import type { Metadata } from 'next';
import { Link } from 'react-router-dom';
import MarketingLayout from '../components/MarketingLayout';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const TIERS = [
  { min: 0,     max: 500,    rate: 1.20, label: 'Starter' },
  { min: 501,   max: 5000,   rate: 0.85, label: 'Growth' },
  { min: 5001,  max: 50000,  rate: 0.42, label: 'Scale' },
  { min: 50001, max: Infinity, rate: 0.18, label: 'Enterprise' },
];

function calcCost(v: number) {
  let cost = 0; let remaining = v;
  for (const t of TIERS) {
    const slice = Math.min(remaining, t.max - t.min + 1);
    if (slice <= 0) break;
    cost += slice * t.rate;
    remaining -= slice;
    if (remaining <= 0) break;
  }
  return cost;
}

export default function PricingPage() {
  const [v, setV] = useState(8000);
  const cost = calcCost(v);
  const cur = TIERS.find(t => v >= t.min && v <= t.max);

  return (
    <MarketingLayout active="Pricing">
      {/* Hero */}
      <section style={{ padding: '120px 28px 0', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Pricing</Mono>
          <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(56px,8vw,128px)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 0.94, margin: '18px 0 24px', maxWidth: '13ch' }}>
            One price.<br />Per passport<span style={{ color: 'var(--yellow)' }}>.</span>
          </h1>
          <p style={{ fontSize: 20, color: 'var(--fg-muted)', maxWidth: '52ch', lineHeight: 1.45, margin: '0 0 96px', letterSpacing: '-0.005em' }}>
            We don&apos;t charge for seats, scans, API calls, or &ldquo;data egress&rdquo;. You pay for the passports you publish — that&apos;s it.
          </p>
        </div>
      </section>

      {/* Live calculator */}
      <section style={{ padding: '0 28px 140px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', border: '1px solid var(--ink)' }}>
          <div style={{ padding: '48px 48px 36px', background: 'var(--ink)', color: '#fff' }}>
            <Mono style={{ fontSize: 11, color: 'var(--yellow)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Live calculator</Mono>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'flex-end', marginTop: 24 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
                  <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)' }}>Passports per year</Mono>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 36, fontWeight: 600, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString()}</div>
                </div>
                <input type="range" min={100} max={120000} step={100} value={v} onChange={e => setV(+e.target.value)} style={{ width: '100%', accentColor: '#FFDF00', height: 6 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                  {[100, 5000, 50000, '120k+'].map(n => (
                    <Mono key={n} style={{ fontSize: 10, color: 'rgba(255,255,255,0.40)' }}>{typeof n === 'number' ? n.toLocaleString() : n}</Mono>
                  ))}
                </div>
              </div>
              <div style={{ borderLeft: '1px solid rgba(255,255,255,0.12)', paddingLeft: 48 }}>
                <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Annual · {cur?.label}</Mono>
                <div style={{ fontFamily: 'var(--display)', fontSize: 64, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1, marginTop: 14, fontVariantNumeric: 'tabular-nums' }}>
                  €{Math.round(cost).toLocaleString()}
                </div>
                <Mono style={{ fontSize: 11, color: 'var(--yellow)', display: 'block', marginTop: 10 }}>≈ €{(cost / v).toFixed(2)} per passport</Mono>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
            {TIERS.map((t, i) => (
              <div key={t.label} style={{ padding: '28px 24px', borderRight: i < 3 ? '1px solid var(--hairline)' : 'none', background: cur?.label === t.label ? '#FFFAD6' : 'var(--bg-elev)' }}>
                <Mono style={{ fontSize: 10.5, color: 'var(--fg-subtle)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{t.label}</Mono>
                <div style={{ fontFamily: 'var(--display)', fontSize: 32, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 14, fontVariantNumeric: 'tabular-nums' }}>€{t.rate.toFixed(2)}</div>
                <Mono style={{ fontSize: 11, color: 'var(--fg-muted)', display: 'block', marginTop: 6 }}>per passport · {t.min.toLocaleString()}–{t.max === Infinity ? '∞' : t.max.toLocaleString()}</Mono>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Always included */}
      <section style={{ padding: '140px 28px', background: 'var(--bg-sunk)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Always included</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 0' }}>The whole platform.<br />From your first passport.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 0, border: '1px solid var(--hairline)', background: 'var(--bg-elev)' }}>
            {[
              ['eIDAS qualified signature', 'Buypass AS · NO QTSP'],
              ['Bilingual public viewer', '24 EU languages'],
              ['Append-only ledger', 'owner transfers, repairs, recalls'],
              ['REST + GraphQL API', 'no rate limits'],
              ['SSO · SCIM', 'Okta · Azure AD · Google'],
              ['SOC 2 + ISO 27001', 'audited annually'],
              ['Sandbox tenant', 'from day zero'],
              ['Slack + email support', '9–18 CET, 4h p95'],
              ['Global hosting', 'EU data stays in EU · Frankfurt + Stockholm'],
            ].map(([h, s], i) => (
              <div key={h} style={{ padding: '24px 22px', borderRight: (i % 3) < 2 ? '1px solid var(--hairline)' : 'none', borderBottom: i < 6 ? '1px solid var(--hairline)' : 'none', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <Icon name="check" size={16} stroke="var(--ink)" strokeWidth={2} />
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 500, letterSpacing: '-0.005em' }}>{h}</div>
                  <Mono style={{ fontSize: 10.5, color: 'var(--fg-muted)', display: 'block', marginTop: 4 }}>{s}</Mono>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No hidden fees */}
      <section style={{ padding: '140px 28px', background: 'var(--ink)', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <Mono style={{ fontSize: 11, color: 'var(--yellow)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>What we don&apos;t charge for</Mono>
          <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(40px,5vw,72px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1, margin: '18px 0 48px', maxWidth: '18ch' }}>No hidden line items. None.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 0, border: '1px solid rgba(255,255,255,0.12)' }}>
            {[
              ['Per-seat fees', 'Invite your whole supply chain. Free.'],
              ['Per-scan fees', 'Customers can scan a passport a billion times.'],
              ['Data egress', 'Your data, in your formats, anytime.'],
              ['Premium support', 'One support tier. Everyone gets it.'],
              ['SSO surcharge', 'Not a "security tax". Included on day one.'],
              ['Migration fees', 'We import from any DPP system at no cost.'],
            ].map(([h, s], i) => (
              <div key={h} style={{ padding: '28px 28px', borderRight: (i % 2) === 0 ? '1px solid rgba(255,255,255,0.12)' : 'none', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.12)' : 'none', display: 'flex', gap: 14 }}>
                <Icon name="x" size={18} stroke="var(--yellow)" strokeWidth={2} />
                <div>
                  <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em' }}>{h}</div>
                  <p style={{ margin: '5px 0 0', fontSize: 13.5, color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '140px 28px', background: 'var(--bg)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'var(--fg-subtle)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>FAQ</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 0' }}>The things buyers actually ask.</h2>
          </div>
          <div style={{ border: '1px solid var(--hairline)' }}>
            {[
              ["What counts as a \"passport\"?", 'One unique product instance — typically one SKU. Variants under the same SKU share a passport.'],
              ['Do amendments cost extra?', 'No. Repairs, owner transfers, recalls, and field updates are free for the lifetime of every passport.'],
              ['Can I bring my own QTSP?', 'Yes. We support any eIDAS-listed QTSP. Default is Buypass AS (Norway).'],
              ["What's the contract minimum?", '12 months. Annual prepay or quarterly invoicing in EUR, GBP, or SEK.'],
              ['What about volume above 120k?', 'Custom pricing kicks in below €0.18/passport at 120k+. Contact us — we move fast.'],
            ].map(([q, a], i) => (
              <details key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid var(--hairline)' }}>
                <summary style={{ padding: '24px 28px', cursor: 'pointer', fontSize: 17, fontWeight: 500, letterSpacing: '-0.01em', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {q}<Icon name="plus" size={14} />
                </summary>
                <div style={{ padding: '0 28px 28px', fontSize: 15, color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: '56ch' }}>{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 28px', background: 'var(--yellow)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(40px,5vw,72px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1, margin: 0 }}>Ready to start?</h2>
            <p style={{ fontSize: 20, margin: '14px 0 0', maxWidth: '40ch', lineHeight: 1.45 }}>First passport in under 9 minutes. No credit card required.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/onboarding" style={{ padding: '16px 24px', background: 'var(--ink)', color: '#fff', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Start free <Icon name="arrowR" size={14} stroke="#fff" />
            </Link>
            <Link to="/app/dashboard" style={{ padding: '16px 24px', background: 'transparent', border: '1px solid var(--ink)', color: 'var(--ink)', fontSize: 15, fontWeight: 500 }}>
              Book a demo
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
