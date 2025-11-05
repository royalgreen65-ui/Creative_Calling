import { useState, useEffect } from 'preact/hooks';

export function ThemeToggle() {
  const [theme, setTheme] = useState('dark');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Get theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    console.log('Initial theme:', savedTheme);
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Apply theme to body immediately
    document.body.style.backgroundColor = savedTheme === 'dark' ? '#0f0f0f' : '#ffffff';
    document.body.style.color = savedTheme === 'dark' ? '#ffffff' : '#0f172a';
    
    // Test CSS variables
    const computedStyle = getComputedStyle(document.documentElement);
    console.log('CSS Variables check:', {
      bgPrimary: computedStyle.getPropertyValue('--bg-primary'),
      textPrimary: computedStyle.getPropertyValue('--text-primary'),
      textMuted: computedStyle.getPropertyValue('--text-muted')
    });
  }, []);

  const toggleTheme = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    console.log(`Switching theme from ${theme} to ${newTheme}`);
    
    // Immediate theme change for better visual feedback
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update body background immediately for obvious change
    document.body.style.backgroundColor = newTheme === 'dark' ? '#0f0f0f' : '#ffffff';
    document.body.style.color = newTheme === 'dark' ? '#ffffff' : '#0f172a';
    
    // Force a repaint
    document.body.offsetHeight;
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div class="modern-theme-toggle">
      <input
        type="checkbox"
        id="theme-toggle"
        checked={theme === 'light'}
        onChange={toggleTheme}
        class="theme-toggle-checkbox"
      />
      <label 
        for="theme-toggle" 
        class={`theme-toggle-label ${isAnimating ? 'animating' : ''}`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        <div class="toggle-track">
          <div class="toggle-thumb">
            <div class="icon-container">
              {theme === 'dark' ? (
                // Moon icon
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="theme-icon moon"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              ) : (
                // Sun icon
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="theme-icon sun"
                >
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              )}
            </div>
          </div>
        </div>
        <span class="theme-label hidden sm:inline-block">
          {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
        </span>
      </label>
    </div>
  );
}