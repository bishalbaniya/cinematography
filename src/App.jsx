import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<PlaceholderPage />} />
        <Route path="/people" element={<PlaceholderPage />} />
        <Route path="/about" element={<PlaceholderPage />} />
        <Route path="/contact" element={<PlaceholderPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
