import React, { Suspense, lazy, useEffect } from 'react';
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
const EducacaoWeb = lazy(() => import('./components/EducacaoWeb'));
const PlanilhasGratis = lazy(() => import('./components/PlanilhasGratis'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Expertise = lazy(() => import('./components/Expertise'));
const Wallbox = lazy(() => import('./components/Wallbox'));
const SolarKnowledge = lazy(() => import('./components/SolarKnowledge'));
const MgsAcademy = lazy(() => import('./components/MgsAcademy'));
const Financing = lazy(() => import('./components/Financing'));
const EquipmentCenter = lazy(() => import('./components/EquipmentCenter'));
const FAQ = lazy(() => import('./components/FAQ'));
const PostSales = lazy(() => import('./components/PostSales'));
const Emergency = lazy(() => import('./components/Emergency'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const ProjectStatus = lazy(() => import('./components/ProjectStatus'));

export default function App() {
  // Links vindos do YouTube/Google apontam para seções carregadas sob demanda.
  // Espera a seção existir e rola até ela, em vez de deixar a pessoa no topo.
  useEffect(() => {
    let timer: number | undefined;

    const rolarParaAncora = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      if (!id) return;

      window.clearInterval(timer);
      let tentativas = 0;
      timer = window.setInterval(() => {
        const elemento = document.getElementById(id);
        if (elemento) {
          elemento.scrollIntoView({ behavior: 'auto', block: 'start' });
          window.clearInterval(timer);
        } else if (++tentativas >= 60) {
          window.clearInterval(timer);
        }
      }, 100);
    };

    rolarParaAncora();
    window.addEventListener('hashchange', rolarParaAncora);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('hashchange', rolarParaAncora);
    };
  }, []);

  // Force dark mode to always be true
  const darkMode = true;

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
        darkMode={true} 
        toggleDarkMode={toggleDarkMode} 
      />
      
      <Hero />

      <Suspense fallback={<div className="py-20 text-center text-gray-400">Carregando...</div>}>
        <SolarGuide />
        <Expertise />
        <Wallbox />
        <Certifications />
        <RegionalImpact />
        <Portfolio />
        <Testimonials />
        <AboutUs />
        <ProjectStatus />
        <Partners />
        <Blog />
        <EducacaoWeb />
        <PlanilhasGratis />
        <SolarKnowledge />
        <Financing />
        <FAQ />
        <PostSales />
        <Emergency />
        <Contact />
        <MgsAcademy />
        <EquipmentCenter />
        <Footer />
      </Suspense>

      <BackToTop />
    </div>
  );
}
