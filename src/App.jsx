import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingCallButton } from './components/FloatingCallButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CrisisPage } from './pages/CrisisPage';
import { EvmFieldworkPage } from './pages/EvmFieldworkPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ContactPage } from './pages/ContactPage';

function AnimatedRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <div key={pathname} className="page-stage">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/crisis" element={<CrisisPage />} />
          <Route path="/evm-fieldwork" element={<EvmFieldworkPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <FloatingCallButton />
      </BrowserRouter>
    </LanguageProvider>
  );
}
