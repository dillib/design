import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import Icon from '../../components/Icon';
import Mono from '../../components/Mono';

type IntegStatus = 'connected' | 'available';

interface Integration {
  id: string;
  name: string;
  category: string;
  status: IntegStatus;
  lastSync: string;
  detail: string;
}

const INTEGRATIONS: Integration[] = [
  { id: 'plm',     name: 'Centric PLM',       category: 'Product · BOM',      status: 'connected', lastSync: '2 min ago',  detail: '174 SKUs · last sync' },
  { id: 'erp',     name: 'SAP S/4HANA',        category: 'SKUs · suppliers',   status: 'connected', lastSync: '14 min ago', detail: '22,418 SKUs synced' },
  { id: 'shop',    name: 'Shopify',             category: 'Storefront ID link', status: 'connected', lastSync: '1 hr ago',   detail: '8,402 product IDs mapped' },
  { id: 'klaviyo', name: 'Klaviyo',             category: 'Customer email',     status: 'connected', lastSync: 'idle',       detail: '312 customers reachable' },
  { id: 'ga',      name: 'GA4',                 category: 'Scan analytics',     status: 'connected', lastSync: '4 min ago',  detail: 'realtime' },
  { id: 'gs1',     name: 'GS1 GTIN registry',  category: 'Identifiers',        status: 'connected', lastSync: 'sync',       detail: 'all GTINs reserved' },
  { id: 'rapex',   name: 'EU Safety Gate',      category: 'Recall reporting',   status: 'connected', lastSync: 'manual',     detail: 'gov. submission' },
  { id: 'ipfs',    name: 'IPFS · pinning',      category: 'Public passport',    status: 'connected', lastSync: 'cont.',      detail: '22,418 pins' },
  { id: 'buypass', name: 'Buypass eIDAS',       category: 'QSig · QSealC',     status: 'connected', lastSync: '13:48',      detail: 'cert-2026-q2 active' },
  { id: 'sf',      name: 'Salesforce',          category: 'B2B accounts',       status: 'available', lastSync: '—',          detail: 'B2B feature' },
  { id: 'oracle',  name: 'Oracle Fusion',       category: 'ERP',                status: 'available', lastSync: '—',          detail: 'EU rollout' },
  { id: 'ms',      name: 'MS Dynamics 365',     category: 'ERP',                status: 'available', lastSync: '—',          detail: 'EU rollout' },
];

const API_KEYS = [
  { name: 'production', masked: 'pt_live_············mxQ7', creator: 'Elin', created: '2 days ago',  usage: '22.4M calls/mo', status: 'active' },
  { name: 'staging',    masked: 'pt_test_············7nz9', creator: 'Karl', created: '17 days ago', usage: '83k calls/mo',   status: 'active' },
  { name: 'ci-bot',     masked: 'pt_live_············a14p', creator: '—',    created: '45 days ago', usage: '—',              status: 'revoked' },
];

const WEBHOOKS = [
  { url: 'https://northfield.se/wh/passports', events: 'passport.signed, passport.scanned', uptime: '99.4%', volume: '12k/d' },
  { url: 'https://hooks.slack.com/services/T0…/B0…', events: 'recall.opened, supplier.flagged', uptime: '100%', volume: '8/d' },
];

const SCHEMA = `{
  "extends": "espr.textiles.v1",
  "fields": [
    { "id": "yarn_count_nm",  "label": "Yarn count (Nm)",        "type": "number" },
    { "id": "loom_origin",    "label": "Loom origin",            "type": "place" },
    { "id": "carbon_dyebath", "label": "Dyebath kg CO₂e per kg", "type": "number" }
  ]
}`;

const TABS = ['Integrations', 'API keys', 'Webhooks', 'Schema', 'Custom domains'];

