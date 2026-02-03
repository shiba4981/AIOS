// Optimized Scroll Animations with Performance Monitoring
import { deviceInfo, performanceMonitor, animationHelpers } from './deviceDetection.js';

export class OptimizedScrollAnimations {
  constructor() {
    this.observers = new Map();
    this.animatedElements = new Set();
    this.isInitialized = false;
    
    // Get optimal settings based on device (particles removed)
    this.settings = {
      enableMouseFollow: !deviceInfo.isMobile && !deviceInfo.prefersReducedMotion,
      enableRipple: !deviceInfo.isMobile,
      enableTyping: !deviceInfo.isMobile && !deviceInfo.prefersReducedMotion
    };
  }

  init() {
    if (this.isInitialized) return;
    
    console.log('🎯 Initializing Optimized Scroll Animations');
    console.log('📱 Device Info:', {
      isMobile: deviceInfo.isMobile,
      isLowEnd: deviceInfo.isLowEnd,
      prefersReducedMotion: deviceInfo.prefersReducedMotion
    });

    // Initialize performance monitoring
    performanceMonitor.init();
    
    // Setup animations based on device capabilities
    this.setupRevealAnimations();
    this.setupParallaxEffect();
    this.setupReactiveHoverEffects();
    this.setupSmoothScroll();
    this.setupScrollProgress();
    
    // Enable remaining effects based on device capabilities
    if (this.settings.enableMouseFollow) {
      this.setupMouseFollowEffect();
    }
    
    if (this.settings.enableRipple) {
      this.setupRippleEffects();
    }
    
    if (this.settings.enableTyping) {
      this.setupTypingAnimation();
    }

    this.isInitialized = true;
    console.log('✅ Optimized Scroll Animations Initialized');
  }

  // Enhanced reveal animations with intersection observer
  setupRevealAnimations() {
    const elements = document.querySelectorAll('.service-card, .founder-card, .testimonial, .about-block, .stat-card, .pricing-card, .contact-item');
    
    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
          observer.unobserve(entry.target); // Only animate once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '50px 0px -50px 0px'
    });

    // Add reveal classes and observe elements
    elements.forEach((el, index) => {
      el.classList.add('reveal-element');
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
      observer.observe(el);
    });
  }

  // Animate individual elements
  animateElement(element) {
    if (this.animatedElements.has(element)) return;
    
    this.animatedElements.add(element);
    
    // Use requestAnimationFrame for smooth animation
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
      
      // Animate child elements with stagger
      const children = element.querySelectorAll('.feature-tag, .stat-number, .testimonial-text');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, index * 100);
      });
    });
  }

  // Optimized parallax effect
  setupParallaxEffect() {
    if (deviceInfo.isMobile || deviceInfo.isLowEnd) return;
    
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (!hero || !heroContent) return;
    
    const throttledScroll = animationHelpers.throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.2; // Reduced from -0.3 for better performance
      
      if (scrolled < hero.offsetHeight) {
        heroContent.style.transform = `translateY(${rate}px)`;
      }
    }, 16); // Throttle to 60fps
    
    window.addEventListener('scroll', throttledScroll, { passive: true });
  }

  // Simplified reactive hover effects
  setupReactiveHoverEffects() {
    // Only on devices that support hover
    if (!window.matchMedia('(hover: hover)').matches) return;
    
    // Optimized button effects
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px) scale(1.02)';
        button.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.3)';
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
        button.style.boxShadow = '';
      });
    });

    // Simplified service card effects
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (!deviceInfo.isMobile) {
          card.style.transform = 'translateY(-4px) scale(1.01)';
        }
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

  // Smooth scroll for navigation
  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // Optimized scroll progress indicator
  setupScrollProgress() {
    if (deviceInfo.isMobile) return; // Skip on mobile for performance
    
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 0%;
      height: 3px;
      background: linear-gradient(90deg, var(--gold-1), var(--gold-2));
      z-index: 10000;
      transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);

    const throttledScroll = animationHelpers.throttle(() => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    }, 33); // Throttle to 30fps

    window.addEventListener('scroll', throttledScroll, { passive: true });
  }



  // Mouse follow effect (simplified)
  setupMouseFollowEffect() {
    if (deviceInfo.isMobile) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 12px;
      height: 12px;
      background: rgba(212, 175, 55, 0.6);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease;
    `;
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    const updateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      cursor.style.left = cursorX - 6 + 'px';
      cursor.style.top = cursorY - 6 + 'px';
      
      requestAnimationFrame(updateCursor);
    };

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    updateCursor();
  }

  // Ripple effects for interactive elements
  setupRippleEffects() {
    if (deviceInfo.isMobile) return;
    
    document.querySelectorAll('.service-card, .btn-primary, .btn-secondary').forEach(element => {
      element.addEventListener('click', (e) => {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(212, 175, 55, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.4s ease-out;
          pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 400);
      });
    });
  }

  // Typing animation (simplified)
  setupTypingAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle || deviceInfo.isMobile) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }

  // Cleanup method
  destroy() {
    // Disconnect observers
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    
    // Remove event listeners would be implemented here in a real scenario
    
    this.isInitialized = false;
  }

  // Get performance score
  getPerformanceScore() {
    return performanceMonitor.getScore();
  }

  // Log performance metrics
  logPerformanceMetrics() {
    const score = this.getPerformanceScore();
    console.log('📊 Performance Metrics:', {
      score: score + '/100',
      fcp: Math.round(performanceMonitor.metrics.fcp) + 'ms',
      lcp: Math.round(performanceMonitor.metrics.lcp) + 'ms',
      fid: Math.round(performanceMonitor.metrics.fid) + 'ms',
      cls: performanceMonitor.metrics.cls.toFixed(3),
      deviceInfo: {
        isMobile: deviceInfo.isMobile,
        isLowEnd: deviceInfo.isLowEnd,
        prefersReducedMotion: deviceInfo.prefersReducedMotion
      }
    });
  }
}

// Create and export singleton instance
const optimizedAnimations = new OptimizedScrollAnimations();

// Legacy compatibility functions
export const initScrollEffects = () => {
  optimizedAnimations.init();
};

export const destroyScrollEffects = () => {
  optimizedAnimations.destroy();
};

export const getPerformanceScore = () => {
  return optimizedAnimations.getPerformanceScore();
};

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  .reveal-element {
    will-change: transform, opacity;
  }
  
  .custom-cursor {
    mix-blend-mode: difference;
  }
  
  @media (prefers-reduced-motion: reduce) {
    .reveal-element {
      transition: none !important;
    }
  }
`;
document.head.appendChild(style);

// Log initialization
console.log('🎯 Optimized Scroll Animations module loaded');
