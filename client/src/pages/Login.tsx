import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(mode === 'signup' ? '/onboarding' : '/app/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1.1fr' }}>
      {/* Left — form panel */}
      <div
        style={{
          padding: '48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '100vh',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <BrandMark size={22} />
          <span
            style={{
              fontFamily: 'var(--display)',
              fontSize: 14.5,
              fontWeight: 580,
              letterSpacing: '-0.025em',
            }}
          >
            photonictag
          </span>
        </Link>

        {/* Form */}
        <div style={{ maxWidth: 380, width: '100%', alignSelf: 'center', margin: '0 auto' }}>
          <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {mode === 'signin' ? 'Welcome back' : 'Create workspace'}
          </Mono>
          <h1
            style={{
              fontFamily: 'var(--display)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.04,
              fontSize: 34,
              margin: '10px 0 8px',
            }}
          >
            {mode === 'signin' ? 'Sign in to PhotonicTag.' : 'Start your free workspace.'}
          </h1>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: 'var(--ink-3)' }}>
            {mode === 'signin' ? 'EU-hosted · eIDAS-signed · ESPR-ready.' : '14 days, no card. Bring your own EU eID.'}
          </p>

          {/* eID buttons */}
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              className="btn btn-lg"
              style={{ width: '100%', justifyContent: 'center', gap: 10 }}
              onClick={() => navigate('/onboarding')}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  background: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: 3,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                BP
              </span>
              Sign in with Buypass eID
            </button>
            <button className="btn btn-lg" style={{ width: '100%', justifyContent: 'center', gap: 10 }}>
              <Icon name="globe" size={15} />
              Continue with itsme
            </button>
            <button className="btn btn-lg" style={{ width: '100%', justifyContent: 'center', gap: 10 }}>
              <Icon name="lock" size={15} />
              Continue with SSO
            </button>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', margin: '22px 0 14px', gap: 10 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>OR EMAIL</Mono>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          </div>

          {/* Email/password form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              className="input"
              type="email"
              placeholder="you@company.eu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ height: 40, padding: '0 14px', fontSize: 14 }}
            />
            {mode === 'signup' && (
              <input
                className="input"
                placeholder="Workspace name"
                style={{ height: 40, padding: '0 14px', fontSize: 14 }}
              />
            )}
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ height: 40, padding: '0 14px', fontSize: 14 }}
            />

            {mode === 'signin' && (
              <div style={{ textAlign: 'right' }}>
                <a
                  href="#"
                  style={{ fontSize: 12.5, color: 'var(--ink-3)', textDecoration: 'underline' }}
                >
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-sage btn-lg"
              style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
            >
              {mode === 'signin' ? 'Sign in' : 'Continue'}
              <Icon name="arrowR" size={13} stroke="#000" />
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 12.5, color: 'var(--ink-3)' }}>
            {mode === 'signin' ? (
              <>
                New here?{' '}
                <Link to="/onboarding" style={{ color: 'var(--amber)', fontWeight: 500 }}>
                  Create workspace
                </Link>
              </>
            ) : (
              <>
                Have an account?{' '}
                <button
                  onClick={() => setMode('signin')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--amber)',
                    fontWeight: 500,
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: 12.5,
                  }}
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>

        {/* Footer */}
        <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>
          EU-hosted (Frankfurt · Stockholm) · ISO 27001 · GDPR · eIDAS-2 QTS
        </Mono>
      </div>

      {/* Right — dark marketing panel */}
      <div
        style={{
          background: 'var(--dark)',
          color: 'var(--dark-ink)',
          padding: '48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 70% 30%, rgba(74,107,74,0.25), transparent 60%)',
          }}
        />

        <div style={{ position: 'relative' }}>
          <Mono style={{ color: 'var(--amber)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            22,418 passports · live
          </Mono>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Sample passport card */}
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 10,
              padding: 18,
              color: 'var(--dark-ink)',
              maxWidth: 420,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--sage)' }} />
              <Mono style={{ color: 'var(--dark-ink-2)', fontSize: 10 }}>SCAN · DE-Berlin · 14:21</Mono>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Merino Crew · Ink · TX0448B</div>
            <Mono style={{ color: 'var(--dark-ink-3)', fontSize: 10, marginTop: 4, display: 'block' }}>
              Northfield Textiles · spun by Bremer Wolle GmbH (DE)
            </Mono>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              <span className="chip" style={{ background: 'rgba(255,223,0,0.15)', color: 'var(--yellow)', border: '1px solid rgba(255,223,0,0.3)' }}>
                eIDAS valid
              </span>
              <span className="chip" style={{ background: 'rgba(201,154,26,0.15)', color: '#C99A1A', border: '1px solid rgba(201,154,26,0.3)' }}>
                A− trust
              </span>
              <span className="chip" style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.12)' }}>
                96% PEF
              </span>
            </div>
          </div>

          <p
            style={{
              margin: '24px 0 0',
              fontSize: 18,
              lineHeight: 1.4,
              letterSpacing: '-0.015em',
              maxWidth: 420,
            }}
          >
            &ldquo;We moved 22 000 SKUs from PDF spec sheets to live, signed passports — in{' '}
            <strong>nine days</strong>.&rdquo;
          </p>
          <Mono
            style={{ color: 'var(--dark-ink-3)', display: 'block', marginTop: 12, fontSize: 10 }}
          >
            ELIN BREMER · NORTHFIELD TEXTILES
          </Mono>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1.1fr"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="background: var(--dark)"] {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