export default function IntegrationsPage() {
  const [tab, setTab] = useState(0);

  const connected = INTEGRATIONS.filter(i => i.status === 'connected');
  const available = INTEGRATIONS.filter(i => i.status === 'available');

  return (
    <AppShell
      active="integ"
      eyebrow="9 connected · 3 available"
      title="Integrations"
      actions={
        <>
          <button className="btn btn-sm" style={{ height: 30 }}>
            <Icon name="doc" size={12} />API docs
          </button>
          <button
            className="btn btn-sm"
            style={{
              height: 30,
              background: 'var(--yellow)',
              color: 'var(--ink)',
              borderColor: 'var(--ink)',
              fontWeight: 560,
            }}
          >
            <Icon name="plus" size={12} stroke="var(--ink)" />Add integration
          </button>
        </>
      }
    >
      <div style={{ padding: '18px 24px 40px', maxWidth: 1280, width: '100%' }}>
        {/* Tab nav */}
        <div className="row" style={{ gap: 0, borderBottom: '1px solid var(--line)', marginBottom: 18, overflow: 'auto' }}>
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              style={{
                padding: '10px 16px',
                border: 'none',
                background: 'none',
                borderBottom: `2px solid ${tab === i ? 'var(--ink)' : 'transparent'}`,
                color: tab === i ? 'var(--ink)' : 'var(--ink-3)',
                fontSize: 13,
                fontWeight: tab === i ? 500 : 400,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}
            >{t}</button>
          ))}
        </div>

        {/* Tab: Integrations */}
        {tab === 0 && (
          <>
            <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10, display: 'block' }}>Connected · {connected.length}</Mono>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, marginBottom: 24 }}>
              {connected.map(integ => (
                <div key={integ.id} className="card" style={{ padding: 14 }}>
                  <div className="row" style={{ gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, background: 'var(--bg-sunk)', borderRadius: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase',
                    }}>
                      {integ.name.slice(0, 2)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 540 }}>{integ.name}</div>
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{integ.category}</Mono>
                    </div>
                    <span className="chip chip-ok"><span className="dot" />live</span>
                  </div>
                  <div className="row" style={{ marginTop: 12, gap: 8, fontSize: 11 }}>
                    <span className="muted">{integ.lastSync}</span>
                    <span className="spacer" />
                    <span className="muted">{integ.detail}</span>
                  </div>
                  <div className="row" style={{ gap: 6, marginTop: 12 }}>
                    <button className="btn btn-sm" style={{ flex: 1 }}>Configure</button>
                    <button className="btn btn-sm btn-ghost"><Icon name="more" size={12} /></button>
                  </div>
                </div>
              ))}
            </div>

            <Mono style={{ color: 'var(--ink-4)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10, display: 'block' }}>Available</Mono>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
              {available.map(integ => (
                <div key={integ.id} className="card" style={{ padding: 14, opacity: 0.85 }}>
                  <div className="row" style={{ gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, background: 'var(--bg-sunk)', borderRadius: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, color: 'var(--ink-4)',
                    }}>
                      {integ.name.slice(0, 2)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 540 }}>{integ.name}</div>
                      <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{integ.category}</Mono>
                    </div>
                  </div>
                  <button className="btn btn-sm" style={{ width: '100%', marginTop: 12 }}>Connect →</button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Tab: API keys */}
        {tab === 1 && (
          <div className="card">
            <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
              <span className="h-3">API keys</span>
              <span className="spacer" />
              <button className="btn btn-sage btn-sm">Generate key</button>
            </div>
            <div className="divide-2">
              {API_KEYS.map((k, i) => (
                <div key={i} className="row" style={{ padding: '12px 16px', gap: 12 }}>
                  <Icon name="lock" size={14} stroke={k.status === 'revoked' ? 'var(--ink-4)' : 'var(--amber)'} />
                  <div style={{ flex: 1 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <span style={{ fontWeight: 500 }}>{k.name}</span>
                      <span className={`chip ${k.status === 'revoked' ? '' : 'chip-ok'}`}>{k.status}</span>
                    </div>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10, marginTop: 2 }}>{k.masked} · created by {k.creator} · {k.created}</Mono>
                  </div>
                  <Mono style={{ color: 'var(--ink-4)', fontSize: 11 }}>{k.usage}</Mono>
                  <button className="btn btn-sm">Rotate</button>
                  <button className="btn btn-sm btn-ghost"><Icon name="more" size={12} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Webhooks */}
        {tab === 2 && (
          <div className="card">
            <div className="row" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}>
              <span className="h-3">Webhooks</span>
              <span className="spacer" />
              <button className="btn btn-sage btn-sm">Add endpoint</button>
            </div>
            <div className="divide-2">
              {WEBHOOKS.map((w, i) => (
                <div key={i} className="row" style={{ padding: '12px 16px', gap: 12, fontSize: 12.5 }}>
                  <Icon name="link" size={14} stroke="var(--ink-3)" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="mono" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{w.url}</div>
                    <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>{w.events}</Mono>
                  </div>
                  <span className="chip chip-ok">{w.uptime}</span>
                  <Mono style={{ color: 'var(--ink-4)' }}>{w.volume}</Mono>
                  <button className="btn btn-sm">Edit</button>
                </div>
              ))}
            </div>
            <div style={{ padding: '12px 16px', borderTop: '1px solid var(--line)', background: 'var(--bg-sunk)' }}>
              <div className="small muted">Events: passport.signed · passport.scanned · recall.opened · supplier.flagged · cert.expiring · batch.completed</div>
            </div>
          </div>
        )}

        {/* Tab: Schema */}
        {tab === 3 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="h-3">Custom passport schema</div>
            <p className="small" style={{ margin: '4px 0 14px' }}>Extend ESPR Annex II with your brand-specific fields. Fields appear in the editor and public viewer.</p>
            <div className="card-sunk" style={{ padding: 14, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'pre', overflow: 'auto' }}>
              {SCHEMA}
            </div>
            <div className="row" style={{ gap: 6, marginTop: 14 }}>
              <button className="btn btn-sage btn-sm">Save schema</button>
              <button className="btn btn-sm">Validate</button>
              <button className="btn btn-sm btn-ghost">Reset to default</button>
              <span className="spacer" />
              <Mono style={{ color: 'var(--ink-4)', fontSize: 10 }}>3 custom fields · inherits 48 from espr.textiles.v1</Mono>
            </div>
          </div>
        )}

        {/* Tab: Custom domains */}
        {tab === 4 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="h-3">Custom QR domains</div>
            <p className="small" style={{ margin: '4px 0 14px' }}>
              Print QR codes that point to your own domain (e.g.{' '}
              <span className="mono">passport.northfield.se</span>) instead of{' '}
              <span className="mono">photonictag.com</span>.
            </p>
            <div className="row card-sunk" style={{ padding: '10px 14px', gap: 10 }}>
              <Icon name="globe" size={14} stroke="var(--amber)" />
              <span className="mono" style={{ flex: 1 }}>passport.northfield.se</span>
              <span className="chip chip-ok">verified · TLS 1.3</span>
              <button className="btn btn-sm">Manage</button>
            </div>
            <button className="btn btn-sm" style={{ marginTop: 12 }}>
              <Icon name="plus" size={12} />Add domain
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
