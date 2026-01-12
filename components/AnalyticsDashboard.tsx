
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', visits: 400, conversions: 24, revenue: 2400 },
  { name: 'Tue', visits: 300, conversions: 13, revenue: 2210 },
  { name: 'Wed', visits: 200, conversions: 98, revenue: 2290 },
  { name: 'Thu', visits: 278, conversions: 39, revenue: 2000 },
  { name: 'Fri', visits: 189, conversions: 48, revenue: 2181 },
  { name: 'Sat', visits: 239, conversions: 38, revenue: 2500 },
  { name: 'Sun', visits: 349, conversions: 43, revenue: 2100 },
];

const StatsCard = ({ title, value, change, trend }: { title: string, value: string, change: string, trend: 'up' | 'down' }) => (
  <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">{title}</p>
    <div className="flex items-end justify-between">
      <h4 className="text-3xl font-serif text-slate-900">{value}</h4>
      <div className={`flex items-center text-sm font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
        <span>{change}</span>
        <svg className={`w-4 h-4 ml-1 ${trend === 'down' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </div>
    </div>
  </div>
);

const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
        <div>
          <h2 className="text-4xl font-serif text-slate-900">Studio Analytics</h2>
          <p className="text-slate-500 mt-2">Overview of business performance and engagement.</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-slate-400 font-medium">Auto-updating every 5m</span>
          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatsCard title="Monthly Visits" value="12,482" change="+12.5%" trend="up" />
        <StatsCard title="Active Inquiries" value="48" change="+8.2%" trend="up" />
        <StatsCard title="Conversion Rate" value="4.2%" change="-1.2%" trend="down" />
        <StatsCard title="Total Revenue" value="$42,900" change="+18.4%" trend="up" />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
          <h5 className="text-xl font-bold mb-8 text-slate-900">Weekly Traffic</h5>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="visits" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorVisits)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
          <h5 className="text-xl font-bold mb-8 text-slate-900">Project Conversions</h5>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="conversions" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="mt-12 p-10 bg-slate-900 rounded-[2.5rem] text-white">
        <div className="flex items-center justify-between mb-8">
          <h5 className="text-xl font-bold">Recent Leads</h5>
          <button className="text-sm font-bold text-indigo-400 hover:text-indigo-300">Export CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-xs font-bold uppercase tracking-widest border-b border-slate-800">
                <th className="pb-4">Name</th>
                <th className="pb-4">Service</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-right">Budget</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { name: 'Sarah Miller', service: 'Brand Identity', status: 'Pending', budget: '$5,000' },
                { name: 'TechFlow Inc.', service: 'UI/UX Design', status: 'In Discussion', budget: '$12,500' },
                { name: 'EcoWare', service: 'Digital Strategy', status: 'Closed', budget: '$2,200' },
                { name: 'Julian Reed', service: 'Brand Identity', status: 'Active', budget: '$8,000' }
              ].map((lead, idx) => (
                <tr key={idx} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4 font-medium">{lead.name}</td>
                  <td className="py-4 text-slate-400">{lead.service}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                      lead.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 
                      lead.status === 'Closed' ? 'bg-slate-500/10 text-slate-500' :
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 text-right font-serif text-indigo-400">{lead.budget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
