import React, { useEffect, useState } from 'react';
import { deviceInfo, performanceMonitor } from '../utils/deviceDetection';

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show monitor only in development
    if (process.env.NODE_ENV !== 'development') return;

    const updateMetrics = () => {
      const navigation = performance.getEntriesByType('navigation')[0];
      const paint = performance.getEntriesByType('paint');
      
      const fcp = paint.find(entry => entry.name === 'first-contentful-paint');
      
      setMetrics({
        deviceInfo: {
          isMobile: deviceInfo.isMobile,
          isLowEnd: deviceInfo.isLowEnd,
          prefersReducedMotion: deviceInfo.prefersReducedMotion,
          connectionSpeed: deviceInfo.connectionSpeed
        },
        performance: {
          score: performanceMonitor.getScore(),
          fcp: fcp ? Math.round(fcp.startTime) + 'ms' : 'N/A',
          loadTime: navigation ? Math.round(navigation.loadEventEnd - navigation.fetchStart) + 'ms' : 'N/A',
          domContentLoaded: navigation ? Math.round(navigation.domContentLoadedEventEnd - navigation.fetchStart) + 'ms' : 'N/A'
        },
        timestamp: new Date().toLocaleTimeString()
      });
    };

    // Update metrics after page load
    const timer = setTimeout(updateMetrics, 2000);
    
    // Also update on scroll for real-time feedback
    const handleScroll = () => {
      if (Math.random() < 0.1) { // 10% chance to update to avoid performance impact
        updateMetrics();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  if (process.env.NODE_ENV !== 'development' || !metrics) {
    return null;
  }

  return (
    <>
      {/* Performance Monitor Toggle */}
      <button
        className="perf-monitor-toggle"
        onClick={toggleVisibility}
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          fontSize: '20px',
          zIndex: 10000,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          transition: 'all 0.3s ease'
        }}
        aria-label="Toggle performance monitor"
      >
        📊
      </button>

      {/* Performance Monitor Panel */}
      {isVisible && (
        <div
          className="perf-monitor-panel"
          style={{
            position: 'fixed',
            bottom: '80px',
            left: '20px',
            width: '320px',
            maxHeight: '400px',
            background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '20px',
            zIndex: 10000,
            color: 'white',
            fontSize: '12px',
            lineHeight: '1.4',
            overflow: 'auto',
            boxShadow: '0 8px 40px rgba(0,0,0,0.5)'
          }}
        >
          <div style={{ marginBottom: '16px', fontWeight: 'bold', color: '#f4d03f' }}>
            🚀 Performance Monitor
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong>Device Info:</strong>
            <div style={{ marginLeft: '8px', marginTop: '4px' }}>
              <div>📱 Mobile: {metrics.deviceInfo.isMobile ? '✅' : '❌'}</div>
              <div>🐌 Low-end: {metrics.deviceInfo.isLowEnd ? '⚠️' : '✅'}</div>
              <div>🎭 Reduced Motion: {metrics.deviceInfo.prefersReducedMotion ? '✅' : '❌'}</div>
              <div>🌐 Connection: {metrics.deviceInfo.connectionSpeed}</div>
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <strong>Performance Metrics:</strong>
            <div style={{ marginLeft: '8px', marginTop: '4px' }}>
              <div>📊 Score: <span style={{ 
                color: metrics.performance.score >= 80 ? '#4ade80' : 
                       metrics.performance.score >= 60 ? '#fbbf24' : '#ef4444' 
              }}>{metrics.performance.score}/100</span></div>
              <div>⏱️ FCP: {metrics.performance.fcp}</div>
              <div>⚡ Load Time: {metrics.performance.loadTime}</div>
              <div>📄 DOM Ready: {metrics.performance.domContentLoaded}</div>
            </div>
          </div>

          <div style={{ 
            fontSize: '10px', 
            color: '#888', 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            paddingTop: '8px',
            marginTop: '16px'
          }}>
            Last updated: {metrics.timestamp}
          </div>

          <button
            onClick={() => setIsVisible(false)}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'none',
              border: 'none',
              color: '#888',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            aria-label="Close performance monitor"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
