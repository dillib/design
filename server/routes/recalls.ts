import { Router } from 'express';

const router = Router();

const RECALLS = [
  {
    id: 'RC-2026-04-EX',
    title: 'Batch B-2026-04-EX — elastane content mislabelled',
    status: 'draft',
    severity: 'high',
    affectedSkus: ['NT-SCK-CHR-S', 'NT-SCK-BLK-S'],
    affectedPassports: 412,
    initiatedBy: 'Elin Bremer',
    initiatedAt: '2026-04-25T09:12:00Z',
    draftedBy: 'AI',
    approvedAt: null,
    channels: ['email', 'sms', 'passport-banner', 'retailer-api'],
    notes: 'AI-drafted recall notice pending approval and eIDAS signature.',
  },
  {
    id: 'RC-2025-11-DM',
    title: 'Down Puffer · Black — filling temperature specification',
    status: 'closed',
    severity: 'low',
    affectedSkus: ['NT-PUF-BLK-M', 'NT-PUF-BLK-L'],
    affectedPassports: 1840,
    initiatedBy: 'Karl Lindqvist',
    initiatedAt: '2025-11-14T14:00:00Z',
    draftedBy: 'Karl Lindqvist',
    approvedAt: '2025-11-14T16:44:00Z',
    channels: ['email', 'passport-banner'],
    notes: 'Care label spec updated. Closed after all passports amended.',
  },
];

router.get('/', (_req, res) => {
  res.json({ recalls: RECALLS });
});

export default router;
