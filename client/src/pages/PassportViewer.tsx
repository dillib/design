import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const SECTIONS = ['Identity', 'Materials', 'Journey', 'Carbon', 'Care', 'Ownership', 'End of life', 'Compliance'];

const COMPOSITION = [
  { mat: 'Merino wool', pct: 78, origin: 'Austria · Bremer Wolle GmbH' },
  { mat: 'rPET',        pct: 18, origin: 'DE · Recycled bottle-grade' },
  { mat: 'Elastane',    pct: 4,  origin: 'IT · Invista' },
];

const JOURNEY = [
  { role: 'Fibre', loc: 'Austria · Bremer Wolle GmbH',  date: '2025-09',  cert: 'GOTS' },
  { role: 'Spinning', loc: 'Italy · Tenuta Tessile',    date: '2025-11',  cert: 'OCS' },
  { role: 'Knitting', loc: 'Portugal · Malhas do Norte', date: '2026-01',  cert: 'ISO 9001' },
  { role: 'Assembly', loc: 'Italy · last transformation', date: '2026-02', cert: 'ESPR' },
];

const OWNERSHIP = [
  { date: '2026-04-19', event: 'Issued',       actor: 'Northfield Textiles', note: 'eIDAS signed · Buypass' },
  { date: '2026-04-22', event: 'Sold',          actor: 'End consumer',        note: 'retail scan' },
];

