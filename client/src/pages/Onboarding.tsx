import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import Mono from '../components/Mono';

const STEPS = [
  { id: 'account', label: 'Account' },
  { id: 'eidas', label: 'eID' },
  { id: 'import', label: 'Products' },
  { id: 'regulations', label: 'Regulations' },
  { id: 'team', label: 'Team' },
];

const REGULATIONS = [
  { id: 'espr', label: 'ESPR', sub: 'Ecodesign Sustainable Products Regulation', deadline: '2027-07-01' },
  { id: 'battery', label: 'Battery Regulation', sub: 'EU 2023/1542 — Digital battery passport', deadline: '2027-02-18' },
  { id: 'csrd', label: 'CSRD', sub: 'Corporate Sustainability Reporting Directive', deadline: '2025-01-01' },
  { id: 'scip', label: 'SCIP / REACH', sub: 'SVHC substances of very high concern', deadline: 'ongoing' },
  { id: 'cbam', label: 'CBAM', sub: 'Carbon Border Adjustment Mechanism', deadline: '2026-01-01' },
  { id: 'deforestation', label: 'EUDR', sub: 'Deforestation Regulation', deadline: '2025-12-30' },
];

const INVITE_ROLES = ['owner', 'editor', 'reviewer', 'viewer'];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  // Step 1 — Account
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [orgType, setOrgType] = useState('manufacturer');

  // Step 2 — eIDAS
  const [eidasConnected, setEidasConnected] = useState(false);

  // Step 3 — Import
  const [importMode, setImportMode] = useState<'csv' | 'manual' | null>(null);
  const [dragging, setDragging] = useState(false);

  // Step 4 — Regulations
  const [regs, setRegs] = useState<Record<string, boolean>>({ espr: true, battery: false, csrd: false, scip: true, cbam: false, deforestation: false });

  // Step 5 — Team
  const [invites, setInvites] = useState([
    { name: '', email: '', role: 'editor' },
    { name: '', email: '', role: 'reviewer' },
  ]);

  const next = () => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      navigate('/app/dashboard');
    }
  };

  const back = () => setStep((s) => s - 1);

  const toggleReg = (id: string) => setRegs((r) => ({ ...r, [id]: !r[id] }));

  const addInvite = () => setInvites((inv) => [...inv, { name: '', email: '', role: 'editor' }]);

  const updateInvite = (i: number, field: string, val: string) => {
    setInvites((inv) => inv.map((row, idx) => idx === i ? { ...row, [field]: val } : row));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Header with step progress */}
      <header
        style={{
          padding: '18px 24px',
          borderBottom: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          background: 'var(--bg-elev)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BrandMark size={20} />
          <span
            style={{
              fontFamily: 'var(--display)',
              fontSize: 14,
              fontWeight: 580,
              letterSpacing: '-0.025em',
            }}
          >
            photonictag
          </span>
        </Link>

        <div style={{ flex: 1 }} />

        {/* Step indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                onClick={() => i < step && setStep(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 22,
                  height: 22,
                  borderRadius: 99,
                  background: i < step ? 'var(--sage)' : i === step ? 'var(--ink)' : 'var(--bg-sunk)',
                  color: i <= step ? (i < step ? '#000' : '#fff') : 'var(--ink-4)',
                  fontSize: 10,
                  fontWeight: 600,
                  fontFamily: 'var(--mono)',
                  border: 'none',
                  cursor: i < step ? 'pointer' : 'default',
                  flexShrink: 0,
                }}
              >
                {i < step ? '✓' : i + 1}
              </button>
              <span
                className="m-hide"
                style={{
                  fontSize: 12,
                  color: i === step ? 'var(--ink)' : 'var(--ink-4)',
                  fontWeight: i === step ? 500 : 400,
                }}
              >
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <span style={{ width: 24, height: 1, background: 'var(--line)', flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />
        <Link to="/login" style={{ fontSize: 12.5, color: 'var(--ink-4)' }}>
          Save &amp; exit
        </Link>
      </header>

      {/* Main content */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div style={{ maxWidth: 560, width: '100%' }}>
          {/* Step 1 — Account */}
          {step === 0 && (
            <>
              <Mono
                style={{
                  color: 'var(--ink-4)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                STEP 01 · Account
              </Mono>
              <h1
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.04,
                  fontSize: 32,
                  margin: '10px 0 8px',
                }}
              >
                Create your account.
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                Your workspace is your company&apos;s home for all Digital Product Passports.
              </p>

              <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <Mono
                    style={{ color: 'var(--ink-3)', fontSize: 11, display: 'block', marginBottom: 6 }}
                  >
                    FULL NAME
                  </Mono>
                  <input
                    className="input"
                    placeholder="Your full name"
                    style={{ height: 40, fontSize: 14 }}
                  />
                </div>
                <div>
                  <Mono
                    style={{ color: 'var(--ink-3)', fontSize: 11, display: 'block', marginBottom: 6 }}
                  >
                    WORK EMAIL
                  </Mono>
                  <input
                    className="input"
                    type="email"
                    placeholder="you@company.eu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ height: 40, fontSize: 14 }}
                  />
                </div>
                <div>
                  <Mono
                    style={{ color: 'var(--ink-3)', fontSize: 11, display: 'block', marginBottom: 6 }}
                  >
                    ORGANISATION NAME
                  </Mono>
                  <input
                    className="input"
                    placeholder="Northfield Textiles AB"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    style={{ height: 40, fontSize: 14 }}
                  />
                </div>
                <div>
                  <Mono
                    style={{ color: 'var(--ink-3)', fontSize: 11, display: 'block', marginBottom: 6 }}
                  >
                    ORGANISATION TYPE
                  </Mono>
                  <select
                    className="input"
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    style={{ height: 40, fontSize: 14 }}
                  >
                    <option value="manufacturer">Manufacturer / Brand</option>
                    <option value="supplier">Supplier / Sub-contractor</option>
                    <option value="retailer">Retailer</option>
                    <option value="recycler">Recycler / End-of-life</option>
                    <option value="auditor">Auditor / Certification body</option>
                  </select>
                </div>
                <div>
                  <Mono
                    style={{ color: 'var(--ink-3)', fontSize: 11, display: 'block', marginBottom: 6 }}
                  >
                    HEADQUARTERS COUNTRY
                  </Mono>
                  <select className="input" defaultValue="SE" style={{ height: 40, fontSize: 14 }}>
                    <option value="SE">Sweden · SE</option>
                    <option value="DE">Germany · DE</option>
                    <option value="FR">France · FR</option>
                    <option value="IT">Italy · IT</option>
                    <option value="NL">Netherlands · NL</option>
                    <option value="NO">Norway · NO</option>
                    <option value="DK">Denmark · DK</option>
                    <option value="FI">Finland · FI</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Step 2 — Connect Buypass eIDAS */}
          {step === 1 && (
            <>
              <Mono
                style={{
                  color: 'var(--ink-4)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                STEP 02 · eIDAS Identity
              </Mono>
              <h1
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.04,
                  fontSize: 32,
                  margin: '10px 0 8px',
                }}
              >
                Connect Buypass eID.
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                eIDAS Qualified Electronic Signatures are required to issue legally valid Digital Product Passports under ESPR.
              </p>

              {!eidasConnected ? (
                <div style={{ marginTop: 28 }}>
                  {/* Flow diagram */}
                  <div
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: 10,
                      overflow: 'hidden',
                      marginBottom: 20,
                    }}
                  >
                    {[
                      { step: '01', title: 'Open Buypass app', sub: 'Available on iOS and Android. Must be linked to your national eID.' },
                      { step: '02', title: 'Scan QR or tap link', sub: 'PhotonicTag requests identity confirmation via Buypass OpenID Connect.' },
                      { step: '03', title: 'Approve in app', sub: 'Your identity is confirmed with a Qualified Electronic Signature (QES).' },
                      { step: '04', title: 'Done — passport signing unlocked', sub: 'All passports you issue carry your eIDAS-verified organisation identity.' },
                    ].map((row, i, arr) => (
                      <div
                        key={row.step}
                        style={{
                          display: 'flex',
                          gap: 14,
                          padding: '14px 16px',
                          borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none',
                          background: 'var(--bg-elev)',
                        }}
                      >
                        <Mono
                          style={{
                            color: 'var(--ink-4)',
                            fontSize: 10,
                            paddingTop: 2,
                            flexShrink: 0,
                            width: 20,
                          }}
                        >
                          {row.step}
                        </Mono>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 500 }}>{row.title}</div>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{row.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mock QR placeholder */}
                  <div
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: 10,
                      padding: 24,
                      textAlign: 'center',
                      background: 'var(--bg-elev)',
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 120,
                        height: 120,
                        background: 'var(--bg-sunk)',
                        margin: '0 auto 14px',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--line)',
                      }}
                    >
                      <Icon name="qr" size={64} stroke="var(--ink-3)" />
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                      Scan with Buypass app
                    </div>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>
                      pt-auth:0xa1f3c2d8…448b · expires in 4:58
                    </Mono>
                  </div>

                  <button
                    className="btn btn-lg"
                    style={{ width: '100%', justifyContent: 'center', gap: 10 }}
                    onClick={() => setEidasConnected(true)}
                  >
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        background: 'var(--sage)',
                        borderRadius: 3,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      BP
                    </span>
                    Simulate Buypass approval
                  </button>
                </div>
              ) : (
                <div style={{ marginTop: 28 }}>
                  <div
                    style={{
                      background: 'var(--sage-faint)',
                      border: '1px solid var(--gold-edge)',
                      borderRadius: 10,
                      padding: 20,
                      display: 'flex',
                      gap: 14,
                      alignItems: 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        background: 'var(--sage)',
                        borderRadius: 99,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon name="check" size={18} stroke="#000" strokeWidth={2.5} />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>eIDAS identity verified</div>
                      <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4 }}>
                        Northfield Textiles AB · SE556789-1234 · Qualified Electronic Signature active
                      </div>
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10, display: 'block', marginTop: 6 }}>
                        Issued by Buypass AS · Norway · Valid until 2030-04-27
                      </Mono>
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 14,
                      padding: '12px 16px',
                      background: 'var(--bg-elev)',
                      border: '1px solid var(--line)',
                      borderRadius: 8,
                    }}
                  >
                    <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                      All passports issued from this workspace will carry the Buypass QES seal.
                      Regulators and consumers can verify the signature at any time at{' '}
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>verify.photonictag.eu</span>.
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Step 3 — Import products */}
          {step === 2 && (
            <>
              <Mono
                style={{
                  color: 'var(--ink-4)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                STEP 03 · Import Products
              </Mono>
              <h1
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.04,
                  fontSize: 32,
                  margin: '10px 0 8px',
                }}
              >
                Import your first products.
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                Upload a CSV, connect a data source, or enter products manually. You can add more later.
              </p>

              {/* Mode selector */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 24 }}>
                {[
                  { id: 'csv', icon: 'doc', title: 'Upload CSV / Excel', sub: '22k passports in 90 seconds' },
                  { id: 'manual', icon: 'plus', title: 'Enter manually', sub: 'Start with a single SKU' },
                  { id: 'plm', icon: 'factory', title: 'Connect PLM', sub: 'Centric, Infor, Teamcenter' },
                  { id: 'api', icon: 'link', title: 'Custom API', sub: 'Schema-driven mapping' },
                ].map(({ id, icon, title, sub }) => (
                  <button
                    key={id}
                    onClick={() => setImportMode(id as 'csv' | 'manual')}
                    style={{
                      padding: 14,
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 10,
                      border: `1px solid ${importMode === id ? 'var(--ink)' : 'var(--line)'}`,
                      background: importMode === id ? 'var(--sage-faint)' : 'var(--bg-elev)',
                    }}
                  >
                    <Icon name={icon} size={18} stroke={importMode === id ? 'var(--amber)' : 'var(--ink-3)'} />
                    <div style={{ fontSize: 13.5, fontWeight: 500, marginTop: 8 }}>{title}</div>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10, marginTop: 2 }}>{sub}</Mono>
                  </button>
                ))}
              </div>

              {/* CSV drop zone */}
              {importMode === 'csv' && (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => { e.preventDefault(); setDragging(false); }}
                  style={{
                    marginTop: 16,
                    border: `2px dashed ${dragging ? 'var(--ink)' : 'var(--line)'}`,
                    borderRadius: 10,
                    padding: 32,
                    textAlign: 'center',
                    background: dragging ? 'var(--sage-faint)' : 'var(--bg-sunk)',
                    transition: 'all 140ms',
                  }}
                >
                  <Icon name="doc" size={28} stroke="var(--ink-3)" style={{ margin: '0 auto 10px' }} />
                  <div style={{ fontSize: 14, fontWeight: 500 }}>Drop CSV or Excel here</div>
                  <p style={{ fontSize: 12.5, color: 'var(--ink-3)', margin: '4px 0 12px' }}>
                    .csv, .xlsx, .xls · or paste any column headers
                  </p>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '7px 12px',
                      borderRadius: 6,
                      border: '1px solid var(--line)',
                      background: 'var(--bg-elev)',
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    <Icon name="doc" size={13} /> Browse files
                    <input type="file" accept=".csv,.xlsx,.xls" style={{ display: 'none' }} />
                  </label>
                  <div style={{ marginTop: 12 }}>
                    <a
                      href="#"
                      style={{ fontSize: 12, color: 'var(--amber)', textDecoration: 'underline' }}
                    >
                      Download template CSV
                    </a>
                  </div>
                </div>
              )}

              {/* Manual entry */}
              {importMode === 'manual' && (
                <div
                  style={{
                    marginTop: 16,
                    border: '1px solid var(--line)',
                    borderRadius: 10,
                    overflow: 'hidden',
                  }}
                >
                  {[
                    { label: 'PRODUCT NAME', placeholder: 'e.g. Merino Crew · Ink', type: 'text' },
                    { label: 'SKU / EAN / GTIN', placeholder: 'e.g. NT-MC-INK-M or 4006381333931', type: 'text' },
                    { label: 'MATERIAL COMPOSITION', placeholder: 'e.g. 78% merino wool, 18% recycled PET', type: 'text' },
                    { label: 'MANUFACTURER', placeholder: 'e.g. Têxteis Barcelos Lda, Portugal', type: 'text' },
                  ].map((field, i, arr) => (
                    <div
                      key={field.label}
                      style={{
                        padding: '12px 16px',
                        borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none',
                        background: 'var(--bg-elev)',
                      }}
                    >
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10, display: 'block', marginBottom: 4 }}>
                        {field.label}
                      </Mono>
                      <input
                        className="input"
                        type={field.type}
                        placeholder={field.placeholder}
                        style={{ height: 36, fontSize: 13 }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Step 4 — Regulations */}
          {step === 3 && (
            <>
              <Mono
                style={{
                  color: 'var(--ink-4)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                STEP 04 · Regulations
              </Mono>
              <h1
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.04,
                  fontSize: 32,
                  margin: '10px 0 8px',
                }}
              >
                Configure compliance scope.
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                We&apos;ll preload the right data fields, AI prompts, and validation rules for your obligations.
              </p>

              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {REGULATIONS.map((reg) => (
                  <label
                    key={reg.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '14px 16px',
                      border: `1px solid ${regs[reg.id] ? 'var(--ink)' : 'var(--line)'}`,
                      borderRadius: 10,
                      background: regs[reg.id] ? 'var(--sage-faint)' : 'var(--bg-elev)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={!!regs[reg.id]}
                      onChange={() => toggleReg(reg.id)}
                      style={{ accentColor: 'var(--amber)', width: 16, height: 16, flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{reg.label}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{reg.sub}</div>
                    </div>
                    <Mono
                      style={{
                        fontSize: 10,
                        color: 'var(--ink-4)',
                        background: 'var(--bg-sunk)',
                        padding: '2px 6px',
                        borderRadius: 4,
                        flexShrink: 0,
                      }}
                    >
                      {reg.deadline}
                    </Mono>
                  </label>
                ))}
              </div>

              {Object.values(regs).filter(Boolean).length > 0 && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '12px 16px',
                    background: 'var(--bg-elev)',
                    border: '1px solid var(--line)',
                    borderRadius: 8,
                    fontSize: 13,
                    color: 'var(--ink-3)',
                  }}
                >
                  <Icon name="check" size={13} stroke="var(--amber)" style={{ display: 'inline', marginRight: 6 }} />
                  {Object.values(regs).filter(Boolean).length} regulation{Object.values(regs).filter(Boolean).length !== 1 ? 's' : ''} selected — we&apos;ll configure your workspace fields accordingly.
                </div>
              )}
            </>
          )}

          {/* Step 5 — Invite team */}
          {step === 4 && (
            <>
              <Mono
                style={{
                  color: 'var(--ink-4)',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                STEP 05 · Team
              </Mono>
              <h1
                style={{
                  fontFamily: 'var(--display)',
                  fontWeight: 600,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.04,
                  fontSize: 32,
                  margin: '10px 0 8px',
                }}
              >
                Invite your team.
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                Editors can create and publish passports. Reviewers can comment. Viewers read-only.
                You can invite suppliers separately from the supplier portal.
              </p>

              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {invites.map((inv, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8 }}>
                    <input
                      className="input"
                      value={inv.name}
                      onChange={(e) => updateInvite(i, 'name', e.target.value)}
                      placeholder="Full name"
                      style={{ height: 38, flex: '1.2' }}
                    />
                    <input
                      className="input"
                      value={inv.email}
                      onChange={(e) => updateInvite(i, 'email', e.target.value)}
                      placeholder="email@company.eu"
                      style={{ height: 38, flex: 2 }}
                    />
                    <select
                      className="input"
                      value={inv.role}
                      onChange={(e) => updateInvite(i, 'role', e.target.value)}
                      style={{ height: 38, width: 110, flexShrink: 0 }}
                    >
                      {INVITE_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}

                <button
                  className="btn btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  onClick={addInvite}
                >
                  <Icon name="plus" size={11} /> Add another
                </button>
              </div>

              <div
                style={{
                  marginTop: 20,
                  padding: '14px 16px',
                  background: 'var(--bg-elev)',
                  border: '1px solid var(--line)',
                  borderRadius: 8,
                }}
              >
                <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 4 }}>
                  Supplier access
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                  Suppliers receive a separate invite to the supplier portal where they can update their tier data directly, without seeing your full workspace.
                </div>
                <button
                  className="btn btn-sm"
                  style={{ marginTop: 10 }}
                >
                  <Icon name="link" size={12} /> Generate supplier invite link
                </button>
              </div>
            </>
          )}

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 32, gap: 8 }}>
            {step > 0 && (
              <button className="btn" onClick={back} style={{ gap: 6 }}>
                <Icon name="arrowL" size={12} /> Back
              </button>
            )}
            <div style={{ flex: 1 }} />
            <button className="btn btn-ghost btn-sm" onClick={next}>
              Skip for now
            </button>
            <button className="btn btn-sage btn-lg" onClick={next} style={{ gap: 8 }}>
              {step === STEPS.length - 1 ? 'Open dashboard' : 'Continue'}
              <Icon name="arrowR" size={13} stroke="#000" />
            </button>
          </div>
        </div>
      </main>

      <style>{`@media (max-width: 760px) { .m-hide { display: none !important; } }`}</style>
    </div>
  );
}
