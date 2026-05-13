'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Moon, Sun, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Classes', href: '/classes' },
    { name: 'Subjects', href: '/subjects' },
    { name: 'Lessons', href: '/lessons' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
      scrolled ? 'bg-bg-surface/80 backdrop-blur-xl border-b border-border-token py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-cyan rounded-xl flex items-center justify-center text-black font-black text-xl shadow-lg shadow-cyan/20 group-hover:scale-110 transition-transform">
            M
          </div>
          <span className="font-space-grotesk font-bold text-xl tracking-tight text-text-primary">
            MJ <span className="text-cyan">Academy</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-cyan transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="p-2.5 rounded-xl bg-bg-card border border-border-token text-text-secondary hover:text-yellow-400 transition-colors">
            <Sun size={18} />
          </button>
          <Link href="/admin/login" className="btn-cyan py-2.5 text-sm flex items-center gap-2">
            <LayoutDashboard size={16} />
            Admin Portal
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button className="p-2 text-text-secondary">
            <Sun size={20} />
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-text-primary bg-bg-card border border-border-token rounded-xl"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full bg-bg-surface border-b border-border-token transition-all duration-300 md:hidden overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
      }`}>
        <div className="px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold text-text-primary hover:text-cyan transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-border-token">
            <Link href="/admin/login" className="btn-cyan w-full justify-center py-3">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
