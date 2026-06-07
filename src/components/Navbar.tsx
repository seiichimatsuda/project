import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'プロダクト', path: '/' },
    { name: 'ダッシュボード', path: '/dashboard' },
    { name: 'リード管理', path: '/leads' },
    { name: 'キャンペーン', path: '/campaigns' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:scale-110 transition-transform">
            <Zap size={20} className="text-white" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-slate-900">AcquireAI</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path ? 'text-primary' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/dashboard" 
            className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            無料で始める <ChevronRight size={16} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 md:hidden flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-slate-900 py-2 border-b border-slate-50"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/dashboard"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-primary text-white px-6 py-3 rounded-xl text-center font-bold mt-2"
          >
            無料で始める
          </Link>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;