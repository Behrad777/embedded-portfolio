import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const links = [
  { name: 'home', page: 'Home', cmd: 'cd ~' },
  { name: 'projects', page: 'Projects', cmd: 'ls projects/' },
  { name: 'experience', page: 'Experience', cmd: 'cat experience.log' },
  { name: 'learning', page: 'Learning', cmd: 'tail -f learning.md' },
  { name: 'contact', page: 'Contact', cmd: 'cat contact.log' },
];

export default function NavLinks({ currentPage, variant = "horizontal" }) {
  const [theme, setTheme] = useState('dark');
  const isVertical = variant === "vertical";

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    const handleThemeChange = () => {
      setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    };

    window.addEventListener('storage', handleThemeChange);
    const observer = new MutationObserver(handleThemeChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      window.removeEventListener('storage', handleThemeChange);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === 'dark';
  
  return (
    <nav className={`font-mono ${isVertical ? 'flex flex-col gap-2' : 'flex flex-wrap gap-4 md:gap-6'}`}>
      {links.map((link) => (
        <Link
          key={link.name}
          to={createPageUrl(link.page)}
          className={`group flex items-center gap-2 transition-colors ${
            currentPage === link.page 
              ? (isDark ? 'text-[#00ff41]' : 'text-emerald-600')
              : (isDark ? 'text-[#888] hover:text-[#00ff41]' : 'text-gray-500 hover:text-emerald-600')
          }`}
        >
          <span className={isDark ? 'text-[#ffb000]' : 'text-amber-600'}>$</span>
          <span>{link.cmd}</span>
        </Link>
      ))}
    </nav>
  );
}