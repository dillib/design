import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    kpis: {
      livePassports: 22418,
      livePassportsDelta: '+312',
      scans7d: 94210,
      scans7dDelta: '+18%',
      sigValidity: 100,
      sigValidityDelta: '0',
      trustGrade: 'A−',
      trustGradeDelta: '+0.3',
      attention: 2,
      attentionDelta: '-3',
    },
    sparklines: {
      passports: [20000, 21000, 22000, 21500, 22000, 22300, 22200, 22400, 22418],
      scans:     [60000, 68000, 72000, 69000, 80000, 88000, 94210],
      validity:  [100, 100, 100, 99.9, 100, 100, 100],
      trust:     [3.4, 3.5, 3.5, 3.6, 3.7, 3.7, 3.8],
      attention: [8, 7, 5, 4, 3, 5, 2],
    },
    scansByRegion: [
      { region: 'DE', pct: 32 }, { region: 'FR', pct: 18 }, { region: 'IT', pct: 14 },
      { region: 'ES', pct: 11 }, { region: 'NL', pct: 8  }, { region: 'SE', pct: 6  },
      { region: 'UK', pct: 5  }, { region: 'Other', pct: 6 },
    ],
    compliance: [
      { label: 'ESPR · Annex II',    pct: 98  },
      { label: 'eIDAS signing',       pct: 100 },
      { label: 'Translations',        pct: 96  },
      { label: 'SVHC declarations',   pct: 88  },
      { label: 'Carbon methodology',  pct: 92  },
    ],
    upcoming: [
      { date: '2026-05-18', title: 'Buypass cert. rotation',    note: 'no action needed' },
      { date: '2026-06-01', title: 'GOTS audit · Bremer Wolle', note: 'schedule' },
      { date: '2027-07-01', title: 'ESPR enforcement begins',   note: '82 days remaining', kind: 'amber' },
    ],
  });
});

export default router;
