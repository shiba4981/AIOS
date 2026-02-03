// Device Detection and Performance Utilities

export const deviceInfo = {
  isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
  isLowEnd: false,
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  isTouchDevice: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
  connectionSpeed: getConnectionSpeed()
};

// Detect low-end devices
export const detectLowEndDevice = () => {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  
  if (!gl) {
    deviceInfo.isLowEnd = true;
    return;
  }

  const renderer = gl.getParameter(gl.RENDERER);
  const vendor = gl.getParameter(gl.VENDOR);
  
  // Check for known low-end GPU patterns
  const isLowEndGPU = /Adreno 3|Adreno 2|Mali-4|Mali-T7|PowerVR SGX/i.test(renderer + vendor);
  
  // Check memory
  const memory = navigator.deviceMemory || 4;
  
  // Check CPU cores
  const cores = navigator.hardwareConcurrency || 4;
  
  deviceInfo.isLowEnd = isLowEndGPU || memory <= 2 || cores <= 2;
};

// Get connection speed
function getConnectionSpeed() {
  if ('connection' in navigator) {
    const connection = navigator.connection;
    const effectiveType = connection.effectiveType;
    
    if (effectiveType === 'slow-2g' || effectiveType === '2g') {
      return 'slow';
    } else if (effectiveType === '3g') {
      return 'medium';
    } else {
      return 'fast';
    }
  }
  return 'unknown';
}

// Performance monitoring
export const performanceMonitor = {
  metrics: {
    fcp: null, // First Contentful Paint
    lcp: null, // Largest Contentful Paint
    fid: null, // First Input Delay
    cls: 0     // Cumulative Layout Shift
  },

  init() {
    // Monitor First Contentful Paint
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (entry.name === 'first-contentful-paint') {
          this.metrics.fcp = entry.startTime;
        }
      });
    }).observe({ entryTypes: ['paint'] });

    // Monitor Largest Contentful Paint
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.lcp = lastEntry.startTime;
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // Monitor First Input Delay
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        this.metrics.fid = entry.processingStart - entry.startTime;
      });
    }).observe({ entryTypes: ['first-input'] });

    // Monitor Cumulative Layout Shift
    new PerformanceObserver((entryList) => {
      let clsValue = 0;
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      this.metrics.cls = clsValue;
    }).observe({ entryTypes: ['layout-shift'] });
  },

  getScore() {
    const { fcp, lcp, fid, cls } = this.metrics;
    
    let score = 100;
    
    // FCP scoring (target: <1.8s)
    if (fcp && fcp > 1800) score -= 20;
    
    // LCP scoring (target: <2.5s)
    if (lcp && lcp > 2500) score -= 25;
    
    // FID scoring (target: <100ms)
    if (fid && fid > 100) score -= 25;
    
    // CLS scoring (target: <0.1)
    if (cls > 0.1) score -= 30;
    
    return Math.max(0, score);
  }
};

// Animation performance helpers
export const animationHelpers = {
  // Throttle function for performance
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Debounce function
  debounce(func, wait, immediate) {
    let timeout;
    return function() {
      const context = this, args = arguments;
      const later = function() {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  },

  // Check if element is in viewport
  isInViewport(element, threshold = 0) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    return (
      rect.top >= -threshold &&
      rect.left >= -threshold &&
      rect.bottom <= windowHeight + threshold &&
      rect.right <= windowWidth + threshold
    );
  },

  // Get optimal animation settings based on device
  getOptimalSettings() {
    if (deviceInfo.isMobile || deviceInfo.isLowEnd) {
      return {
        particleCount: 20,
        animationDuration: 16, // 60fps
        enableParticles: false,
        enableMouseFollow: false,
        enableRipple: false,
        enableTyping: false
      };
    }
    
    if (deviceInfo.prefersReducedMotion) {
      return {
        particleCount: 10,
        animationDuration: 33, // 30fps
        enableParticles: true,
        enableMouseFollow: false,
        enableRipple: false,
        enableTyping: false
      };
    }
    
    return {
      particleCount: 50,
      animationDuration: 16, // 60fps
      enableParticles: true,
      enableMouseFollow: true,
      enableRipple: true,
      enableTyping: true
    };
  }
};

// Initialize device detection
detectLowEndDevice();
