
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, Star, TrendingUp, 
  ShoppingBag, Award, Info, ChevronDown, Utensils
} from 'lucide-react';

const MOCK_STAFF_DATA = [
  { id: '1', name: 'John Waiter', location: 'Main Branch', totalOrders: 156, totalValue: 12500000, avgRating: 4.8 },
  { id: '2', name: 'Susan Server', location: 'Main Branch', totalOrders: 142, totalValue: 11200000, avgRating: 4.9 },
  { id: '3', name: 'Budi Runner', location: 'Store 1', totalOrders: 89, totalValue: 4500000, avgRating: 4.5 },
  { id: '4', name: 'Ani Waitress', location: 'Main Branch', totalOrders: 128, totalValue: 9800000, avgRating: 4.7 },
  { id: '5', name: 'Kevin Staff', location: 'Store 1', totalOrders: 65, totalValue: 3200000, avgRating: 4.6 },
];

export const ServiceStaffReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    location: true,
    orders: true,
    value: true,
    rating: true,
    action: true
  });

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredData = MOCK_STAFF_DATA.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (location === 'All Locations' || item.location === location)
  );

  const totalValue = filteredData.reduce((acc, curr) => acc + curr.totalValue, 0);
  const totalOrders = filteredData.reduce((acc, curr) => acc + curr.totalOrders, 0);
  const topStaff = [...filteredData].sort((a, b) => b.totalValue - a.totalValue)[0];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header & Filters */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <Utensils className="text-primary" size={28} /> Service Staff Report
            </h2>
            <p className="text-sm text-slate-500 mt-1">Monitor productivity and service quality of your floor team</p>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
             <div className="relative group flex-1 min-w-[180px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                   <option>All Locations</option>
                   <option>Main Branch</option>
                   <option>Store 1</option>
                </select>
                <MapPin className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>

             <div className="relative group flex-1 min-w-[180px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                >
                   <option>Today</option>
                   <option>This Week</option>
                   <option>This Month</option>
                   <option>Last Month</option>
                </select>
                <Calendar className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>
          </div>
        </div>
      </div>

      {/* 2. Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-blue-50 text-primary rounded-2xl group-hover:scale-110 transition-transform">
                  <ShoppingBag size={24} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Efficiency</span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Orders Served</p>
            <h3 className="text-2xl font-black text-slate-900">{totalOrders} Orders</h3>
         </div>

         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-125"></div>
            <div className="relative z-10">
               <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit mb-4">
                  <Award size={20} />
               </div>
               <p className="text-xs font-bold text-blue-100 uppercase mb-1 tracking-wider">Top Server</p>
               <h3 className="text-2xl font-black truncate">{topStaff?.name || '-'}</h3>
               <p className="text-[10px] text-blue-100/70 font-medium mt-1">Generated {formatCurrency(topStaff?.totalValue || 0)}</p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:border-emerald-200 transition-all">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <Star size={24} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quality</span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Avg. Team Rating</p>
            <h3 className="text-2xl font-black text-slate-900">4.7 / 5.0</h3>
         </div>
      </div>

      {/* 3. Main Data Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
         {/* Toolbar */}
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2 text-slate-500 hover:text-primary transition" title="Print"><Printer size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-success transition" title="Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-danger transition" title="PDF"><Download size={18} /></button>
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowColMenu(!showColMenu)}
                    className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm"
                  >
                     <Columns size={16} /> <span>Columns</span>
                  </button>
                  {showColMenu && (
                     <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 grid grid-cols-1 gap-1 animate-fade-in">
                        {Object.keys(visibleColumns).map(col => (
                           <label key={col} className="flex items-center px-3 py-2 hover:bg-slate-50 rounded-xl cursor-pointer group transition-colors">
                              <input 
                                 type="checkbox" 
                                 checked={visibleColumns[col as keyof typeof visibleColumns]} 
                                 onChange={() => toggleColumn(col as keyof typeof visibleColumns)}
                                 className="rounded border-slate-300 text-primary focus:ring-primary mr-3 w-4 h-4" 
                              />
                              <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="relative w-full lg:w-64">
               <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
               <input 
                 type="text" 
                 placeholder="Search staff name..." 
                 className="w-full bg-white border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
         </div>

         {/* Table Content */}
         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                    {visibleColumns.name && <th className="p-5 pl-8">Staff Name</th>}
                    {visibleColumns.location && <th className="p-5">Location</th>}
                    {visibleColumns.orders && <th className="p-5 text-center">Orders Served</th>}
                    {visibleColumns.rating && <th className="p-5 text-center">Avg Rating</th>}
                    {visibleColumns.value && <th className="p-5 text-right pr-8">Total Sales Value</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition group">
                          {visibleColumns.name && (
                            <td className="p-5 pl-8">
                               <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                                     <img src={`https://ui-avatars.com/api/?name=${item.name.replace(' ', '+')}&background=random`} alt="" className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                     <span className="font-bold text-slate-900 block">{item.name}</span>
                                     <span className="text-[10px] text-slate-400 font-black uppercase">Staff ID: S-{item.id}00</span>
                                  </div>
                               </div>
                            </td>
                          )}
                          {visibleColumns.location && (
                            <td className="p-5 text-slate-600 font-medium">
                               <div className="flex items-center gap-1.5 opacity-70">
                                  <MapPin size={14} /> {item.location}
                                </div>
                            </td>
                          )}
                          {visibleColumns.orders && (
                             <td className="p-5 text-center">
                                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-black text-xs">
                                   {item.totalOrders}
                                </span>
                             </td>
                          )}
                          {visibleColumns.rating && (
                             <td className="p-5 text-center">
                                <div className="flex items-center justify-center gap-1">
                                   <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                   <span className="font-bold text-slate-900">{item.avgRating}</span>
                                </div>
                             </td>
                          )}
                          {visibleColumns.value && (
                             <td className="p-5 text-right font-black text-slate-900 pr-8">
                                {formatCurrency(item.totalValue)}
                             </td>
                          )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan={5} className="p-20 text-center text-slate-400">
                          <User size={48} className="mx-auto mb-3 opacity-10" />
                          <p className="font-bold text-slate-600">No staff performance data found</p>
                       </td>
                    </tr>
                  )}
               </tbody>
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                    <td colSpan={2} className="p-5 pl-8 uppercase tracking-widest text-[10px] text-slate-400 font-black">Performance Summary</td>
                    {visibleColumns.orders && <td className="p-5 text-center">{totalOrders} Orders</td>}
                    {visibleColumns.rating && <td className="p-5 text-center">4.74 Team Avg</td>}
                    {visibleColumns.value && <td className="p-5 text-right pr-8 text-lg">{formatCurrency(totalValue)}</td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <Info size={14} className="text-primary" />
               Current View: <span className="text-slate-900 font-black">{filteredData.length} Staff members</span>
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={16} /></button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Manager Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-2xl">
               <TrendingUp size={24} className="text-blue-400" />
            </div>
            <div>
               <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-300 mb-2">Service Audit Insight</h4>
               <p className="text-sm text-slate-300 leading-relaxed">
                  High <strong>Total Sales Value</strong> combined with low <strong>Total Orders</strong> indicates a staff member who is successful at upselling or handling large groups (VIPs). Reward quality over just quantity.
               </p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest text-[10px]">
               <Info size={18} className="text-primary" /> About Service Staff Tracking
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Staff members are assigned to orders in the <strong>Add Sale</strong> or <strong>POS</strong> screen.</p>
               </div>
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Average ratings are pulled from integrated customer feedback tools or manual supervisor entry.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
