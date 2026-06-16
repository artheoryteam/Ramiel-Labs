import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Sparkles, Building2 } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenAdmin: () => void;
}

export default function Header({ darkMode, setDarkMode, onOpenAdmin }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'What We Do', href: '#what-we-do' },
    { name: 'Manual vs Automated', href: '#comparison' },
    { name: 'ROI Calculator', href: '#roi-calculator' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Who This Is For', href: '#who-this-is-for' },
    { name: 'Store Showcase', href: '#testimonials' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-900/90 dark:bg-brand-950/90 light:bg-white/90 backdrop-blur-md shadow-lg border-b border-white/5 dark:border-white/5 light:border-black/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-md group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5.5 h-5.5 text-white animate-pulse" />
              <div className="absolute -inset-0.5 bg-gradient-to-br from-brand-300 to-brand-500 rounded-xl blur-sm opacity-30 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold tracking-wider text-xl bg-gradient-to-r from-white via-neutral-100 to-brand-200 dark:from-white dark:to-brand-200 light:from-brand-950 light:to-brand-800 bg-clip-text text-transparent">
                RAMIEL LABS
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-brand-300 dark:text-brand-300 light:text-brand-600 font-bold -mt-0.5">
                Etsy Automation
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-medium text-sm text-neutral-300 hover:text-white dark:text-neutral-300 dark:hover:text-white light:text-brand-800 light:hover:text-brand-950 transition-colors duration-200 uppercase tracking-wider text-[11px]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Tools (Theme toggle, Admin key, CTA) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-100 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-brand-800 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Secret Portal Button (for owner validation) */}
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl bg-white/5 dark:bg-white/5 light:bg-neutral-100 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-neutral-200 text-brand-300 dark:text-brand-300 light:text-brand-700 transition-colors duration-200 text-xs flex items-center gap-1.5 font-mono"
              title="Open Admin Lead Desk"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Admin Desk</span>
            </button>

            <a
              href="#booking-engine"
              className="relative px-5 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 transition-all duration-300 shadow-[0_4px_20px_rgba(73,99,131,0.25)] hover:shadow-[0_4px_25px_rgba(73,99,131,0.4)] hover:scale-[1.02]"
            >
              Book Strategy Call
            </a>
          </div>

          {/* Mobile menu button & Theme toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-brand-800"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-neutral-100 text-brand-300 dark:text-brand-300 light:text-brand-700 text-xs"
              title="Open Admin Lead Desk"
            >
              <Building2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-brand-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-4 pt-4 pb-6 bg-neutral-900/95 dark:bg-brand-950/95 light:bg-white/95 backdrop-blur-lg border-b border-white/5 dark:border-white/5 light:border-black/5 shadow-2xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-sans font-medium text-base text-neutral-300 hover:text-white dark:text-neutral-300 dark:hover:text-white light:text-brand-800 light:hover:text-brand-950 py-2 border-b border-white/5 dark:border-white/5 light:border-neutral-100 uppercase tracking-widest text-[12px]"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking-engine"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-lg font-display font-bold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-brand-500 to-brand-600 shadow-md"
            >
              Book Strategy Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
