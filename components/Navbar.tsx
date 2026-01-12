
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      window.location.hash = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center transition-transform group-hover:rotate-12">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">Lumina</span>
        </Link>

        <div className="hidden md:flex items-center space-x-10 text-sm font-medium">
          <button onClick={() => handleScrollTo('services')} className="text-slate-600 hover:text-indigo-600 transition-colors">Services</button>
          <button onClick={() => handleScrollTo('contact')} className="text-slate-600 hover:text-indigo-600 transition-colors">Contact</button>
          <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600 transition-colors">Analytics</Link>
          <button 
            onClick={() => handleScrollTo('contact')}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-full hover:bg-indigo-600 transition-all active:scale-95 shadow-lg shadow-slate-900/10"
          >
            Get a Quote
          </button>
        </div>

        <button className="md:hidden text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
