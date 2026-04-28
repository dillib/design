import { Router } from 'express';

const router = Router();

const INTEGRATIONS = [
  { id:'shopify',  name:'Shopify',         category:'Commerce',    status:'connected', passports:14200, lastSync:'12s ago' },
  { id:'sap',      name:'SAP S/4HANA',     category:'ERP',         status:'connected', passports:8218,  lastSync:'1 m ago' },
  { id:'akeneo',   name:'Akeneo PIM',      category:'PIM',         status:'connected', passports:22418, lastSync:'45s ago' },
  { id:'gs1',      name:'GS1 GDSN',        category:'Registry',    status:'connected', passports:18004, lastSync:'5 m ago' },
  { id:'gots',     name:'GOTS',            category:'Certification',status:'connected', passports:9122,  lastSync:'2 h ago' },
  { id:'bluesign', name:'Bluesign',        category:'Certification',status:'connected', passports:4811,  lastSync:'1 d ago' },
  { id:'buypass',  name:'Buypass eIDAS',   category:'Trust',       status:'connected', passports:22418, lastSync:'just now' },
  { id:'webhook',  name:'Webhooks',        category:'Developer',   status:'connected', passports:null,  lastSync:'14:22' },
  { id:'api',      name:'REST/GraphQL API',category:'Developer',   status:'connected', passports:null,  lastSync:'active' },
  { id:'vestiaire',name:'Vestiaire Collective',category:'Resale',  status:'available', passports:null,  lastSync:null },
  { id:'zalando',  name:'Zalando',         category:'Commerce',    status:'available', passports:null,  lastSync:null },
  { id:'wp',       name:'WooCommerce',     category:'Commerce',    status:'available', passports:null,  lastSync:null },
];

router.get('/', (_req, res) => {
  res.json({ integrations: INTEGRATIONS });
});

export default router;
