import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles/globals.css';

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

// App (authenticated)
import Dashboard from './pages/app/Dashboard';
import Catalog from './pages/app/Catalog';
import Editor from './pages/app/Editor';
import Suppliers from './pages/app/Suppliers';
import Signatures from './pages/app/Signatures';
import Recalls from './pages/app/Recalls';
import Integrations from './pages/app/Integrations';
import Settings from './pages/app/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Marketing */}
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/regulations" element={<Regulations />} />
        <Route path="/developers" element={<Developers />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Public */}
        <Route path="/passport/:id" element={<PassportViewer />} />
        <Route path="/scan" element={<Scan />} />

        {/* App */}
        <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />
        <Route path="/app/dashboard" element={<Dashboard />} />
        <Route path="/app/catalog" element={<Catalog />} />
        <Route path="/app/editor" element={<Editor />} />
        <Route path="/app/suppliers" element={<Suppliers />} />
        <Route path="/app/signatures" element={<Signatures />} />
        <Route path="/app/recalls" element={<Recalls />} />
        <Route path="/app/integrations" element={<Integrations />} />
        <Route path="/app/settings" element={<Settings />} />

        {/* 404 → home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
