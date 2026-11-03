import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import ScrollToTop from './components/ScrollToTop';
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
import BlogPostPage from './pages/BlogPostPage';

export default function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CinematicParticles />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/people/:id" element={<PersonProfilePage />} />
          <Route path="/person/:id" element={<PersonProfilePage />} />
          <Route path="/people" element={<Navigate to="/about" replace />} />
          <Route path="/person" element={<Navigate to="/about" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:id" element={<ProjectCaseStudyPage />} />
          <Route path="/work" element={<Navigate to="/portfolio" replace />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <BackToTop />
      </BrowserRouter>
    </SiteDataProvider>
  );
}
