import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import HomePage from './pages/HomePage';
import TrainingPage from './pages/TrainingPage';
import TalentDynamicsPage from './pages/TalentDynamicPage';
import CrewWelfareSupportPage from './pages/CrewWelfareSupportPage';
import AboutUsPage from './pages/AboutUsPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import {
  getCachedData,
  fetchCachedData,
  prefetchEndpoints,
} from './apiCache';

function GlobalLinkHandler() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Page change hone par top par scroll karein
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // WordPress domain wale internal links ko React Router mein open karein
  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      // Media/uploads, admin, mailto, tel, aur hash links ko chhod kar
      if (
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#') ||
        href.includes('/wp-content/') ||
        href.includes('/wp-admin')
      ) {
        return;
      }

      if (
        href.includes('techreact.kesug.com') ||
        href.includes('tech-react-five.vercel.app') ||
        href.includes('localhost')
      ) {
        e.preventDefault();
        try {
          const url = new URL(href);
          navigate(url.pathname + url.search + url.hash);
        } catch {
          navigate(href);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigate]);

  return null;
}

function App() {
  const [globalData, setGlobalData] = useState(() => getCachedData('/global'));

  useEffect(() => {
    fetchCachedData('/global')
      .then((result) => setGlobalData(result))
      .catch((err) => console.error('Global API Error:', err));

    prefetchEndpoints([
      '/homepage',
      '/training',
      '/talent-dynamic',
      '/crew-welfare-support',
      '/about-us',
      '/blog',
      '/contact',
      '/faq',
    ]);
  }, []);

  return (
    <BrowserRouter>
      <GlobalLinkHandler />
      <Header header={globalData?.header} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/talent-dynamic" element={<TalentDynamicsPage />} />
        <Route path="/talent-dynamics" element={<TalentDynamicsPage />} />
        <Route
          path="/crew-welfare-support"
          element={<CrewWelfareSupportPage />}
        />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
      </Routes>

      <Footer footer={globalData?.footer} />
    </BrowserRouter>
  );
}

export default App;