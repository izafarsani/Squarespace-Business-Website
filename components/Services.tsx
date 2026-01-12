
import React from 'react';

const services = [
  {
    title: 'Brand Identity',
    description: 'We craft unique visual languages that resonate with your audience and build lasting trust.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.172-1.172a4 4 0 115.656 5.656L15.656 13M9 11l1.172-1.172a4 4 0 115.656 5.656L13.656 17" />
      </svg>
    ),
    features: ['Logo Systems', 'Color Strategy', 'Guidelines']
  },
  {
    title: 'UI/UX Design',
    description: 'User-centric interfaces that combine high-end aesthetics with seamless functional flows.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    features: ['Web Apps', 'Mobile UI', 'Prototyping']
  },
  {
    title: 'Digital Strategy',
    description: 'Growth-focused marketing strategies to ensure your brand shines in the digital landscape.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    features: ['SEO Audit', 'Campaigns', 'Social Content']
  }
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-600 mb-4">What we do</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">Comprehensive creative solutions for the modern era.</h3>
        </div>
        <p className="text-slate-500 max-w-xs text-sm leading-relaxed">
          From concept to completion, we partner with you to deliver results that matter.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="group p-10 bg-white border border-slate-100 rounded-3xl hover:border-indigo-600 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-indigo-600/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] scale-150 group-hover:scale-[2] transition-transform duration-700 text-indigo-600">
              {service.icon}
            </div>
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
              {service.icon}
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
            <p className="text-slate-500 leading-relaxed mb-8">{service.description}</p>
            <ul className="space-y-3">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-center text-sm font-medium text-slate-700">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-3"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
