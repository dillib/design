import { Router } from 'express';

const router = Router();

const SIGNATURES = [
  { id:'sig-001', time:'14:22', actor:'Elin Bremer', action:'signed',       object:'TX0448B Merino Crew · Ink',    kind:'signature', detail:'eIDAS · Buypass',        hash:'3f7a…b91c', status:'valid' },
  { id:'sig-002', time:'13:48', actor:'AI',          action:'auto-filled',  object:'TX0462B Indigo Denim',         kind:'ai',        detail:'PEF · 96% conf.',        hash:'—',         status:'ok' },
  { id:'sig-003', time:'11:04', actor:'Karl',        action:'invited',      object:'Bremer Wolle GmbH',            kind:'supplier',  detail:'as Tier-2 supplier',     hash:'—',         status:'ok' },
  { id:'sig-004', time:'09:31', actor:'AI',          action:'flagged',      object:'TX0455B Linen Trouser',        kind:'ai',        detail:'SVHC expires 4d',        hash:'—',         status:'warn' },
  { id:'sig-005', time:'Yest.', actor:'Mira',        action:'transferred',  object:'TX0418A → Vestiaire',          kind:'signature', detail:'eIDAS chain-of-custody', hash:'7b2e…3a4f', status:'valid' },
  { id:'sig-006', time:'Yest.', actor:'AI',          action:'detected',     object:'Down Puffer scan spike +210%', kind:'ai',        detail:'anomaly detection',      hash:'—',         status:'ok' },
  { id:'sig-007', time:'2d ago', actor:'System',     action:'rotated',      object:'Buypass cert bundle',          kind:'system',    detail:'401 passports re-signed',hash:'9c1a…e7f2', status:'valid' },
];

router.get('/', (_req, res) => {
  res.json({
    signatures: SIGNATURES,
    stats: { valid: 22404, expiring: 14, expired: 0, qtsp: 'Buypass AS', nextRotation: '2026-05-18' },
  });
});

export default router;
