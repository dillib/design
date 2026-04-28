import { Router } from 'express';

const router = Router();

const PASSPORTS = [
  { id:'TX0448B', sku:'NT-MC-INK-M',   name:'Merino Crew · Ink',           collection:'AW26 Core',     status:'live',      regulation:'ESPR',  updated:'2 h ago',  scans:'1.4k' },
  { id:'TX0449B', sku:'NT-MC-INK-S',   name:'Merino Crew · Ink',           collection:'AW26 Core',     status:'live',      regulation:'ESPR',  updated:'2 h ago',  scans:'1.1k' },
  { id:'TX0450B', sku:'NT-MC-CLY-L',   name:'Merino Crew · Clay',          collection:'AW26 Core',     status:'live',      regulation:'ESPR',  updated:'4 h ago',  scans:'982' },
  { id:'TX0451B', sku:'NT-OXF-WHT-M',  name:'Oxford Shirt · White',        collection:'AW26 Core',     status:'draft',     regulation:'ESPR',  updated:'18 m ago', scans:'—' },
  { id:'TX0452B', sku:'NT-OXF-WHT-L',  name:'Oxford Shirt · White',        collection:'AW26 Core',     status:'review',    regulation:'ESPR',  updated:'1 h ago',  scans:'—' },
  { id:'TX0453B', sku:'NT-WC-CHR-M',   name:'Wool Cardigan · Charcoal',    collection:'AW26 Heritage', status:'live',      regulation:'ESPR',  updated:'1 d ago',  scans:'2.8k' },
  { id:'TX0454B', sku:'NT-WC-OAT-L',   name:'Wool Cardigan · Oat',         collection:'AW26 Heritage', status:'live',      regulation:'ESPR',  updated:'1 d ago',  scans:'2.1k' },
  { id:'TX0455B', sku:'NT-LIN-NTL-M',  name:'Linen Trouser · Natural',     collection:'SS27 Drop 1',   status:'attention', regulation:'ESPR',  updated:'just now', scans:'—',  flag:'SVHC declaration expiring' },
  { id:'TX0456B', sku:'NT-LIN-OLV-L',  name:'Linen Trouser · Olive',       collection:'SS27 Drop 1',   status:'draft',     regulation:'ESPR',  updated:'3 h ago',  scans:'—' },
  { id:'TX0457B', sku:'NT-PUF-BLK-M',  name:'Down Puffer · Black',         collection:'AW26 Outdoor',  status:'live',      regulation:'ESPR',  updated:'4 d ago',  scans:'4.2k' },
  { id:'TX0458B', sku:'NT-PUF-OLV-L',  name:'Down Puffer · Olive',         collection:'AW26 Outdoor',  status:'live',      regulation:'ESPR',  updated:'4 d ago',  scans:'3.6k' },
  { id:'TX0459B', sku:'NT-RWB-RED-S',  name:'Raw Wool Beanie · Red',       collection:'Accessories',   status:'live',      regulation:'ESPR',  updated:'1 w ago',  scans:'612' },
  { id:'TX0460B', sku:'NT-RWB-GRN-S',  name:'Raw Wool Beanie · Forest',    collection:'Accessories',   status:'live',      regulation:'ESPR',  updated:'1 w ago',  scans:'418' },
  { id:'TX0461B', sku:'NT-SCK-CHR-S',  name:'Wool Sock 3-pack · Charcoal', collection:'Accessories',   status:'live',      regulation:'ESPR',  updated:'1 w ago',  scans:'1.8k' },
  { id:'TX0462B', sku:'NT-DNM-IND-32', name:'Indigo Denim · Slim 32',      collection:'SS27 Drop 1',   status:'review',    regulation:'ESPR',  updated:'2 h ago',  scans:'—' },
  { id:'BR0102C', sku:'NT-LMP-DSK-A',  name:'Desk Lamp · Linen Shade',     collection:'Home',          status:'live',      regulation:'EU BR', updated:'3 d ago',  scans:'304' },
];

router.get('/', (_req, res) => {
  res.json({ passports: PASSPORTS, total: 22418, shown: PASSPORTS.length });
});

export default router;
