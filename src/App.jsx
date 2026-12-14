import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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