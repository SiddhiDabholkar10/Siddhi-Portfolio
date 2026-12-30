import { useState, useEffect } from 'react';
import { lightBackground } from '../styles/LightMode';

const STORAGE_KEY = 'theme';
const BROWSER_BAR = { dark: '#0a192f', light: lightBackground };

// Storage can be blocked, for example in some private windows
const readTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch (e) {
    return 'dark';
  }
};

const saveTheme = theme => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (e) {
    // The choice still applies until the page is closed
  }
};

const applyTheme = theme => {
  document.documentElement.setAttribute('data-theme', theme);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', BROWSER_BAR[theme]);
  }
};

/**
 * Dark is the default. A visitor's choice is remembered for their next visit;
 * gatsby-ssr.js applies it before the first paint so the page doesn't flash.
 */
const useTheme = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = readTheme();
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
    saveTheme(next);
  };

  return [theme, toggleTheme];
};

export default useTheme;
