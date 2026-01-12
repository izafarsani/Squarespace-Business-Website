
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 bg-indigo-600 rounded-[3rem] text-center text-white shadow-2xl shadow-indigo-600/30">
        <div className="mb-6 inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-4xl font-serif mb-4">Message Received!</h2>
        <p className="text-indigo-100 text-lg mb-8 max-w-md mx-auto">
          Our team is already reviewing your project brief. We'll get back to you within 24 hours to schedule an intro call.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-indigo-50 transition-colors"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-slate-900 rounded-[3rem] overflow-hidden grid lg:grid-cols-2 shadow-2xl shadow-slate-900/40">
        <div className="p-12 lg:p-20 text-white flex flex-col justify-between space-y-12">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">Get in touch</h2>
            <h3 className="text-5xl font-serif leading-tight">Ready to start your next chapter?</h3>
            <p className="mt-6 text-slate-400 text-lg max-w-md leading-relaxed">
              We're excited to learn about your project. Fill out the form and let's illuminate your brand together.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Email Us</p>
                <p className="text-lg">hello@lumina.studio</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Studio</p>
                <p className="text-lg">Austin, TX — 78701</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-12 lg:p-20">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-500">Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-0 py-3 bg-transparent border-b border-slate-200 focus:border-indigo-600 transition-colors focus:outline-none text-slate-900" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-500">Email Address</label>
                <input 
                  required
                  type="email" 
                  placeholder="john@company.com"
                  className="w-full px-0 py-3 bg-transparent border-b border-slate-200 focus:border-indigo-600 transition-colors focus:outline-none text-slate-900" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">Interested In</label>
              <select className="w-full px-0 py-3 bg-transparent border-b border-slate-200 focus:border-indigo-600 transition-colors focus:outline-none text-slate-900 appearance-none cursor-pointer">
                <option>Brand Identity</option>
                <option>UI/UX Design</option>
                <option>Digital Strategy</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">Project Details</label>
              <textarea 
                rows={4}
                required
                placeholder="Tell us about your project goals..."
                className="w-full px-0 py-3 bg-transparent border-b border-slate-200 focus:border-indigo-600 transition-colors focus:outline-none text-slate-900 resize-none"
              ></textarea>
            </div>

            <button 
              disabled={status === 'submitting'}
              type="submit"
              className="w-full py-5 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-600/20 flex items-center justify-center disabled:opacity-50"
            >
              {status === 'submitting' ? (
                <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white/20 border-t-white rounded-full" viewBox="0 0 24 24"></svg>
              ) : null}
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
