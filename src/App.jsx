import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CinematicParticles from './components/CinematicParticles';
import BackToTop from './components/BackToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PersonProfilePage from './pages/PersonProfilePage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ConditionalHeader() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/people/') || pathname.startsWith('/portfolio/')) {
    return null;
  }
  return <Header />;
}

function ConditionalFooter() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/people/') || pathname.startsWith('/portfolio/')) {
    return null;
  }
  return <Footer />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollReset />
      <CinematicParticles />
      <ConditionalHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/people/:id" element={<PersonProfilePage />} />
        <Route path="/people" element={<Navigate to="/about" replace />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:id" element={<ProjectCaseStudyPage />} />
        <Route path="/work" element={<Navigate to="/portfolio" replace />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <ConditionalFooter />
      <BackToTop />
    </BrowserRouter>
  );
}
