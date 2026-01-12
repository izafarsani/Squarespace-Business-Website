
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">Lumina</span>
            </Link>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              Illuminating brand potential through high-speed digital innovation and iconic visual identity. Built for the next generation of founders.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'Dribbble', 'LinkedIn', 'Instagram'].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center hover:border-indigo-600 hover:text-indigo-600 transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-slate-400 group-hover:bg-indigo-600 transition-colors rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h6 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-6">Explore</h6>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><button onClick={() => window.scrollTo(0,0)} className="hover:text-indigo-600 transition-colors">Our Story</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Selected Work</button></li>
              <li><Link to="/dashboard" className="hover:text-indigo-600 transition-colors">Business Dashboard</Link></li>
              <li><button className="hover:text-indigo-600 transition-colors">Careers</button></li>
            </ul>
          </div>

          <div>
            <h6 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-6">Support</h6>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><button className="hover:text-indigo-600 transition-colors">Help Center</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Contact Support</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Privacy Policy</button></li>
              <li><button className="hover:text-indigo-600 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 border-t border-slate-100 text-xs text-slate-400 font-medium">
          <p>© {new Date().getFullYear()} Lumina Creative Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Built with React + Gemini AI</span>
            <span>Austin, Texas</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
