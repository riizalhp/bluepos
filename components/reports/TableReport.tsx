import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, Info, ArrowRight, LayoutGrid,
  TrendingUp, Utensils, MousePointer2, ChevronDown, Eye
} from 'lucide-react';

const MOCK_TABLE_DATA = [
  { id: '1', name: 'Table 1', location: 'Main Branch', totalSale: 4250000, transactionCount: 28 },
  { id: '2', name: 'Table 2', location: 'Main Branch', totalSale: 7750000, transactionCount: 42 },
  { id: '3', name: 'Table 3', location: 'Main Branch', totalSale: 3375000, transactionCount: 19 },
  { id: '4', name: 'VIP 01', location: 'Main Branch', totalSale: 12500000, transactionCount: 8 },
  { id: '5', name: 'Outdoor 5', location: 'Main Branch', totalSale: 2100000, transactionCount: 15 },
  { id: '6', name: 'Table 1', location: 'Store 1', totalSale: 1850000, transactionCount: 12 },
];

export const TableReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    location: true,
    count: true,
    totalSale: true,
    action: true
  });

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredData = MOCK_TABLE_DATA.filter(item => 
    (item.name.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (location === 'All Locations' || item.location === location)
  );

  const totalDineIn = filteredData.reduce((acc, curr) => acc + curr.totalSale, 0);
  const topTable = [...filteredData].sort((a, b) => b.totalSale - a.totalSale)[0];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header & Filters */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <LayoutGrid className="text-primary" size={28} /> Table Report
            </h2>
            <p className="text-sm text-slate-500 mt-1">Analyze revenue and utilization per restaurant table</p>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
             <div className="relative group flex-1 min-w-[180px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary focus:border-primary appearance-none transition-all"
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
                   <option>Yesterday</option>
                   <option>This Month</option>
                   <option>Last Month</option>
                   <option>This Year</option>
                </select>
                <Calendar className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>
          </div>
        </div>
      </div>

      {/* 2. KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-blue-50 text-primary rounded-2xl group-hover:scale-110 transition-transform">
                  <Utensils size={24} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue</span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Dine-in Sales</p>
            <h3 className="text-2xl font-black text-slate-900">{formatCurrency(totalDineIn)}</h3>
         </div>

         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-125"></div>
            <div className="relative z-10">
               <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit mb-4">
                  <TrendingUp size={20} />
               </div>
               <p className="text-xs font-bold text-blue-100 uppercase mb-1 tracking-wider">Top Table</p>
               <h3 className="text-2xl font-black">{topTable?.name || '-'}</h3>
               <p className="text-[10px] text-blue-100/70 font-medium mt-1">Generated {formatCurrency(topTable?.totalSale || 0)}</p>
            </div>
         </div>

         <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-white/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-125"></div>
            <div className="relative z-10">
               <div className="p-2 bg-white/10 backdrop-blur-md rounded-xl w-fit mb-4 text-primary-light">
                  <MousePointer2 size={20} />
               </div>
               <p className="text-xs font-bold text-slate-400 uppercase mb-1 tracking-wider">Utilization Rate</p>
               <h3 className="text-2xl font-black">{filteredData.reduce((acc, c) => acc + c.transactionCount, 0)} Shifts</h3>
               <p className="text-[10px] text-slate-500 font-medium mt-1">Across all tables in this period</p>
            </div>
         </div>
      </div>

      {/* 3. Main Report Card */}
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
                    className="flex items-center gap-2 bg-white border border-slate-200 text-gray-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm"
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
                              <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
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
                 placeholder="Search table name..." 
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
                    {visibleColumns.name && <th className="p-5 pl-8">Table Name</th>}
                    {visibleColumns.location && <th className="p-5">Outlet Location</th>}
                    {visibleColumns.count && <th className="p-5 text-center">Visit Count</th>}
                    {visibleColumns.totalSale && <th className="p-5 text-right pr-8">Total Sales</th>}
                    {visibleColumns.action && <th className="p-5 text-center">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition group">
                          {visibleColumns.name && (
                            <td className="p-5 pl-8">
                               <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary font-black text-xs border border-primary/10">
                                     {item.name.charAt(0)}
                                  </div>
                                  <span className="font-bold text-slate-900">{item.name}</span>
                               </div>
                            </td>
                          )}
                          {visibleColumns.location && (
                            <td className="p-5 text-slate-600 font-medium italic text-xs">
                               <div className="flex items-center gap-1.5 opacity-70">
                                  <MapPin size={14} /> {item.location}
                                </div>
                            </td>
                          )}
                          {visibleColumns.count && (
                             <td className="p-5 text-center">
                                <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-lg font-black text-[10px]">
                                   {item.transactionCount} Shifts
                                </span>
                             </td>
                          )}
                          {visibleColumns.totalSale && (
                             <td className="p-5 text-right font-black text-slate-900 pr-8">
                                {formatCurrency(item.totalSale)}
                             </td>
                          )}
                          {visibleColumns.action && (
                            <td className="p-5 text-center">
                               <button className="text-primary hover:bg-primary-50 p-2 rounded-xl transition shadow-sm bg-white border border-slate-100" title="View Shift History">
                                  <Eye size={16} />
                               </button>
                            </td>
                          )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan={5} className="p-20 text-center text-slate-400">
                          <LayoutGrid size={48} className="mx-auto mb-3 opacity-10" />
                          <p className="font-bold text-slate-600">No table data found</p>
                          <p className="text-xs">Adjust your filters to see more results</p>
                       </td>
                    </tr>
                  )}
               </tbody>
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                    <td colSpan={visibleColumns.location ? 2 : 1} className="p-5 pl-8 uppercase tracking-widest text-[10px] text-slate-400 font-black">Report Total Summary</td>
                    {visibleColumns.count && <td className="p-5 text-center">{filteredData.reduce((acc, c) => acc + c.transactionCount, 0)} Shifts</td>}
                    {visibleColumns.totalSale && <td className="p-5 text-right pr-8 text-lg">{formatCurrency(totalDineIn)}</td>}
                    {visibleColumns.action && <td></td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <Info size={14} className="text-primary" />
               Current View: <span className="text-slate-900 font-black">{filteredData.length} Meja</span>
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400 disabled:opacity-30"><ChevronLeft size={16} /></button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400 disabled:opacity-30"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Audit Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 flex items-start gap-4">
            <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 text-primary shrink-0">
               <LayoutGrid size={24} />
            </div>
            <div>
               <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-500 mb-2">Manager Insight</h4>
               <p className="text-sm text-slate-600 leading-relaxed">
                  Tables with low <strong>Total Sale</strong> but high <strong>Visit Count</strong> may indicate a high number of small ticket items or "hangout" tables. Evaluate if these tables require a minimum spend or time limit during peak hours.
               </p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest text-[10px]">
               <Info size={18} className="text-primary" /> About Table Tracking
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Invoices marked as <strong>Draft</strong> are excluded from totals until finalized.</p>
               </div>
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Service charges applied to specific tables are included in the <strong>Total Sales</strong> column.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
