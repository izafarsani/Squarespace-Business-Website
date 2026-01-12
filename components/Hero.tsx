
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 blur-3xl pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest animate-fade-in">
            New Vision. Bold Impact.
          </div>
          <h1 className="text-6xl md:text-7xl font-serif leading-tight text-slate-900">
            Illuminating <span className="text-indigo-600 italic">Brand</span> Potential.
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
            We are a boutique creative studio focused on building iconic brands and seamless digital experiences for high-growth companies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 text-center"
            >
              Start a Project
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-full font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-all text-center"
            >
              Our Expertise
            </button>
          </div>
          
          <div className="flex items-center space-x-8 pt-8 grayscale opacity-50">
            <div className="text-sm font-bold tracking-widest uppercase">Trusted By:</div>
            <div className="flex items-center space-x-6 text-xl font-serif">
              <span>Vertex</span>
              <span>Luma</span>
              <span>Aether</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-2xl -z-10 group-hover:scale-105 transition-transform duration-500"></div>
          <img 
            src="https://picsum.photos/800/1000?random=1" 
            alt="Creative Work" 
            className="w-full h-[600px] object-cover rounded-2xl shadow-2xl transition-transform duration-700 group-hover:translate-y-[-10px]"
          />
          <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-xl max-w-xs border border-white/50">
            <p className="text-sm font-semibold text-slate-900">"Lumina transformed our vision into a market-leading digital product in less than 3 months."</p>
            <div className="mt-4 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://picsum.photos/100/100?random=2" alt="Avatar" />
              </div>
              <div className="text-xs">
                <p className="font-bold">Julianne Reed</p>
                <p className="text-slate-500">Founder, Vertex Systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
