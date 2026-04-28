import { Link } from 'react-router-dom';
import { MarketingNav, MarketingFooter } from '../components/MarketingLayout';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const ENDPOINTS = [
  ['POST',  '/v1/passports',               'Issue a new passport, signed and live'],
  ['GET',   '/v1/passports/:id',           'Fetch a passport (JSON-LD or full payload)'],
  ['PATCH', '/v1/passports/:id',           'Append events: repairs, transfers, recalls'],
  ['POST',  '/v1/passports/:id/transfer',  'Owner transfer with eIDAS chain-of-custody'],
  ['POST',  '/v1/passports/batch',         'Issue up to 1,000 passports in one call'],
  ['GET',   '/v1/passports/:id/verify',    'Verify the qualified electronic signature'],
  ['GET',   '/v1/passports/:id/pdf',       'Download the regulator-grade signed PDF'],
  ['GET',   '/v1/passports/search',        'Faceted search across the catalog'],
  ['POST',  '/v1/suppliers',               'Invite a tier-N supplier to provide data'],
  ['GET',   '/v1/regulations',             'List supported regulations + their schemas'],
  ['POST',  '/v1/webhooks',                'Subscribe to passport.issued, passport.updated'],
  ['GET',   '/v1/health',                  'CDN status, signing latency, queue depth'],
];

const SDKS = [
  ['TypeScript', 'npm i @photonictag/sdk',  '14k weekly'],
  ['Python',     'pip install photonictag', '9.2k weekly'],
  ['Go',         'go get pt.dev/sdk',       '3.1k weekly'],
  ['Ruby',       'gem install photonictag', '1.4k weekly'],
  ['Java',       'mvn pt-sdk',              '2.0k weekly'],
];

function Code({ children }: { children: string }) {
  return (
    <pre style={{ fontFamily: 'var(--mono)', fontSize: 13, lineHeight: 1.7, margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'rgba(255,255,255,0.85)' }}>
      {children}
    </pre>
  );
}

