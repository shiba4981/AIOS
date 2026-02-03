/**
 * Enhanced Visual Effects System
 * Advanced background styling and interactive visual effects
 */

class EnhancedVisualEffects {
  constructor() {
    this.mouseX = 0;
    this.mouseY = 0;
    this.isMouseTracking = false;
    this.performanceMode = this.detectPerformanceMode();
    this.init();
  }

  init() {
    this.createMouseGlow();
    this.setupScrollEffects();
    this.setupIntersectionObserver();
    this.setupParallaxEffects();
    this.setupDynamicBackgrounds();
    this.optimizeForDevice();
  }

  /**
   * Detect device performance capabilities
   */
  detectPerformanceMode() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection) {
      const effectiveType = connection.effectiveType;
      if (effectiveType === 'slow-2g' || effectiveType === '2g') {
        return 'low';
      } else if (effectiveType === '3g') {
        return 'medium';
      }
    }
    
    // Check hardware capabilities
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) return 'low';
    
    const renderer = gl.getParameter(gl.RENDERER);
    if (renderer && renderer.toLowerCase().includes('intel')) {
      return 'medium';
    }
    
    return 'high';
  }

  /**
   * Create dynamic mouse glow effect
   */
  createMouseGlow() {
    if (this.performanceMode === 'low') return;

    const glow = document.createElement('div');
    glow.className = 'mouse-glow';
    glow.style.left = '-150px';
    glow.style.top = '-150px';
    document.body.appendChild(glow);

    let lastMove = 0;
    
    document.addEventListener('mousemove', (e) => {
      const now = performance.now();
      if (now - lastMove < 16) return; // 60fps limit
      
      lastMove = now;
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      
      if (this.performanceMode !== 'low') {
        glow.style.left = `${this.mouseX - 150}px`;
        glow.style.top = `${this.mouseY - 150}px`;
      }
    });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '0.6';
    });
  }

  /**
   * Setup scroll-triggered animations
   */
  setupScrollEffects() {
    if (this.performanceMode === 'low') return;

    let ticking = false;

    const updateScrollEffects = () => {
      const scrollTop = window.pageYOffset;
      const scrollProgress = scrollTop / (document.documentElement.scrollHeight - window.innerHeight);
      
      // Update parallax elements
      document.querySelectorAll('.parallax-element').forEach(element => {
        const speed = parseFloat(element.dataset.speed) || 0.5;
        const yPos = -(scrollTop * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });

      // Update dynamic backgrounds based on scroll
      this.updateDynamicBackgrounds(scrollProgress);

      ticking = false;
    };

    const requestScrollUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  }

  /**
   * Setup intersection observer for reveal animations
   */
  setupIntersectionObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const delay = parseInt(element.dataset.delay) || 0;
          
          setTimeout(() => {
            element.classList.add('revealed');
            
            // Add stagger effect for child elements
            const children = element.querySelectorAll('.stagger-child');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('revealed');
              }, index * 100);
            });
          }, delay);
          
          observer.unobserve(element);
        }
      });
    }, options);

    // Observe elements that should reveal on scroll
    document.querySelectorAll('.service-card, .testimonial, .pricing-card, .founder-card, .portfolio-card').forEach(element => {
      element.classList.add('reveal-element');
      observer.observe(element);
    });
  }

  /**
   * Setup parallax effects for background elements
   */
  setupParallaxEffects() {
    if (this.performanceMode === 'low') return;

    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    let lastScrollY = window.pageYOffset;
    
    const updateParallax = () => {
      const currentScrollY = window.pageYOffset;
      const scrollDelta = currentScrollY - lastScrollY;
      
      parallaxElements.forEach(element => {
        const speed = parseFloat(element.dataset.parallax) || 0.5;
        const yPos = currentScrollY * speed;
        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
      
      lastScrollY = currentScrollY;
    };

    let ticking = false;
    const requestParallaxUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
  }

  /**
   * Setup dynamic background updates
   */
  setupDynamicBackgrounds() {
    if (this.performanceMode === 'low') return;

    // Create dynamic background overlay
    const bgOverlay = document.createElement('div');
    bgOverlay.className = 'dynamic-bg-overlay';
    bgOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      opacity: 0.3;
      transition: opacity 0.5s ease;
    `;
    document.body.appendChild(bgOverlay);

    // Update based on mouse position and scroll
    let updateTimeout;
    
    const updateBackground = () => {
      clearTimeout(updateTimeout);
      updateTimeout = setTimeout(() => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const mouseInfluenceX = (this.mouseX - centerX) / centerX;
        const mouseInfluenceY = (this.mouseY - centerY) / centerY;
        
        const scrollProgress = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        
        bgOverlay.style.background = `
          radial-gradient(
            circle at ${50 + mouseInfluenceX * 20}% ${30 + mouseInfluenceY * 15}%, 
            rgba(244, 208, 63, ${0.08 - scrollProgress * 0.03}) 0%, 
            transparent 50%
          ),
          radial-gradient(
            circle at ${80 - mouseInfluenceX * 15}% ${70 + mouseInfluenceY * 10}%, 
            rgba(212, 175, 55, ${0.06 - scrollProgress * 0.02}) 0%, 
            transparent 40%
          )
        `;
      }, 50);
    };

    document.addEventListener('mousemove', updateBackground);
    window.addEventListener('scroll', updateBackground, { passive: true });
  }

  /**
   * Update dynamic backgrounds based on scroll progress
   */
  updateDynamicBackgrounds(scrollProgress) {
    const hero = document.querySelector('.hero');
    if (hero) {
      const opacity = Math.max(0, 1 - scrollProgress * 2);
      hero.style.background = `
        radial-gradient(1200px 600px at 20% 30%, rgba(244, 208, 63, ${0.08 * opacity}), transparent 50%),
        radial-gradient(800px 400px at 80% 70%, rgba(212, 175, 55, ${0.06 * opacity}), transparent 40%),
        radial-gradient(600px 300px at 50% 10%, rgba(255, 255, 255, ${0.03 * opacity}), transparent 30%),
        linear-gradient(135deg, rgba(0, 0, 0, ${0.9 + scrollProgress * 0.1}) 0%, rgba(0, 0, 0, ${0.8 + scrollProgress * 0.1}) 25%, rgba(0, 0, 0, ${0.9 + scrollProgress * 0.1}) 50%, rgba(0, 0, 0, ${0.85 + scrollProgress * 0.1}) 75%, rgba(0, 0, 0, ${0.9 + scrollProgress * 0.1}) 100%)
      `;
    }
  }

  /**
   * Optimize effects based on device capabilities
   */
  optimizeForDevice() {
    const html = document.documentElement;
    
    if (this.performanceMode === 'low') {
      html.classList.add('performance-low');
      this.disableHeavyEffects();
    } else if (this.performanceMode === 'medium') {
      html.classList.add('performance-medium');
      this.enableModerateEffects();
    } else {
      html.classList.add('performance-high');
      this.enableAllEffects();
    }

    // Handle reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      html.classList.add('reduced-motion');
      this.disableAnimations();
    }
  }

  /**
   * Disable heavy visual effects for low-performance devices
   */
  disableHeavyEffects() {
    const heavyEffects = [
      '.mouse-glow',
      '.particles-enhanced::before',
      '.dynamic-bg-overlay'
    ];
    
    heavyEffects.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => el.style.display = 'none');
    });

    // Reduce animation durations
    const style = document.createElement('style');
    style.textContent = `
      .performance-low * {
        animation-duration: 10s !important;
        transition-duration: 0.1s !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Enable moderate effects for medium-performance devices
   */
  enableModerateEffects() {
    const style = document.createElement('style');
    style.textContent = `
      .performance-medium .service-card:hover,
      .performance-medium .testimonial:hover,
      .performance-medium .pricing-card:hover {
        transform: translateY(-6px) scale(1.01);
      }
      
      .performance-medium .particles-enhanced::before {
        animation-duration: 20s;
        opacity: 0.4;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Enable all effects for high-performance devices
   */
  enableAllEffects() {
    // All effects are enabled by default
    console.log('Enhanced visual effects enabled');
  }

  /**
   * Disable all animations for users who prefer reduced motion
   */
  disableAnimations() {
    const style = document.createElement('style');
    style.textContent = `
      .reduced-motion *,
      .reduced-motion *::before,
      .reduced-motion *::after {
        animation: none !important;
        transition: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Add interactive hover effects to cards
   */
  addCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .testimonial, .pricing-card, .founder-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        if (this.performanceMode !== 'low') {
          const rect = card.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          
          const mouseX = this.mouseX;
          const mouseY = this.mouseY;
          
          const rotateX = (mouseY - centerY) / 10;
          const rotateY = (centerX - mouseX) / 10;
          
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        }
      });
      
      card.addEventListener('mouseleave', (e) => {
        card.style.transform = '';
      });
    });
  }

  /**
   * Create floating elements effect
   */
  createFloatingElements() {
    if (this.performanceMode === 'low') return;

    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
      const amplitude = Math.random() * 20 + 10;
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * 5;
      
      element.style.animation = `
        float ${duration}s ease-in-out ${delay}s infinite alternate
      `;
    });
  }

  /**
   * Update visual effects based on theme
   */
  updateForTheme(theme) {
    const root = document.documentElement;
    
    if (theme === 'light') {
      root.style.setProperty('--effect-intensity', '0.6');
      root.style.setProperty('--glow-opacity', '0.4');
    } else {
      root.style.setProperty('--effect-intensity', '1');
      root.style.setProperty('--glow-opacity', '0.8');
    }
  }

  /**
   * Cleanup method
   */
  destroy() {
    // Remove event listeners
    // Remove created elements
    // Clean up observers
    console.log('Enhanced visual effects cleanup');
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.enhancedVisualEffects = new EnhancedVisualEffects();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EnhancedVisualEffects;
}
