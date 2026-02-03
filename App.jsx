




import { useEffect } from 'react';
import Header from './components/Header';
import OptimizedHero from './components/OptimizedHero';
import Services from './components/Services';
import BusinessCalculator from './components/BusinessCalculator';
import About from './components/About';
import Testimonials from './components/Testimonials';
import EnhancedPortfolio from './components/EnhancedPortfolio';
import Pricing from './components/Pricing';
import ClientLogos from './components/ClientLogos';
import Founders from './components/Founders';
import EnhancedContact from './components/EnhancedContact';
import Footer from './components/Footer';
import PerformanceMonitor from './components/PerformanceMonitor';
import { initScrollEffects } from './utils/optimizedScrollAnimations';

export default function App() {
  useEffect(() => {
    // Initialize scroll animations and effects
    initScrollEffects();
    
    // Initialize enhanced visual effects
    if (window.enhancedVisualEffects) {
      window.enhancedVisualEffects.addCardHoverEffects();
      window.enhancedVisualEffects.createFloatingElements();
    }
    
    // Add performance-specific classes to body
    const addPerformanceClasses = () => {
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (connection) {
        const effectiveType = connection.effectiveType;
        if (effectiveType === 'slow-2g' || effectiveType === '2g') {
          document.body.classList.add('performance-low');
        } else if (effectiveType === '3g') {
          document.body.classList.add('performance-medium');
        } else {
          document.body.classList.add('performance-high');
        }
      } else {
        document.body.classList.add('performance-high');
      }
      
      // Check for reduced motion preference
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduced-motion');
      }
    };
    
    addPerformanceClasses();
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />
      <OptimizedHero />
      <ClientLogos />
      <Services />
      <BusinessCalculator />
      <About />
      <EnhancedPortfolio />
      <Testimonials />
      <Pricing />
      <Founders />
      <EnhancedContact />
      <Footer />

      {/* 🚀 Enhanced Floating Contact Button */}
      <div
        className="floating-contact tooltip magnetic"
        data-tooltip="Get in touch"
        onClick={scrollToContact}
        aria-label="Contact us"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      
      {/* Enhanced Performance Monitor */}
      <PerformanceMonitor />
    </>
  );
}
