import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import { AmlPolicy, Complaints, CookiePolicy, Privacy, RiskDisclosure, Terms } from './pages/Legal';
import { ClientClassification } from './pages/ClientTerms';
import NotFound from './pages/NotFound';

// Old page addresses, sent to the matching page so existing links keep working
const MOVED = {
  'licences-and-regulation': '/about#licences',
  process: '/services#how-it-works',
  learn: '/services',
  partners: '/contact',
};

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="terms" element={<Terms />} />
        <Route path="cookie-policy" element={<CookiePolicy />} />
        <Route path="risk-disclosure" element={<RiskDisclosure />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="client-classification" element={<ClientClassification />} />
        <Route path="aml-policy" element={<AmlPolicy />} />
        {Object.entries(MOVED).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
