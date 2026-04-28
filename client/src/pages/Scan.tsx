import { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const PASSPORT = {
  id: 'TX0448B',
  sku: 'NT-MC-INK-M',
  name: 'Merino Crew · Ink',
  brand: 'Northfield Textiles',
  trustGrade: 'A−',
  co2: '6.4 kg CO₂e',
  composition: '78% merino · 18% rPET · 4% elastane',
  origin: 'Italy',
  scans: '1,412',
  issued: '2026-04-19',
};

export default function ScanPage() {
  const [askOpen, setAskOpen] = useState(false);
  const [q, setQ] = useState('');
  const [answering, setAnswering] = useState(false);
  const [answer, setAnswer] = useState('');

  const askAI = () => {
    if (!q.trim()) return;
    setAnswering(true);
    setTimeout(() => {
      setAnswer('This passport covers a merino crew-neck in ink, made with 78% merino wool from Bremer Wolle GmbH (Austria), 18% recycled polyester, and 4% elastane. Carbon footprint is 6.4 kg CO₂e — 65% below category average. Signed by Buypass eIDAS and valid through 2027-09.');
      setAnswering(false);
    }, 1200);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', maxWidth: 480, margin: '0 auto', padding: '0 0 80px' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--line)', background: 'var(--bg-elev)', position: 'sticky', top: 0, zIndex: 10 }}>
        <BrandMark size={20} />
        <span style={{ fontFamily: 'var(--display)', fontSize: 14, fontWeight: 580, letterSpacing: '-0.025em' }}>photonictag</span>
        <span className="spacer" />
        <Mono style={{ fontSize: 10, color: 'var(--ink-4)' }}>VERIFIED ✓</Mono>
      </div>

      {/* Product hero */}
      <div style={{ background: 'var(--ink)', color: '#fff', padding: '28px 20px 24px' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <div style={{ width: 88, height: 88, borderRadius: 8, overflow: 'hidden', flexShrink: 0, background: '#2A2B22' }}>
            <img
              src="https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=176&h=176&fit=crop&auto=format"
              alt={PASSPORT.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%)' }}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <Mono style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>{PASSPORT.brand}</Mono>
            <h1 style={{ fontFamily: 'var(--display)', fontSize: 22, fontWeight: 620, letterSpacing: '-0.03em', margin: '0 0 8px', lineHeight: 1.1 }}>{PASSPORT.name}</h1>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ background: 'var(--yellow)', color: '#000', fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 4 }}>{PASSPORT.trustGrade}</span>
              <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--mono)', fontSize: 11, padding: '3px 8px', borderRadius: 4 }}>{PASSPORT.co2}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key facts */}
      <div style={{ background: 'var(--bg-elev)', margin: '12px 16px', borderRadius: 10, border: '1px solid var(--line)', overflow: 'hidden' }}>
        {[
          ['Composition', PASSPORT.composition],
          ['Origin', PASSPORT.origin + ' · last substantial transformation'],
          ['eIDAS', 'Buypass AS · valid through 2027-09'],
          ['Total scans', PASSPORT.scans],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', padding: '12px 16px', borderBottom: '1px solid var(--line-2)', gap: 12 }}>
            <Mono style={{ fontSize: 10, color: 'var(--ink-4)', width: 90, flexShrink: 0, paddingTop: 2 }}>{k.toUpperCase()}</Mono>
            <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{v}</span>
          </div>
        ))}
        <div style={{ padding: '12px 16px', display: 'flex', gap: 12 }}>
          <Mono style={{ fontSize: 10, color: 'var(--ink-4)', width: 90, flexShrink: 0, paddingTop: 2 }}>PASSPORT</Mono>
          <Mono style={{ fontSize: 11, color: 'var(--ink-3)' }}>{PASSPORT.id} · {PASSPORT.sku}</Mono>
        </div>
      </div>

      {/* AI ask input */}
      <div style={{ margin: '0 16px 12px' }}>
        <div style={{ background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px' }}>
            <Icon name="spark" size={16} stroke="var(--amber)" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && askAI()}
              placeholder="Ask anything about this product…"
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, fontFamily: 'var(--sans)' }}
            />
            <button onClick={askAI} style={{ background: 'var(--yellow)', border: 'none', borderRadius: 6, padding: '6px 10px', cursor: 'pointer' }}>
              <Icon name="arrowR" size={14} />
            </button>
          </div>
          {answering && (
            <div style={{ padding: '0 14px 14px', display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ink-4)', fontSize: 13 }}>
              <span style={{ width: 14, height: 14, border: '2px solid var(--line)', borderTopColor: 'var(--amber)', borderRadius: 99, animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
              Reading passport data…
            </div>
          )}
          {answer && !answering && (
            <div style={{ padding: '0 14px 14px', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>
              <Mono style={{ fontSize: 9, color: 'var(--amber)', display: 'block', marginBottom: 8, letterSpacing: '0.06em' }}>AI ANSWER · grounded in this passport</Mono>
              {answer}
            </div>
          )}
        </div>
      </div>

      {/* Suggested questions */}
      <div style={{ margin: '0 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {['Is this product sustainable?', 'Where was it made?', 'How do I care for this?', 'Can I recycle it?'].map(s => (
          <button key={s} onClick={() => { setQ(s); askAI(); }} style={{ background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 8, padding: '10px 14px', textAlign: 'left', fontSize: 13, color: 'var(--ink-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="spark" size={13} stroke="var(--amber)" />
            {s}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, background: 'var(--bg-elev)', borderTop: '1px solid var(--line)', padding: '12px 16px', display: 'flex', gap: 8 }}>
        <Link to={`/passport/demo`} style={{ flex: 1, background: 'var(--ink)', color: '#fff', borderRadius: 8, padding: '12px', textAlign: 'center', fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Icon name="doc" size={15} stroke="#fff" />
          Full passport
        </Link>
        <button style={{ background: 'var(--yellow)', border: '1px solid var(--gold-edge)', borderRadius: 8, padding: '12px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="qr" size={15} />
          Share
        </button>
      </div>
    </div>
  );
}
