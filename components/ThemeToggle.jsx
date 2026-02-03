import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true); // Default to dark mode

  useEffect(() => {
    // Check localStorage first, then system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else {
      setIsDark(prefersDark); // Respect system preference
    }
  }, []);

  useEffect(() => {
    // Apply theme to document with smooth transitions
    const root = document.documentElement;
    
    if (isDark) {
      // Dark mode colors
      root.classList.add('dark');
      root.style.setProperty('--bg', '#000000');
      root.style.setProperty('--text', '#ffffff');
      root.style.setProperty('--muted', '#e8e6e1');
      root.style.setProperty('--muted-2', '#d1cec7');
      root.style.setProperty('--glass', 'rgba(255,255,255,0.03)');
      root.style.setProperty('--glass-strong', 'rgba(255,255,255,0.08)');
      root.style.setProperty('--glass-border', 'rgba(255,255,255,0.1)');
    } else {
      // Light mode colors
      root.classList.remove('dark');
      root.style.setProperty('--bg', '#ffffff');
      root.style.setProperty('--text', '#1a1a1a');
      root.style.setProperty('--muted', '#4a5568');
      root.style.setProperty('--muted-2', '#718096');
      root.style.setProperty('--glass', 'rgba(0,0,0,0.03)');
      root.style.setProperty('--glass-strong', 'rgba(0,0,0,0.08)');
      root.style.setProperty('--glass-border', 'rgba(0,0,0,0.1)');
    }
    
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setIsDark(!isDark)}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="theme-toggle-icon">
        {/* Sun Icon (Light Mode) */}
        <svg 
          className={`sun-icon ${!isDark ? 'active' : ''}`}
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
        
        {/* Moon Icon (Dark Mode) */}
        <svg 
          className={`moon-icon ${isDark ? 'active' : ''}`}
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </div>
      
      <span className="theme-toggle-text">
        {isDark ? 'Light Mode' : 'Dark Mode'}
      </span>
    </button>
  );
}

