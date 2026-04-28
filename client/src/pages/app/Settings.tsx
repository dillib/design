import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

const SECTIONS = ['Workspace', 'Team & roles', 'Billing', 'Branding', 'AI & automation', 'Compliance', 'Security', 'Notifications'];

const TEAM = [
  { name: 'Elin Bremer',     email: 'elin@northfield.se',  role: 'Owner',            status: 'active',  last: 'today' },
  { name: 'Karl Olsen',      email: 'karl@northfield.se',  role: 'Editor',           status: 'active',  last: 'today' },
  { name: 'Mira Salonen',    email: 'mira@northfield.se',  role: 'Reviewer',         status: 'active',  last: '3h ago' },
  { name: 'Tomas Lindqvist', email: 'tomas@northfield.se', role: 'Editor',           status: 'invited', last: '—' },
  { name: 'Andrea Conti',    email: 'andrea@tenuta.it',    role: 'Supplier · external', status: 'active', last: '9d' },
];

const WORKSPACE_FIELDS = [
  ['Workspace name',   'Northfield Textiles AB'],
  ['Subdomain',        'northfield.photonictag.app'],
  ['Custom domain',    'passport.northfield.se · TLS verified'],
  ['Default language', 'English (en-GB)'],
  ['Time zone',        'Europe/Stockholm'],
];

const AI_FEATURES = [
  { label: 'Auto-fill draft passports',    desc: 'Reads spec sheets, websites, POs',        value: 'aggressive' },
  { label: 'Translate published passports', desc: '24 EU languages, on publish',             value: 'enabled' },
  { label: 'Draft supplier follow-ups',    desc: 'After 7 days of no response',             value: 'review-first' },
  { label: 'Anomaly detection',            desc: 'Scan spikes, geographic outliers',         value: 'enabled' },
  { label: 'Auto-recall drafting',         desc: 'When safety incident triggered',           value: 'review-first' },
  { label: 'Daily briefing email',         desc: '08:00 · for owners',                      value: 'enabled' },
];

const SECURITY_SETTINGS = [
  ['SSO · SAML 2.0',       'enforced for @northfield.se'],
  ['2FA',                  'required for all members'],
  ['Session timeout',      '12 hours'],
  ['IP allowlist',         'disabled'],
  ['Audit log retention',  '7 years (compliance default)'],
  ['eIDAS provider',       'Buypass · QSealC'],
];

const INVOICES = [
  ['2026-05-01', 'Plus · annual', '€4,800.00', 'paid'],
  ['2025-05-01', 'Plus · annual', '€4,800.00', 'paid'],
  ['2024-05-01', 'Pro · annual',  '€2,400.00', 'paid'],
];

const USAGE = [
  ['Passports', '22,418', '25,000'],
  ['Seats',     '5',      '8'],
  ['Scans',     '94k',    'unlimited'],
  ['AI tokens', '2.1M',   '5M'],
];

function initials(name: string) {
  return name.split(' ').map(s => s[0]).join('');
}

function usagePercent(used: string, total: string): number {
  if (total === 'unlimited') return 0;
  const u = parseInt(used.replace(/\D/g, ''));
  const t = parseInt(total.replace(/\D/g, ''));
  return Math.min(100, Math.round((u / t) * 100));
}

