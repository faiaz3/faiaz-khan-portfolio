import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { navItems, profileData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#top');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const allSectionIds = ['top', ...navItems.map((i) => i.href.replace('#', ''))];

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      if (window.scrollY < 100) {
        setActiveHref('#top');
        return;
      }

      for (let i = allSectionIds.length - 1; i >= 0; i--) {
        const id = allSectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveHref(`#${id}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const fullNavLinks = [{ label: 'Home', href: '#top' }, ...navItems];

  return (
    <header
      style={{
        backgroundColor: scrolled ? 'var(--bg-nav)' : 'transparent',
        borderColor: scrolled ? 'var(--border-color)' : 'transparent',
      }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-350 ${
        scrolled ? 'backdrop-blur-md border-b shadow-lg' : ''
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between"
        aria-label="Main Navigation"
      >
        {/* Left: Brand Logo with Purple Code Icon (</>) */}
        <a
          href="#top"
          onClick={() => setActiveHref('#top')}
          className="flex items-center gap-2.5 font-extrabold tracking-tight text-lg text-theme-primary group focus:outline-none"
        >
          <span className="font-mono font-bold text-xl text-theme-accent tracking-tighter flex items-center">
            &lt;/&gt;
          </span>
          <span className="tracking-tight">{profileData.name}</span>
        </a>

        {/* Center: Navigation Links with Purple Bottom Underline on Active Link */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {fullNavLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative py-2 text-xs lg:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-theme-primary font-semibold'
                    : 'text-theme-secondary hover:text-theme-primary'
                }`}
              >
                {item.label}
                <span
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent-start), var(--accent-end))',
                  }}
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Right: Theme Toggle Button + Rounded Purple CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            }
            title={
              theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            }
            className="btn-outline-theme w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#8B78FF]" />
            ) : (
              <Moon className="w-4 h-4 text-[#6C5CE7]" />
            )}
          </button>

          <a
            href="#contact"
            className="btn-purple-gradient inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs lg:text-sm font-semibold"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls: Theme Toggle + Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            }
            className="btn-outline-theme w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#8B78FF]" />
            ) : (
              <Moon className="w-4 h-4 text-[#6C5CE7]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="btn-outline-theme p-2 rounded-lg text-theme-primary focus:outline-none"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
          }}
          className="md:hidden border-b px-4 pt-2 pb-6 space-y-1 shadow-xl"
        >
          {fullNavLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setIsOpen(false);
                }}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'badge-theme font-semibold'
                    : 'text-theme-secondary hover:text-theme-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="btn-purple-gradient w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
