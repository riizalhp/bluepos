
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, Legend 
} from 'recharts';
import { 
  Printer, Filter, Calendar, MapPin, 
  TrendingUp, Package, Search, Award, 
  ChevronDown, Info, ShoppingCart
} from 'lucide-react';

const MOCK_TRENDING_DATA = [
  { name: 'Blueberry-Ginger Mojito', sku: 'BV-001', sold: 452, category: 'Beverage' },
  { name: 'Chicken Doner Pita', sku: 'FD-022', sold: 385, category: 'Food' },
  { name: 'Lamb Doner Salad', sku: 'FD-025', sold: 312, category: 'Food' },
  { name: 'Hazelnut Latte', sku: 'BV-009', sold: 298, category: 'Beverage' },
  { name: 'Avocado Toast', sku: 'FD-012', sold: 245, category: 'Food' },
  { name: 'Premium Coffee Beans', sku: 'CB-101', sold: 188, category: 'Merch' },
  { name: 'Ceramic Mug White', sku: 'MG-002', sold: 124, category: 'Merch' },
];

export const TrendingProductsReport: React.FC = () => {
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');

  const topProduct = MOCK_TRENDING_DATA[0];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      
      {/* 1. Header & Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Trending Products</h2>
          <p className="text-sm text-slate-500 mt-1">Identify your top-selling items by quantity</p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
           {/* Location Filter */}
           <div className="relative group">
              <select 
                className="pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-primary focus:border-primary appearance-none min-w-[180px] transition-all"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                 <option>All Locations</option>
                 <option>Jakarta HQ</option>
                 <option>Store 1 (Sudirman)</option>
              </select>
              <MapPin className="absolute left-3 top-3 text-slate-400" size={16} />
              <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={14} />
           </div>

           {/* Date Filter */}
           <div className="relative group">
              <select 
                className="pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-primary focus:border-primary appearance-none min-w-[180px] transition-all"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                 <option>Today</option>
                 <option>This Week</option>
                 <option>This Month</option>
                 <option>Last Month</option>
                 <option>Custom Range</option>
              </select>
              <Calendar className="absolute left-3 top-3 text-slate-400" size={16} />
              <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={14} />
           </div>

           {/* Print Action */}
           <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-dark transition shadow-lg shadow-primary/20">
              <Printer size={18} /> <span>Print Report</span>
           </button>
        </div>
      </div>

      {/* 2. Highlight KPI & Chart Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left: Top Performer Card */}
        <div className="xl:col-span-1 space-y-6">
           <div className="bg-primary-gradient p-8 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
              <div className="relative z-10 flex flex-col h-full">
                 <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl w-fit mb-6 border border-white/10">
                    <Award size={32} className="text-yellow-300" />
                 </div>
                 <p className="text-blue-100 text-sm font-bold uppercase tracking-widest mb-1">Most Wanted Menu</p>
                 <h3 className="text-2xl font-extrabold leading-tight mb-4">{topProduct.name}</h3>
                 
                 <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-4">
                       <div className="bg-white/10 p-4 rounded-2xl flex-1 border border-white/10">
                          <p className="text-[10px] text-blue-100 uppercase font-bold mb-1">Units Sold</p>
                          <p className="text-3xl font-black">{topProduct.sold}</p>
                       </div>
                       <div className="bg-white/10 p-4 rounded-2xl flex-1 border border-white/10">
                          <p className="text-[10px] text-blue-100 uppercase font-bold mb-1">Status</p>
                          <p className="text-lg font-bold flex items-center gap-1">
                             <TrendingUp size={18} /> +12%
                          </p>
                       </div>
                    </div>
                    <p className="text-xs text-blue-100/70 italic flex items-center gap-2">
                       <Info size={12} /> This product accounts for 18% of your total volume.
                    </p>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Bar Chart */}
        <div className="xl:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-lg font-extrabold text-slate-900">Top Trending Products</h3>
                 <p className="text-sm text-slate-400">Ranking by total units sold</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                 <div className="w-3 h-3 bg-primary rounded-full"></div>
                 Total unit sold
              </div>
           </div>
           
           <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={MOCK_TRENDING_DATA} layout="vertical" margin={{ left: 20, right: 40, top: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                       dataKey="name" 
                       type="category" 
                       width={150} 
                       tick={{fontSize: 12, fontWeight: 600, fill: '#64748b'}} 
                       axisLine={false} 
                       tickLine={false} 
                    />
                    <Tooltip 
                       cursor={{fill: '#f8fafc'}}
                       contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                       formatter={(value: number) => [`${value} Units`, 'Sold Quantity']}
                    />
                    <Bar dataKey="sold" fill="#2463eb" radius={[0, 8, 8, 0]} barSize={24}>
                       {MOCK_TRENDING_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#2463eb' : '#94a3b8'} fillOpacity={1 - (index * 0.1)} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* 3. Detailed Data Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <h3 className="font-extrabold text-slate-800 flex items-center gap-2">
               <Package size={20} className="text-primary" /> Product Breakdown
            </h3>
            <div className="relative w-full sm:w-64">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
               <input type="text" placeholder="Search menu..." className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-primary focus:border-primary shadow-sm" />
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  <tr>
                     <th className="p-4 border-b border-slate-100 pl-8">Rank</th>
                     <th className="p-4 border-b border-slate-100">Product Name</th>
                     <th className="p-4 border-b border-slate-100">Category</th>
                     <th className="p-4 border-b border-slate-100">SKU</th>
                     <th className="p-4 border-b border-slate-100 text-right pr-8">Total Qty Sold</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {MOCK_TRENDING_DATA.map((item, index) => (
                     <tr key={index} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 pl-8">
                           <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${index < 3 ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'}`}>
                              #{index + 1}
                           </div>
                        </td>
                        <td className="p-4 font-bold text-slate-900">{item.name}</td>
                        <td className="p-4">
                           <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold uppercase tracking-tight">
                              {item.category}
                           </span>
                        </td>
                        <td className="p-4 font-mono text-xs text-slate-400">{item.sku}</td>
                        <td className="p-4 text-right pr-8">
                           <div className="flex items-center justify-end gap-2">
                              <span className="font-extrabold text-slate-900">{item.sold}</span>
                              <span className="text-xs text-slate-400">units</span>
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
         
         <div className="p-4 bg-slate-50/30 border-t border-slate-50 flex justify-center">
            <button className="text-xs font-bold text-primary hover:underline flex items-center gap-2">
               Load More Insights <ChevronDown size={14} />
            </button>
         </div>
      </div>

    </div>
  );
};
