/**
 * Advanced Animations & Interactive Effects
 * This module creates stunning visual effects for the ultra-premium website
 */

export const initAdvancedAnimations = () => {
  // Magnetic button effect
  const magneticButtons = document.querySelectorAll('.btn, .magnetic');
  
  magneticButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      const distX = (mouseX - centerX) * 0.2;
      const distY = (mouseY - centerY) * 0.2;
      
      button.style.transform = `translate(${distX}px, ${distY}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translate(0, 0)';
    });
  });
  
  // Card parallax effect
  const cards = document.querySelectorAll('.service-card, .glass-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const rotateX = (y - rect.height / 2) * 0.1;
      const rotateY = (rect.width / 2 - x) * 0.1;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      
      // Create light reflection
      const reflection = card.querySelector('.reflection');
      if (!reflection) {
        const ref = document.createElement('div');
        ref.className = 'reflection';
        ref.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.1) 0%, 
            transparent 50%);
          pointer-events: none;
          border-radius: inherit;
        `;
        card.style.position = 'relative';
        card.appendChild(ref);
      }
      
      const ref = card.querySelector('.reflection');
      ref.style.opacity = (1 - (x / rect.width)) * (y / rect.height) * 0.5;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const ref = card.querySelector('.reflection');
      if (ref) {
        ref.style.opacity = '0';
      }
    });
  });
  
  // Animated gradient text
  const gradientTexts = document.querySelectorAll('.text-gold-shift, .highlight');
  
  gradientTexts.forEach(element => {
    const originalText = element.textContent;
    
    element.addEventListener('mouseenter', () => {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex <= originalText.length) {
          element.textContent = originalText.slice(0, charIndex) + '|';
          charIndex++;
        } else {
          element.textContent = originalText;
          clearInterval(interval);
        }
      }, 30);
    });
  });
  
  // Scroll reveal animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        
        if (entry.target.classList.contains('stagger-child')) {
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.transitionDelay = `${delay}ms`;
        }
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[data-animate]').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease-out';
    observer.observe(element);
  });
  
  // Floating particles effect
  createFloatingParticles();
  
  // Text shimmer effect on elements with data-shimmer
  document.querySelectorAll('[data-shimmer]').forEach(element => {
    element.style.backgroundImage = 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.3), rgba(255,255,255,0))';
    element.style.backgroundSize = '200% 100%';
    element.style.animation = 'shimmer 2s infinite';
  });
};

const createFloatingParticles = () => {
  const container = document.body;
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    
    const size = Math.random() * 3 + 1;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, rgba(0, 212, 255, 0.8), rgba(0, 212, 255, 0));
      border-radius: 50%;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      z-index: 1;
      box-shadow: 0 0 ${size * 2}px rgba(0, 212, 255, 0.5);
      animation: floatParticle ${duration}s linear infinite ${delay}s;
    `;
    
    container.appendChild(particle);
  }
  
  // Add keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0% {
        opacity: 0;
        transform: translateY(0) translateX(0);
      }
      10% {
        opacity: 1;
      }
      90% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translateY(-${window.innerHeight}px) translateX(${Math.random() * 200 - 100}px);
      }
    }
  `;
  document.head.appendChild(style);
};

// Cursor glow effect
export const initCursorGlow = () => {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 9999;
  `;
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let mouseX = canvas.width / 2;
  let mouseY = canvas.height / 2;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw glow circle
    const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 100);
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(mouseX - 100, mouseY - 100, 200, 200);
    
    requestAnimationFrame(animate);
  };
  
  animate();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
};

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initAdvancedAnimations();
    initCursorGlow();
  });
} else {
  initAdvancedAnimations();
  initCursorGlow();
}