export default function SettingsPage() {
  const [sec, setSec] = useState('Team & roles');
  const [teamSearch, setTeamSearch] = useState('');

  return (
    <AppShell
      active="settings"
      eyebrow="Northfield Textiles · production"
      title="Settings"
    >
      <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {/* Sidebar nav */}
        <aside style={{ width: 220, borderRight: '1px solid var(--line)', padding: '18px 12px', flexShrink: 0, overflow: 'auto' }}>
          {SECTIONS.map(s => (
            <button
              key={s}
              onClick={() => setSec(s)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '7px 10px',
                borderRadius: 6,
                border: 'none',
                background: sec === s ? 'var(--bg-sunk)' : 'transparent',
                color: sec === s ? 'var(--ink)' : 'var(--ink-3)',
                fontSize: 13,
                fontWeight: sec === s ? 500 : 400,
                marginBottom: 1,
                cursor: 'pointer',
              }}
            >{s}</button>
          ))}
        </aside>

        {/* Content area */}
        <div style={{ flex: 1, padding: '24px 28px 60px', overflow: 'auto' }}>

          {/* Workspace */}
          {sec === 'Workspace' && (
            <div style={{ maxWidth: 680 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>Workspace</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>Manage your workspace name, domain, and regional settings.</p>
              <div className="card" style={{ padding: 18 }}>
                {WORKSPACE_FIELDS.map(([label, value]) => (
                  <div key={label} className="row" style={{ padding: '10px 0', borderBottom: '1px solid var(--line-2)' }}>
                    <span style={{ width: 180, color: 'var(--ink-3)', fontSize: 12.5 }}>{label}</span>
                    <span style={{ flex: 1, fontSize: 13 }}>{value}</span>
                    <button className="btn btn-sm btn-ghost">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team & roles */}
          {sec === 'Team & roles' && (
            <div style={{ maxWidth: 820 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>Team &amp; roles</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>5 active · 1 invited · 3 seats remaining on Plus plan.</p>
              <div className="card">
                <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
                  <input
                    className="input"
                    placeholder="Search team…"
                    style={{ maxWidth: 240, height: 30, fontSize: 12.5 }}
                    value={teamSearch}
                    onChange={e => setTeamSearch(e.target.value)}
                  />
                  <span className="spacer" />
                  <button className="btn btn-sm">Roles &amp; permissions</button>
                  <button className="btn btn-sage btn-sm" style={{ marginLeft: 6 }}>
                    <Icon name="plus" size={11} />Invite
                  </button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-sunk)' }}>
                      {['Member', 'Role', 'Status', 'Last active', ''].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '9px 16px', fontSize: 10.5, fontWeight: 500, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TEAM.filter(t => !teamSearch || t.name.toLowerCase().includes(teamSearch.toLowerCase()) || t.email.includes(teamSearch)).map((t, i) => (
                      <tr key={i} style={{ borderTop: '1px solid var(--line-2)' }}>
                        <td style={{ padding: '10px 16px' }}>
                          <div className="row" style={{ gap: 10 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: 99,
                              background: 'linear-gradient(135deg,#4A6B4A,#2D7A3F)',
                              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 10, fontWeight: 600,
                            }}>
                              {initials(t.name)}
                            </div>
                            <div>
                              <div style={{ fontWeight: 500 }}>{t.name}</div>
                              <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{t.email}</Mono>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '10px 16px' }}><span className="chip">{t.role}</span></td>
                        <td style={{ padding: '10px 16px' }}><span className={`chip ${t.status === 'active' ? 'chip-ok' : 'chip-warn'}`}>{t.status}</span></td>
                        <td style={{ padding: '10px 16px', color: 'var(--ink-4)' }} className="mono">{t.last}</td>
                        <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                          <button className="btn btn-sm btn-ghost" style={{ padding: '2px 6px' }}>
                            <Icon name="more" size={14} stroke="var(--ink-4)" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Role legend */}
              <div className="card" style={{ marginTop: 14, padding: 16 }}>
                <div className="h-3" style={{ marginBottom: 12 }}>Roles</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12.5 }}>
                  {([
                    ['Owner', 'Full access · billing · delete workspace'],
                    ['Admin', 'All settings · manage team · no billing'],
                    ['Editor', 'Create & publish passports · invite suppliers'],
                    ['Reviewer', 'View & comment · cannot publish'],
                    ['Member', 'View only · scan analytics'],
                    ['Supplier · external', 'Portal access · own data submissions only'],
                  ] as [string, string][]).map(([role, desc]) => (
                    <div key={role} style={{ padding: '8px 10px', background: 'var(--bg-sunk)', borderRadius: 6 }}>
                      <span className="chip" style={{ marginBottom: 4 }}>{role}</span>
                      <div className="small muted" style={{ marginTop: 4 }}>{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Billing */}
          {sec === 'Billing' && (
            <div style={{ maxWidth: 820 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>Billing</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>You&apos;re on <strong>Plus</strong>. Next invoice 2026-05-01.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 14, marginBottom: 18 }}>
                {/* Plan */}
                <div className="card" style={{ padding: 18 }}>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>CURRENT PLAN</Mono>
                  <div className="row" style={{ gap: 8, marginTop: 6 }}>
                    <span style={{ fontSize: 24, fontWeight: 580, letterSpacing: '-0.025em' }}>Plus</span>
                    <span className="chip chip-sage">annual · 20% off</span>
                  </div>
                  <div className="tnum" style={{ fontSize: 18, marginTop: 10 }}>€4,800 <span className="muted" style={{ fontSize: 13 }}>/year</span></div>
                  <div className="small" style={{ marginTop: 6 }}>Includes 25k passports, 8 seats, eIDAS QSig, custom domain, AI inbox.</div>
                  <div className="row" style={{ gap: 6, marginTop: 14 }}>
                    <button className="btn btn-sm">Compare plans</button>
                    <button className="btn btn-sm btn-ghost">Cancel</button>
                  </div>
                </div>

                {/* Usage */}
                <div className="card" style={{ padding: 18 }}>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>USAGE · MAY 2026</Mono>
                  <div style={{ marginTop: 10 }}>
                    {USAGE.map(u => (
                      <div key={u[0]} style={{ marginBottom: 10 }}>
                        <div className="row" style={{ justifyContent: 'space-between' }}>
                          <span style={{ fontSize: 12.5 }}>{u[0]}</span>
                          <Mono className="tnum" style={{ fontSize: 11 }}>
                            {u[1]} <span style={{ color: 'var(--ink-4)' }}>/ {u[2]}</span>
                          </Mono>
                        </div>
                        {u[2] !== 'unlimited' && (
                          <div style={{ height: 3, background: 'var(--bg-sunk)', borderRadius: 2, marginTop: 4 }}>
                            <div style={{ height: '100%', width: `${usagePercent(u[1], u[2])}%`, background: 'var(--yellow)', borderRadius: 2 }} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Invoices */}
              <div className="card">
                <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
                  <span className="h-3">Invoices</span>
                  <span className="spacer" />
                  <Icon name="card" size={14} stroke="var(--ink-3)" />
                  <span className="small">VISA •••• 4242 · expires 11/27</span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-sunk)' }}>
                      {['Date', 'Description', 'Amount', 'Status', ''].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '8px 16px', fontSize: 10.5, fontWeight: 500, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {INVOICES.map((r, i) => (
                      <tr key={i} style={{ borderTop: '1px solid var(--line-2)' }}>
                        <td style={{ padding: '10px 16px' }} className="mono">{r[0]}</td>
                        <td style={{ padding: '10px 16px' }}>{r[1]}</td>
                        <td style={{ padding: '10px 16px' }} className="tnum">{r[2]}</td>
                        <td style={{ padding: '10px 16px' }}><span className="chip chip-ok">{r[3]}</span></td>
                        <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                          <button className="btn btn-sm btn-ghost" style={{ fontSize: 12, color: 'var(--amber)' }}>Download</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AI & automation */}
          {sec === 'AI & automation' && (
            <div style={{ maxWidth: 760 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>AI &amp; automation</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>Choose how aggressively AI works on your behalf.</p>
              {AI_FEATURES.map(f => (
                <div key={f.label} className="card row" style={{ padding: '14px 16px', marginBottom: 8, gap: 12 }}>
                  <Icon name="spark" size={15} stroke="var(--amber)" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{f.label}</div>
                    <div className="small">{f.desc}</div>
                  </div>
                  <select className="input" defaultValue={f.value} style={{ width: 160, height: 30, fontSize: 12 }}>
                    <option value="off">off</option>
                    <option value="review-first">review-first</option>
                    <option value="enabled">enabled</option>
                    <option value="aggressive">aggressive</option>
                  </select>
                </div>
              ))}
              <div className="card" style={{ marginTop: 14, padding: 14, background: 'var(--sage-faint)', borderColor: 'transparent' }}>
                <div className="row" style={{ gap: 10 }}>
                  <Icon name="spark" size={15} stroke="var(--amber)" />
                  <div style={{ flex: 1, fontSize: 13 }}>
                    <span style={{ fontWeight: 500 }}>AI model</span>
                    <span className="muted" style={{ marginLeft: 8 }}>Claude Haiku for drafting · Sonnet for legal review · usage tracked per workspace</span>
                  </div>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>2.1M / 5M tokens</Mono>
                </div>
              </div>
            </div>
          )}

          {/* Security */}
          {sec === 'Security' && (
            <div style={{ maxWidth: 760 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>Security</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>Authentication, session, and audit controls.</p>
              {SECURITY_SETTINGS.map(([label, value]) => (
                <div key={label} className="card row" style={{ padding: '14px 16px', marginBottom: 8, gap: 12 }}>
                  <Icon name="shield" size={15} stroke="var(--amber)" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{label}</div>
                    <div className="small">{value}</div>
                  </div>
                  <button className="btn btn-sm">Configure</button>
                </div>
              ))}

              {/* 2FA status */}
              <div className="card" style={{ marginTop: 14, padding: 16 }}>
                <div className="h-3" style={{ marginBottom: 10 }}>Two-factor authentication</div>
                <div style={{ display: 'flex', gap: 10, fontSize: 12.5 }}>
                  {[['Owner', '✓'], ['Admin', '✓'], ['Editor', '✓'], ['Reviewer', '✓'], ['Member', '—']].map(([role, status]) => (
                    <div key={role} style={{ flex: 1, padding: '10px 12px', background: status === '✓' ? 'var(--sage-faint)' : 'var(--bg-sunk)', borderRadius: 6, textAlign: 'center' }}>
                      <div style={{ fontWeight: 500, color: status === '✓' ? 'var(--amber-deep)' : 'var(--ink-4)', fontSize: 16 }}>{status}</div>
                      <div className="small muted">{role}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* IP allowlist */}
              <div className="card" style={{ marginTop: 14, padding: 16 }}>
                <div className="row" style={{ marginBottom: 10 }}>
                  <div className="h-3">IP allowlist</div>
                  <span className="spacer" />
                  <span className="chip chip-warn">disabled</span>
                  <button className="btn btn-sm" style={{ marginLeft: 8 }}>Enable</button>
                </div>
                <p className="small muted" style={{ margin: 0 }}>Restrict access to specific IP ranges. Applies to all admin users. Does not affect public passport URLs.</p>
              </div>

              {/* Audit log */}
              <div className="card" style={{ marginTop: 14, padding: 16 }}>
                <div className="row" style={{ marginBottom: 10 }}>
                  <div className="h-3">Audit log</div>
                  <span className="spacer" />
                  <span className="chip chip-ok">7yr retention</span>
                  <Link to="/app/signatures" style={{ marginLeft: 8 }}>
                    <button className="btn btn-sm">View log →</button>
                  </Link>
                </div>
                <p className="small muted" style={{ margin: 0 }}>All events are stored in immutable WORM storage across eu-central-1 and eu-north-1. Tamper-evident via Buypass eIDAS chain.</p>
              </div>
            </div>
          )}

          {/* Generic sections */}
          {(sec === 'Branding' || sec === 'Compliance' || sec === 'Notifications') && (
            <div style={{ maxWidth: 680 }}>
              <h1 className="h-2" style={{ margin: 0, fontSize: 22 }}>{sec}</h1>
              <p className="small muted" style={{ margin: '6px 0 20px' }}>Configure {sec.toLowerCase()} for your workspace.</p>
              <div className="card" style={{ padding: 32, textAlign: 'center' }}>
                <Icon name="settings" size={28} stroke="var(--ink-4)" style={{ margin: '0 auto 10px' }} />
                <div className="muted" style={{ fontSize: 13 }}>Full {sec} controls available in the complete product.</div>
                <button className="btn btn-sm" style={{ marginTop: 14 }}>Contact support</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </AppShell>
  );
}
