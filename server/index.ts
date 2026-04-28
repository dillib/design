import express from 'express';
import passports from './routes/passports';
import suppliers from './routes/suppliers';
import recalls from './routes/recalls';
import dashboard from './routes/dashboard';
import signatures from './routes/signatures';
import integrations from './routes/integrations';
import ask from './routes/ask';

const app = express();
app.use(express.json());

app.use('/api/passports', passports);
app.use('/api/suppliers', suppliers);
app.use('/api/recalls', recalls);
app.use('/api/dashboard', dashboard);
app.use('/api/signatures', signatures);
app.use('/api/integrations', integrations);
app.use('/api/ask', ask);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
