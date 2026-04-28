import { Router } from 'express';

const router = Router();

const SUPPLIERS = [
  { id:'sup-1', name:'Bremer Wolle GmbH',       country:'AT', tier:2, category:'Spinning',    skus:11, status:'active',   grade:'A', lastAudit:'2025-11-12', cert:['GOTS','RWS'] },
  { id:'sup-2', name:'Tenuta Tessile S.r.l.',   country:'IT', tier:2, category:'Dyeing',       skus:8,  status:'flagged',  grade:'B+', lastAudit:'2025-09-04', cert:['OCS'], flag:'SVHC awaiting' },
  { id:'sup-3', name:'Malhas do Norte Lda.',    country:'PT', tier:1, category:'Knitting',     skus:14, status:'active',   grade:'A−', lastAudit:'2026-02-28', cert:['ISO 9001'] },
  { id:'sup-4', name:'Fibres du Rhône SAS',     country:'FR', tier:3, category:'Raw fibre',    skus:3,  status:'pending',  grade:'—', lastAudit:'—', cert:[] },
  { id:'sup-5', name:'Nordic Zippers AB',       country:'SE', tier:3, category:'Accessories',  skus:6,  status:'active',   grade:'B', lastAudit:'2025-06-15', cert:['ISO 14001'] },
  { id:'sup-6', name:'Recyclatex GmbH',         country:'DE', tier:2, category:'rPET spinning', skus:5, status:'active',   grade:'A', lastAudit:'2026-01-10', cert:['GRS','ISO 9001'] },
  { id:'sup-7', name:'Invista Sagl',            country:'CH', tier:3, category:'Elastane',     skus:4,  status:'active',   grade:'A', lastAudit:'2025-08-22', cert:['OEKO-TEX'] },
  { id:'sup-8', name:'Fili di Lusso S.r.l.',    country:'IT', tier:2, category:'Premium yarn', skus:2,  status:'invited',  grade:'—', lastAudit:'—', cert:[] },
];

router.get('/', (_req, res) => {
  res.json({ suppliers: SUPPLIERS, total: 41, shown: SUPPLIERS.length });
});

export default router;
