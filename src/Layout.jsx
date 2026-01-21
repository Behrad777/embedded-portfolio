import React, { useState, useEffect } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Layout({ children }) {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-[#0a0a0a]' : 'min-h-screen bg-gray-50'}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'JetBrains Mono', monospace;
        }
        
        :root {
          --bg-primary: ${theme === 'dark' ? '#0a0a0a' : '#f9fafb'};
          --bg-secondary: ${theme === 'dark' ? '#0d0d0d' : '#ffffff'};
          --bg-tertiary: ${theme === 'dark' ? '#1a1a1a' : '#f3f4f6'};
          --border-color: ${theme === 'dark' ? '#333' : '#d1d5db'};
          --text-primary: ${theme === 'dark' ? '#e0e0e0' : '#1f2937'};
          --text-secondary: ${theme === 'dark' ? '#888' : '#6b7280'};
          --text-accent: ${theme === 'dark' ? '#00ff41' : '#059669'};
          --text-accent-2: ${theme === 'dark' ? '#ffb000' : '#d97706'};
          --text-accent-3: ${theme === 'dark' ? '#5c8fff' : '#2563eb'};
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: ${theme === 'dark' ? '#0d0d0d' : '#f3f4f6'};
        }
        
        ::-webkit-scrollbar-thumb {
          background: ${theme === 'dark' ? '#333' : '#d1d5db'};
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: ${theme === 'dark' ? '#00ff41' : '#059669'};
        }

        ::selection {
          background: ${theme === 'dark' ? '#00ff41' : '#059669'};
          color: ${theme === 'dark' ? '#0a0a0a' : '#ffffff'};
        }
      `}</style>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      {children}
    </div>
  );
}