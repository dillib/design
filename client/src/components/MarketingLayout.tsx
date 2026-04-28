import { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import Icon from './Icon';
import Mono from './Mono';

interface MarketingNavProps {
  active?: string;
  dark?: boolean;
}

export function MarketingNav({ active, dark = false }: MarketingNavProps) {
  const [open, setOpen] = useState(false);
  const items: [string, string][] = [
    ['Product', '/'],
    ['Regulations', '/regulations'],
    ['Pricing', '/pricing'],
    ['Developers', '/developers'],
  ];
  const fg  = dark ? 'var(--dark-ink)'   : 'var(--ink)';
  const fg2 = dark ? 'var(--dark-ink-2)' : 'var(--ink-3)';
  const line = dark ? 'var(--dark-line)'  : 'var(--line)';

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: dark ? 'rgba(14,15,8,0.78)' : 'rgba(250,250,247,0.78)', backdropFilter: 'saturate(140%) blur(10px)', borderBottom: '1px solid ' + line }}>
      <div style={{ maxWidth: 'var(--w-page)', margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 32, color: fg }}>
        <Link to="/" className="row" style={{ gap: 8, color: fg }}>
          <BrandMark size={22} color={dark ? 'var(--bg-elev)' : 'var(--ink)'} />
          <span style={{ fontFamily: 'var(--display)', fontSize: 15, fontWeight: 580, letterSpacing: '-0.025em' }}>photonictag</span>
        </Link>
        <nav className="m-hide" style={{ display: 'flex', gap: 4 }}>
          {items.map(([l, h]) => (
            <Link key={l} to={h} style={{ padding: '6px 12px', borderRadius: 6, fontSize: 13, color: active === l ? fg : fg2, fontWeight: active === l ? 500 : 400, textDecoration: 'none' }}>{l}</Link>
          ))}
        </nav>
        <span className="spacer" />
        <Link to="/login" className="m-hide" style={{ padding: '6px 12px', fontSize: 13, color: fg2 }}>Sign in</Link>
        <Link to="/onboarding" className="btn btn-sage btn-sm m-hide" style={{ height: 30 }}>
          Start free <Icon name="arrowR" size={12} />
        </Link>
        <button className="m-show btn btn-ghost btn-sm" onClick={() => setOpen(o => !o)} style={{ display: 'none', padding: 6 }}>
          <Icon name="menu" size={16} />
        </button>
      </div>
      {open && (
        <div className="m-show" style={{ display: 'none', padding: '8px 24px 16px', borderTop: '1px solid ' + line, flexDirection: 'column' }}>
          {items.map(([l, h]) => (
            <Link key={l} to={h} style={{ display: 'block', padding: '10px 0', borderBottom: '1px solid ' + line, color: fg }}>{l}</Link>
          ))}
          <Link to="/login" style={{ display: 'block', padding: '10px 0', color: fg2 }}>Sign in</Link>
          <Link to="/onboarding" className="btn btn-sage" style={{ marginTop: 10 }}>Start free</Link>
        </div>
      )}
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', padding: '48px 24px 32px', background: 'var(--bg-sunk)' }}>
      <div style={{ maxWidth: 'var(--w-page)', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 32, alignItems: 'flex-start' }}>
        <div>
          <div className="row" style={{ gap: 8 }}>
            <BrandMark size={20} />
            <span style={{ fontFamily: 'var(--display)', fontSize: 14, fontWeight: 580, letterSpacing: '-0.025em' }}>photonictag</span>
          </div>
          <p className="small" style={{ margin: '12px 0 0', maxWidth: '34ch', color: 'var(--ink-3)' }}>
            Digital Product Passports for global compliance. Hosted globally, eIDAS-signed, ESPR-ready.
          </p>
          <Mono style={{ color: 'var(--ink-4)', display: 'block', marginTop: 18, fontSize: 10 }}>© 2026 PhotonicTag AB · Stockholm</Mono>
        </div>
        {([
          ['Product', [['Catalog', '/app/catalog'], ['Editor', '/app/editor'], ['Public viewer', '/passport/demo'], ['Scan landing', '/scan']]],
          ['Resources', [['Regulations', '/regulations'], ['Pricing', '/pricing'], ['Developers', '/developers']]],
          ['Company', [['About', '#'], ['Customers', '#'], ['Trust & security', '#']]],
          ['Sign in', [['Sign in', '/login'], ['Start free', '/onboarding'], ['Status · 100%', '#']]],
        ] as [string, [string, string][]][]).map(([h, arr]) => (
          <div key={h}>
            <Mono style={{ color: 'var(--ink-4)', display: 'block', marginBottom: 12, fontSize: 10 }}>{h.toUpperCase()}</Mono>
            {arr.map(([l, href]) => (
              <Link key={l} to={href} style={{ display: 'block', padding: '5px 0', fontSize: 13, color: 'var(--ink-2)' }}>{l}</Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}

interface MarketingLayoutProps {
  children: React.ReactNode;
  active?: string;
  dark?: boolean;
}

export default function MarketingLayout({ children, active, dark }: MarketingLayoutProps) {
  return (
    <>
      <MarketingNav active={active} dark={dark} />
      {children}
      <MarketingFooter />
    </>
  );
}
