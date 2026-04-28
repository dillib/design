# PhotonicTag Port — Merge into your Vite + Express + React repo

Drop these files into your existing `ptgreplit-clean` project. Everything is plain Vite + React Router + Express — no Next.js dependencies.

## What's in here

```
port/
├── client/
│   ├── index.html                      ← only if you don't have one
│   └── src/
│       ├── App.tsx                     ← React Router setup (merge with yours)
│       ├── main.tsx                    ← Vite entry (skip if you have one)
│       ├── styles/globals.css          ← design tokens — IMPORT this
│       ├── components/                 ← 5 shared components
│       │   ├── BrandMark.tsx
│       │   ├── Icon.tsx
│       │   ├── Mono.tsx
│       │   ├── AppShell.tsx
│       │   └── MarketingLayout.tsx
│       └── pages/                      ← 16 pages
│           ├── Home.tsx
│           ├── Pricing.tsx
│           ├── Regulations.tsx
│           ├── Developers.tsx
│           ├── Login.tsx
│           ├── Onboarding.tsx
│           ├── PassportViewer.tsx
│           ├── Scan.tsx
│           └── app/                    ← authenticated app pages
│               ├── Dashboard.tsx
│               ├── Catalog.tsx
│               ├── Editor.tsx
│               ├── Suppliers.tsx
│               ├── Signatures.tsx
│               ├── Recalls.tsx
│               ├── Integrations.tsx
│               └── Settings.tsx
└── server/
    ├── index.ts                        ← reference Express setup
    └── routes/                         ← 7 API routes
        ├── passports.ts
        ├── suppliers.ts
        ├── recalls.ts
        ├── dashboard.ts
        ├── signatures.ts
        ├── integrations.ts
        └── ask.ts
```

## Step-by-step merge

### 1. Install required deps

```bash
npm install react-router-dom express
npm install -D @types/express
```

You probably already have `react`, `react-dom`, and Express. Skip those if so.

### 2. Copy files

Copy `port/client/src/` → your `client/src/` (merge directories)
Copy `port/server/routes/` → your `server/routes/` (or wherever your routes live)

### 3. Wire up the routes

**In your `client/src/App.tsx`** — add these imports and routes to your existing router:

```tsx
import './styles/globals.css';   // ← design tokens

// Marketing
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Regulations from './pages/Regulations';
import Developers from './pages/Developers';

// Auth
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';

// Public
import PassportViewer from './pages/PassportViewer';
import Scan from './pages/Scan';

// App
import Dashboard from './pages/app/Dashboard';
import Catalog from './pages/app/Catalog';
import Editor from './pages/app/Editor';
import Suppliers from './pages/app/Suppliers';
import Signatures from './pages/app/Signatures';
import Recalls from './pages/app/Recalls';
import Integrations from './pages/app/Integrations';
import Settings from './pages/app/Settings';

// Inside <Routes>:
<Route path="/" element={<Home />} />
<Route path="/pricing" element={<Pricing />} />
<Route path="/regulations" element={<Regulations />} />
<Route path="/developers" element={<Developers />} />
<Route path="/login" element={<Login />} />
<Route path="/onboarding" element={<Onboarding />} />
<Route path="/passport/:id" element={<PassportViewer />} />
<Route path="/scan" element={<Scan />} />
<Route path="/app/dashboard" element={<Dashboard />} />
<Route path="/app/catalog" element={<Catalog />} />
<Route path="/app/editor" element={<Editor />} />
<Route path="/app/suppliers" element={<Suppliers />} />
<Route path="/app/signatures" element={<Signatures />} />
<Route path="/app/recalls" element={<Recalls />} />
<Route path="/app/integrations" element={<Integrations />} />
<Route path="/app/settings" element={<Settings />} />
```

If your existing routes conflict (e.g. you already have `/pricing`), pick whichever you want to keep.

**In your `server/index.ts`** — mount the API routes:

```ts
import passports from './routes/passports';
import suppliers from './routes/suppliers';
import recalls from './routes/recalls';
import dashboard from './routes/dashboard';
import signatures from './routes/signatures';
import integrations from './routes/integrations';
import ask from './routes/ask';

app.use(express.json());  // if not already

app.use('/api/passports', passports);
app.use('/api/suppliers', suppliers);
app.use('/api/recalls', recalls);
app.use('/api/dashboard', dashboard);
app.use('/api/signatures', signatures);
app.use('/api/integrations', integrations);
app.use('/api/ask', ask);
```

### 4. Add Geist font

In your `client/index.html` `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

### 5. Run it

```bash
npm run dev          # starts Vite + Express
```

Visit `http://localhost:5173` (or your Vite port) and try:
- `/` — marketing home
- `/app/dashboard` — main app
- `/app/catalog` — passport catalog
- `/passport/demo` — public viewer
- `/scan` — mobile scan landing

## Routes

| URL | Page |
|---|---|
| `/` | Marketing home |
| `/pricing` | Pricing + calculator |
| `/regulations` | 11 EU regulations matrix |
| `/developers` | API reference (dark theme) |
| `/login` | Sign in |
| `/onboarding` | 5-step setup wizard |
| `/scan` | Post-QR mobile landing |
| `/passport/:id` | Public passport viewer |
| `/app/dashboard` | KPIs + AI inbox |
| `/app/catalog` | Passport catalog table |
| `/app/editor` | Passport editor (3-pane) |
| `/app/suppliers` | Supplier directory |
| `/app/signatures` | eIDAS audit log |
| `/app/recalls` | Recall workflow |
| `/app/integrations` | Integrations + API keys |
| `/app/settings` | Settings (tabbed) |

## API endpoints

| Method | Path | Returns |
|---|---|---|
| GET | `/api/passports` | 16 passports + total |
| GET | `/api/suppliers` | 8 suppliers |
| GET | `/api/recalls` | 2 recalls |
| GET | `/api/dashboard` | KPIs, sparklines, regions |
| GET | `/api/signatures` | Audit log |
| GET | `/api/integrations` | 12 integrations |
| POST | `/api/ask` | `{question}` → `{answer, sources}` |