export default function DevelopersPage() {
  return (
    <div style={{ background: 'var(--dark)', minHeight: '100vh', color: '#fff' }}>
      <MarketingNav active="Developers" dark />

      {/* Hero */}
      <section style={{ padding: '120px 28px', borderBottom: '1px solid rgba(255,255,255,0.10)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', maskImage: 'radial-gradient(ellipse at 80% 30%, black, transparent 70%)' }} />
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <Mono style={{ fontSize: 11, color: 'var(--yellow)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Developers · v1.4.2</Mono>
            <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(48px,7vw,108px)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 0.94, margin: '18px 0 24px', maxWidth: '12ch' }}>
              An API,<br />not a portal<span style={{ color: 'var(--yellow)' }}>.</span>
            </h1>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.5, maxWidth: '46ch', margin: '0 0 36px', letterSpacing: '-0.005em' }}>
              Issue a signed Digital Product Passport with a single POST. REST, GraphQL, webhooks, idempotent. Typed SDKs in TS, Python, Go, Ruby, Java.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/onboarding" style={{ padding: '14px 22px', background: 'var(--yellow)', color: 'var(--ink)', fontSize: 15, fontWeight: 500 }}>Get an API key</Link>
              <a href="#endpoints" style={{ padding: '14px 22px', border: '1px solid rgba(255,255,255,0.24)', color: '#fff', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                Read the docs <Icon name="arrowR" size={14} stroke="#fff" />
              </a>
            </div>
          </div>
          <div style={{ background: '#0c0c0c', border: '1px solid rgba(255,255,255,0.10)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
              <Mono style={{ fontSize: 10, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>$ pt issue --sku NT-MC-INK-M</Mono>
              <Mono style={{ fontSize: 10, color: 'rgba(255,255,255,0.40)' }}>node.js</Mono>
            </div>
            <div style={{ padding: '20px 22px' }}>
              <Code>{`import PhotonicTag from '@photonictag/sdk'

const pt = new PhotonicTag({ apiKey: process.env.PT_KEY })

const passport = await pt.passports.issue({
  sku:        'NT-MC-INK-M',
  gtin:       '4006381333931',
  regulation: 'ESPR',
  payload:    spec,
  sign:       'qes://buypass',
})

// → passport.url      = 'https://photonictag.eu/p/TX0448B'
// → passport.qr       = Buffer<PNG, 612 bytes>
// → passport.signed_at = '2026-04-19T14:22:11Z'`}</Code>
            </div>
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section id="endpoints" style={{ padding: '140px 28px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Reference</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 0' }}>Twelve endpoints. That&apos;s the whole API.</h2>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.10)' }}>
            {ENDPOINTS.map(([m, p, d], i) => (
              <div key={`${m}-${p}`} style={{ display: 'grid', gridTemplateColumns: '80px 360px 1fr', gap: 24, padding: '14px 22px', borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.10)', alignItems: 'center' }}>
                <Mono style={{ fontSize: 10.5, padding: '2px 7px', background: m === 'POST' ? 'var(--yellow)' : m === 'PATCH' ? 'rgba(255,255,255,0.12)' : 'transparent', color: m === 'POST' ? 'var(--ink)' : '#fff', border: m === 'GET' ? '1px solid rgba(255,255,255,0.24)' : 'none', display: 'inline-block', fontWeight: 500, letterSpacing: '0.04em' }}>{m}</Mono>
                <Mono style={{ fontSize: 13, color: '#fff' }}>{p}</Mono>
                <span style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.72)', letterSpacing: '-0.005em' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section style={{ padding: '140px 28px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>SDKs</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', margin: '14px 0 0' }}>Typed clients in five languages.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 0, border: '1px solid rgba(255,255,255,0.10)' }}>
            {SDKS.map(([n, c, d], i) => (
              <div key={n} style={{ padding: '28px 24px', borderRight: i < 4 ? '1px solid rgba(255,255,255,0.10)' : 'none', minHeight: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.025em' }}>{n}</div>
                  <Mono style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.56)', display: 'block', marginTop: 14, padding: '8px 10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)' }}>{c}</Mono>
                </div>
                <Mono style={{ fontSize: 10.5, color: 'var(--yellow)', letterSpacing: '0.04em' }}>{d}</Mono>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webhooks */}
      <section style={{ padding: '140px 28px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'flex-start' }}>
          <div>
            <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Webhooks</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, margin: '14px 0 24px' }}>Events, not polling.</h2>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.72)', lineHeight: 1.55, margin: '0 0 32px' }}>HMAC-SHA256 signed, idempotency keys on every payload, automatic retry with exponential backoff. Filter to the exact events your integration needs.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['passport.issued', 'passport.updated', 'passport.transfer', 'recall.created', 'signature.expiring', 'supplier.joined'].map(e => (
                <div key={e} style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--yellow)', display: 'inline-block', flexShrink: 0 }} />
                  <Mono style={{ fontSize: 12, color: '#fff' }}>{e}</Mono>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: '#0c0c0c', border: '1px solid rgba(255,255,255,0.10)' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
              <Mono style={{ fontSize: 10, color: 'rgba(255,255,255,0.56)' }}>passport.issued · payload</Mono>
            </div>
            <div style={{ padding: '20px 22px' }}>
              <Code>{`{
  "id":      "wh_2Kx9aZ3...",
  "event":   "passport.issued",
  "created": "2026-04-19T14:22:11Z",
  "data": {
    "passport_id":  "TX0448B",
    "sku":          "NT-MC-INK-M",
    "regulation":   "ESPR",
    "url":          "https://photonictag.eu/p/TX0448B",
    "signed_at":    "2026-04-19T14:22:11Z",
    "qtsp":         "buypass",
    "hash_sha256":  "3f7a8b...b91c"
  }
}`}</Code>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 28px' }}>
        <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32 }}>
          <div>
            <Mono style={{ fontSize: 11, color: 'rgba(255,255,255,0.56)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Get started</Mono>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(40px,5vw,72px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1, margin: '14px 0 0' }}>Ship your first passport today.</h2>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/onboarding" style={{ padding: '16px 24px', background: 'var(--yellow)', color: 'var(--ink)', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Get an API key <Icon name="arrowR" size={14} />
            </Link>
            <a href="https://docs.photonictag.com" style={{ padding: '16px 24px', border: '1px solid rgba(255,255,255,0.24)', color: '#fff', fontSize: 15, fontWeight: 500 }}>
              View docs
            </a>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
