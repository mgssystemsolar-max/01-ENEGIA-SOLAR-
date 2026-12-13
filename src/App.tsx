import React, { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BackToTop from './components/BackToTop';

// Lazy load below-the-fold components for better initial load performance
const Partners = lazy(() => import('./components/Partners'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const Certifications = lazy(() => import('./components/Certifications'));
const RegionalImpact = lazy(() => import('./components/RegionalImpact'));
const SolarGuide = lazy(() => import('./components/SolarGuide'));
const Blog = lazy(() => import('./components/Blog'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Expertise = lazy(() => import('./components/Expertise'));
const SolarKnowledge = lazy(() => import('./components/SolarKnowledge'));
const MgsAcademy = lazy(() => import('./components/MgsAcademy'));
const Financing = lazy(() => import('./components/Financing'));
const EquipmentCenter = lazy(() => import('./components/EquipmentCenter'));
const Catalog = lazy(() => import('./components/Catalog'));
const FAQ = lazy(() => import('./components/FAQ'));
const AiImageGenerator = lazy(() => import('./components/AiImageGenerator'));
const PostSales = lazy(() => import('./components/PostSales'));
const Emergency = lazy(() => import('./components/Emergency'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const ProjectStatus = lazy(() => import('./components/ProjectStatus'));

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  // Force dark mode to always be true
  const darkMode = true;
  const LOGO_URL = "https://drive.google.com/thumbnail?id=1zkjzrgzcFksMAzqMLPc8ii7CK1-qtmnt&sz=w1000";

  const toggleDarkMode = () => {
    // No-op or alert that only dark mode is available
    // alert("Apenas o modo escuro está disponível para manter a identidade visual.");
  };

  return (
    <div 
      className="min-h-screen font-sans selection:bg-solar-orange selection:text-white transition-colors duration-300 bg-solar-dark text-white"
      style={{ backgroundColor: '#0a192f', color: '#ffffff' }}
    >
      <Header 
        LOGO_URL={LOGO_URL} 
        onAdminLogin={() => setIsAdmin(true)} 
        darkMode={true} 
        toggleDarkMode={toggleDarkMode} 
      />
      
      <Hero />

      <Suspense fallback={<div className="py-20 text-center text-gray-400">Carregando...</div>}>
        <SolarGuide />
        <Expertise />
        <Certifications />
        <RegionalImpact />
        <Portfolio isAdmin={isAdmin} />
        <Testimonials />
        <AboutUs />
        <ProjectStatus />
        <Partners />
        <Blog />
        <SolarKnowledge />
        <Financing />
        <FAQ />
        <PostSales />
        <Emergency />
        <Contact />
        <MgsAcademy />
        <EquipmentCenter />
        <Catalog />
        {isAdmin && <AiImageGenerator />}
        <Footer LOGO_URL={LOGO_URL} />
      </Suspense>

      <BackToTop />
    </div>
  );
}
