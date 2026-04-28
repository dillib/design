import { Router } from 'express';

const router = Router();

const ANSWERS: Record<string, string> = {
  default: "I can answer questions about your passports, suppliers, and regulations. Try asking about a specific product (e.g. TX0455B), a supplier, or a regulation.",
  linen: "The Linen Trouser · Natural (TX0455B) passport is flagged because the SVHC declaration from supplier Tenuta Tessile S.r.l. expires in 4 days and they haven't acknowledged the renewal request sent on 2026-04-22. Two follow-ups already sent. Recommended: escalate to their compliance lead Andrea Conti.",
  sock: "Yes, from 2027-07-01. Woolen socks fall under CN code 6115, covered by the textile workplan in ESPR Annex II §3(b). Required fields: composition, country of last substantial transformation, repair info, recyclability.",
  scan: "Scans last 7 days: +18% vs prior week (94,210 total). Top product: Down Puffer · Black (24,118). Top region: DE (32%). Anomaly: TX0457B saw a 3× scan spike on 2026-04-23 — check if it was a press mention.",
  supplier: "Tenuta Tessile S.r.l. (Tier-2, dyeing) has not responded in 7 days. Their last response was on 2026-04-18. Contact: Andrea Conti, a.conti@tenuta-tessile.it. Bremer Wolle GmbH responded within 24h on the last 3 threads.",
  carbon: "AW26 Outdoor collection carbon avg is 22.4 kg CO₂e per unit — 22% above the category average of 18.3 kg. I found 3 alternative spinning suppliers in the EU with an estimated 30% lower footprint: Filatura di Cariaggi (IT), Zegna Baruffa Lane (IT), Successori Reda (IT).",
};

function getAnswer(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('linen') || q.includes('flag') || q.includes('svhc')) return ANSWERS.linen;
  if (q.includes('sock') || q.includes('wool') || q.includes('passport')) return ANSWERS.sock;
  if (q.includes('scan') || q.includes('trend')) return ANSWERS.scan;
  if (q.includes('supplier') || q.includes('respond')) return ANSWERS.supplier;
  if (q.includes('carbon') || q.includes('footprint') || q.includes('co2')) return ANSWERS.carbon;
  return ANSWERS.default;
}

router.post('/', async (req, res) => {
  const { question } = req.body;
  await new Promise(r => setTimeout(r, 800));
  res.json({
    answer: getAnswer(question || ''),
    sources: ['TX0455B', 'sup · Tenuta Tessile', 'ESPR §3(b)'],
    model: 'claude-haiku-4-5',
    latencyMs: 412,
  });
});

export default router;
