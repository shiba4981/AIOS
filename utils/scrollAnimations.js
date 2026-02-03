// Enhanced scroll animations utility with reactive features
export const scrollAnimations = {
  // Initialize all scroll animations
  init() {
    this.addRevealAnimations();
    this.addParallaxEffect();
    this.addReactiveHoverEffects();
    this.addSmoothScroll();
    this.addScrollProgress();
    this.addTypingAnimation();
    this.addParticleSystem();
    this.addMouseFollowEffect();
    this.addReactiveLoadingStates();
  },

  // Add reveal animations to elements
  addRevealAnimations() {
    const elements = document.querySelectorAll('.service-card, .founder-card, .testimonial, .about-block, .stat-card, .pricing-card, .contact-item');
    elements.forEach((el, index) => {
      el.classList.add('reveal-up');
      el.style.animationDelay = `${index * 0.1}s`;
    });

    // Create intersection observer with enhanced options
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Add staggered delay for child elements
          const children = entry.target.querySelectorAll('.feature-tag, .stat-number');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, index * 100);
          });
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px'
    });

    // Observe all reveal elements
    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
  },

  // Enhanced parallax effect
  addParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroVideo = document.querySelector('.hero-video-bg');
    
    if (hero && heroContent) {
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        if (scrolled < hero.offsetHeight) {
          heroContent.style.transform = `translateY(${rate}px)`;
          if (heroVideo) {
            heroVideo.style.transform = `translateY(${rate * 0.5}px)`;
          }
        }
      });
    }
  },

  // Enhanced reactive hover effects
  addReactiveHoverEffects() {
    // Enhanced magnetic effect for buttons
    document.querySelectorAll('.btn-primary, .btn-secondary, .service-book-btn').forEach(button => {
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;
        button.style.boxShadow = `${x * 0.1}px ${y * 0.1}px 20px rgba(212, 175, 55, 0.3)`;
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0) scale(1)';
        button.style.boxShadow = '';
      });

      // Add click effect
      button.addEventListener('click', () => {
        button.style.animation = 'reactive-pulse 0.3s ease';
        setTimeout(() => {
          button.style.animation = '';
        }, 300);
      });
    });

    // Enhanced service card effects
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.animation = 'reactive-glow 1.5s ease-in-out infinite';
        card.style.transform = 'translateY(-10px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.animation = '';
        card.style.transform = 'translateY(0) scale(1)';
      });

      // Add ripple effect on click
      card.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        const rect = card.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(212, 175, 55, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
          pointer-events: none;
        `;
        
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  },

  // Smooth scroll for navigation
  addSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  },

  // Enhanced scroll progress indicator
  addScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 0%;
      height: 4px;
      background: linear-gradient(90deg, var(--gold-1), var(--gold-2), var(--gold-3));
      z-index: 10000;
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    });
  },

  // Enhanced typing animation
  addTypingAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const text = heroTitle.textContent;
      heroTitle.textContent = '';
      heroTitle.style.borderRight = '3px solid var(--gold-1)';
      heroTitle.style.animation = 'blink 1s infinite';
      
      let i = 0;
      const typeWriter = () => {
        if (i < text.length) {
          heroTitle.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, 30);
        } else {
          setTimeout(() => {
            heroTitle.style.borderRight = 'none';
            heroTitle.style.animation = '';
          }, 1000);
        }
      };
      
      setTimeout(typeWriter, 1500);
    }
  },

  // Enhanced particle system
  addParticleSystem() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas';
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      opacity: 0.8;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    // Create enhanced particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.5 ? 'rgba(212, 175, 55' : 'rgba(244, 208, 63'
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        // Update position with slight mouse attraction
        const mouseX = window.innerWidth / 2;
        const mouseY = window.innerHeight / 2;
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          const force = (200 - distance) / 200;
          particle.vx += (dx / distance) * force * 0.01;
          particle.vy += (dy / distance) * force * 0.01;
        }

        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Draw particle with glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = `${particle.color}, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${particle.color}, ${particle.opacity})`;
        ctx.fill();
      });

      // Draw connections between nearby particles
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${0.1 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  },

  // Mouse follow effect
  addMouseFollowEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: rgba(212, 175, 55, 0.3);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease;
      mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;
      
      cursor.style.left = cursorX - 10 + 'px';
      cursor.style.top = cursorY - 10 + 'px';
      
      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Scale cursor on hover over interactive elements
    document.querySelectorAll('a, button, .service-card, .btn-primary, .btn-secondary').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
      });
    });

    // Hide cursor on mobile
    if (window.innerWidth <= 768) {
      cursor.style.display = 'none';
    }
  },

  // Add reactive loading states
  addReactiveLoadingStates() {
    // Add loading states to buttons
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
      button.addEventListener('click', function() {
        const originalText = this.textContent;
        this.classList.add('btn-loading');
        this.textContent = 'Loading...';
        
        // Simulate loading (remove in real implementation)
        setTimeout(() => {
          this.classList.remove('btn-loading');
          this.textContent = originalText;
        }, 2000);
      });
    });

    // Add skeleton loading to service cards
    document.querySelectorAll('.service-card').forEach(card => {
      card.classList.add('loading-skeleton');
      
      setTimeout(() => {
        card.classList.remove('loading-skeleton');
        card.classList.add('revealed');
      }, Math.random() * 1000 + 500);
    });
  }
};

// Legacy function for backward compatibility
export const initScrollAnimations = () => {
  scrollAnimations.init();
};

// Initialize all scroll-related functionality
export const initScrollEffects = () => {
  scrollAnimations.init();
};

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  @keyframes blink {
    0%, 50% { 
      border-color: var(--gold-1); 
    }
    51%, 100% { 
      border-color: transparent; 
    }
  }
`;
document.head.appendChild(style);