export default function PassportViewer() {
  const { id } = useParams<{ id: string }>();
  const [activeSection, setActiveSection] = useState('Identity');
  const [askOpen, setAskOpen] = useState(false);
  const [q, setQ] = useState('');
  const [aiState, setAiState] = useState<'idle'|'thinking'|'answer'>('idle');
  const [answer, setAnswer] = useState('');

  const ask = () => {
    if (!q.trim()) return;
    setAiState('thinking');
    setTimeout(() => {
      setAnswer('This garment is made from 78% merino wool from Bremer Wolle GmbH in Austria, certified GOTS. Carbon footprint is 6.4 kg CO₂e — 65% below the category average of 18.2 kg. The eIDAS signature from Buypass AS is valid through 2027-09.');
      setAiState('answer');
    }, 1100);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: 'var(--sans)' }}>

      {/* Sticky nav */}
      <div style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(250,250,247,0.92)', backdropFilter: 'saturate(140%) blur(12px)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/"><BrandMark size={18} /></Link>
          <span className="spacer" />
          <div style={{ display: 'flex', gap: 4, overflowX: 'auto' }}>
            {SECTIONS.map(s => (
              <button key={s} onClick={() => setActiveSection(s)} style={{ padding: '4px 10px', borderRadius: 99, border: 'none', background: activeSection === s ? 'var(--ink)' : 'transparent', color: activeSection === s ? '#fff' : 'var(--ink-3)', fontSize: 12, fontFamily: 'var(--sans)', cursor: 'pointer', whiteSpace: 'nowrap' }}>{s}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 0 160px' }}>

        {/* Hero */}
        <div style={{ background: 'var(--ink)', color: '#fff', padding: '32px 20px 28px' }}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
            <div style={{ width: 96, height: 96, borderRadius: 10, overflow: 'hidden', background: '#2A2B22', flexShrink: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=192&h=192&fit=crop&auto=format"
                alt="Merino Crew · Ink"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            <div>
              <Mono style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>Northfield Textiles</Mono>
              <h1 style={{ fontFamily: 'var(--display)', fontSize: 26, fontWeight: 620, letterSpacing: '-0.03em', margin: '0 0 10px', lineHeight: 1.1 }}>Merino Crew · Ink</h1>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ background: 'var(--yellow)', color: '#000', fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 4 }}>A−</span>
                <span style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--mono)', fontSize: 11, padding: '3px 8px', borderRadius: 4 }}>6.4 kg CO₂e</span>
                <span style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--mono)', fontSize: 11, padding: '3px 8px', borderRadius: 4 }}>eIDAS ✓</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20, padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', gap: 12 }}>
            <Mono style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Passport ID</Mono>
            <Mono style={{ fontSize: 11, color: '#fff' }}>TX0448B · NT-MC-INK-M</Mono>
            <span className="spacer" />
            <Mono style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)' }}>2026-04-19</Mono>
          </div>
        </div>

        {/* Materials */}
        <div style={{ margin: '16px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="leaf" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Materials composition</span>
          </div>
          {COMPOSITION.map(c => (
            <div key={c.mat} style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{c.mat}</span>
                <Mono style={{ fontSize: 13, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{c.pct}%</Mono>
              </div>
              <div style={{ height: 4, background: 'var(--bg-sunk)', borderRadius: 2, marginBottom: 6 }}>
                <div style={{ height: '100%', width: `${c.pct}%`, background: 'var(--ink)', borderRadius: 2 }} />
              </div>
              <Mono style={{ fontSize: 10, color: 'var(--ink-4)' }}>{c.origin}</Mono>
            </div>
          ))}
        </div>

        {/* Supply chain journey */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="truck" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Supply chain journey</span>
          </div>
          <div style={{ padding: '16px 18px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 26, top: 28, bottom: 28, width: 1, background: 'var(--line)' }} />
            {JOURNEY.map((j, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, marginBottom: i < JOURNEY.length - 1 ? 20 : 0, position: 'relative' }}>
                <div style={{ width: 16, height: 16, borderRadius: 99, background: i === JOURNEY.length - 1 ? 'var(--ink)' : 'var(--yellow)', border: '2px solid var(--ink)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{j.role}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{j.loc}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 5 }}>
                    <span className="chip" style={{ fontSize: 9 }}>{j.date}</span>
                    <span className="chip chip-sage" style={{ fontSize: 9 }}>{j.cert}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carbon footprint */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="leaf" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Carbon footprint</span>
            <span className="spacer" />
            <span className="chip chip-ok" style={{ fontSize: 9 }}>65% below avg</span>
          </div>
          <div style={{ padding: '18px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: 'var(--display)', fontSize: 40, fontWeight: 620, letterSpacing: '-0.04em', lineHeight: 1 }}>6.4</span>
              <Mono style={{ fontSize: 13, color: 'var(--ink-3)' }}>kg CO₂e · per unit</Mono>
            </div>
            <Mono style={{ fontSize: 10, color: 'var(--ink-4)', display: 'block', marginTop: 6 }}>Category avg: 18.2 kg CO₂e · Methodology: PEF EN 15804</Mono>
            <div style={{ height: 6, background: 'var(--bg-sunk)', borderRadius: 3, marginTop: 14 }}>
              <div style={{ height: '100%', width: '35%', background: 'var(--ok-line)', borderRadius: 3 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <Mono style={{ fontSize: 9, color: 'var(--ink-4)' }}>0 kg</Mono>
              <Mono style={{ fontSize: 9, color: 'var(--ink-4)' }}>18.2 kg avg</Mono>
            </div>
          </div>
        </div>

        {/* Care instructions */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="refresh" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Care & repair</span>
          </div>
          <div style={{ padding: '16px 18px', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['30°C gentle', 'No tumble dry', 'Dry flat', 'Wool wash only', 'Iron low heat'].map(c => (
              <span key={c} style={{ padding: '6px 10px', background: 'var(--bg-sunk)', borderRadius: 6, fontSize: 12, color: 'var(--ink-2)' }}>{c}</span>
            ))}
          </div>
          <div style={{ padding: '0 18px 16px' }}>
            <Mono style={{ fontSize: 10, color: 'var(--ink-4)' }}>Authorised repair partner: Northfield Care Network · find nearest at n-textiles.com/repair</Mono>
          </div>
        </div>

        {/* Ownership log */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="user" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Ownership log</span>
          </div>
          {OWNERSHIP.map((o, i) => (
            <div key={i} style={{ padding: '12px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', gap: 12 }}>
              <Mono style={{ fontSize: 10, color: 'var(--ink-4)', width: 76, flexShrink: 0 }}>{o.date}</Mono>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{o.event}</div>
                <Mono style={{ fontSize: 10, color: 'var(--ink-4)' }}>{o.actor} · {o.note}</Mono>
              </div>
            </div>
          ))}
          <div style={{ padding: '12px 18px' }}>
            <button style={{ width: '100%', padding: '10px', background: 'var(--yellow)', border: '1px solid var(--gold-edge)', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--sans)' }}>Register ownership</button>
          </div>
        </div>

        {/* End of life */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="recycle" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>End of life</span>
          </div>
          <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Accepted in wool recycling programmes', 'Separate rPET components before recycling', 'Take-back: 22 partner collection points in SE/DE/NL', 'Not suitable for general textile bins'].map(i => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13, color: 'var(--ink-2)' }}>
                <Icon name="check" size={13} stroke="var(--ok-line)" strokeWidth={2} style={{ marginTop: 2, flexShrink: 0 }} />
                {i}
              </div>
            ))}
          </div>
        </div>

        {/* Compliance block */}
        <div style={{ margin: '12px 16px 0', background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="shield" size={14} stroke="var(--ink-3)" />
            <span style={{ fontSize: 14, fontWeight: 540, letterSpacing: '-0.012em' }}>Compliance & signature</span>
          </div>
          <div style={{ padding: '16px 18px' }}>
            {[
              ['Regulation', 'ESPR 2024/1781'],
              ['eIDAS signature', 'Buypass AS · QES · valid 2027-09'],
              ['Hash (sha256)', '3f7a8b91...c4d2'],
              ['Issued', '2026-04-19 14:22 CET'],
              ['Trust grade', 'A− · P92 vs. category'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', padding: '10px 0', borderBottom: '1px solid var(--line-2)', gap: 12 }}>
                <Mono style={{ fontSize: 10, color: 'var(--ink-4)', width: 110, flexShrink: 0, paddingTop: 2 }}>{k.toUpperCase()}</Mono>
                <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ask AI overlay */}
      {askOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(14,15,8,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end' }}>
          <div style={{ width: '100%', maxWidth: 520, margin: '0 auto', background: 'var(--bg-elev)', borderRadius: '16px 16px 0 0', padding: '20px 20px 40px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Icon name="spark" size={16} stroke="var(--amber)" />
              <span style={{ fontWeight: 540, fontSize: 15 }}>Ask this passport</span>
              <span className="spacer" />
              <button onClick={() => { setAskOpen(false); setAiState('idle'); setAnswer(''); }} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--ink-3)' }}>×</button>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && ask()} placeholder="Ask anything about this product…" style={{ flex: 1, padding: '10px 12px', border: '1px solid var(--line)', borderRadius: 8, fontSize: 14, fontFamily: 'var(--sans)', outline: 'none' }} autoFocus />
              <button onClick={ask} style={{ background: 'var(--yellow)', border: 'none', borderRadius: 8, padding: '10px 14px', cursor: 'pointer' }}>
                <Icon name="arrowR" size={15} />
              </button>
            </div>
            {aiState === 'thinking' && (
              <div style={{ marginTop: 14, display: 'flex', gap: 8, color: 'var(--ink-4)', fontSize: 13 }}>
                <span style={{ width: 14, height: 14, border: '2px solid var(--line)', borderTopColor: 'var(--amber)', borderRadius: 99, animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                Reading passport…
              </div>
            )}
            {aiState === 'answer' && answer && (
              <div style={{ marginTop: 14 }}>
                <Mono style={{ fontSize: 9, color: 'var(--amber)', display: 'block', marginBottom: 8, letterSpacing: '0.06em' }}>AI ANSWER · grounded in this passport</Mono>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)', margin: 0 }}>{answer}</p>
              </div>
            )}
            {aiState === 'idle' && (
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {['What is this made from?', 'Is it sustainable?', 'How do I care for it?', 'Can I return it for recycling?'].map(s => (
                  <button key={s} onClick={() => { setQ(s); ask(); }} style={{ background: 'var(--bg-sunk)', border: '1px solid var(--line)', borderRadius: 8, padding: '9px 12px', textAlign: 'left', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--sans)' }}>
                    <Icon name="spark" size={12} stroke="var(--amber)" />{s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fixed bottom bar */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 520, background: 'var(--bg-elev)', borderTop: '1px solid var(--line)', padding: '12px 16px', display: 'flex', gap: 8, zIndex: 30 }}>
        <button onClick={() => setAskOpen(true)} style={{ flex: 1, background: 'var(--yellow)', border: '1px solid var(--gold-edge)', borderRadius: 8, padding: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14, fontWeight: 500, fontFamily: 'var(--sans)' }}>
          <Icon name="spark" size={15} stroke="var(--ink)" />Ask this passport
        </button>
        <button style={{ background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 8, padding: '12px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontFamily: 'var(--sans)' }}>
          <Icon name="qr" size={15} />Share
        </button>
        <button style={{ background: 'var(--bg-elev)', border: '1px solid var(--line)', borderRadius: 8, padding: '12px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontFamily: 'var(--sans)' }}>
          <Icon name="download" size={15} />PDF
        </button>
      </div>
    </div>
  );
}
