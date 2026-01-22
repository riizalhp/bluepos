
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, Tag, Receipt, 
  TrendingDown, Info, BarChart3, PieChart as PieChartIcon, 
  DollarSign, ArrowRight, RefreshCcw
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, Legend 
} from 'recharts';

const MOCK_EXPENSE_CHART = [
  { name: 'Jan', total: 4500000 },
  { name: 'Feb', total: 5200000 },
  { name: 'Mar', total: 4800000 },
  { name: 'Apr', total: 6100000 },
  { name: 'May', total: 5500000 },
  { name: 'Jun', total: 7200000 },
];

const MOCK_CATEGORY_SUMMARY = [
  { id: '1', category: 'Employee Salaries', code: 'EXP-SAL', total: 12000000, percentage: 45 },
  { id: '2', category: 'Electricity & Water', code: 'EXP-UTIL', total: 3500000, percentage: 13 },
  { id: '3', category: 'Rent & Premises', code: 'EXP-RENT', total: 8000000, percentage: 30 },
  { id: '4', category: 'Marketing & Ads', code: 'EXP-MKT', total: 1500000, percentage: 6 },
  { id: '5', category: 'Maintenance', code: 'EXP-MNT', total: 1200000, percentage: 5 },
  { id: '6', category: 'Office Supplies', code: 'EXP-ADM', total: 450000, percentage: 1 },
];

export const ExpenseReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [location, setLocation] = useState('All Locations');
  
  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredCategories = MOCK_CATEGORY_SUMMARY.filter(item => 
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalExpense = filteredCategories.reduce((acc, curr) => acc + curr.total, 0);

  const COLORS = ['#2463eb', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#64748b'];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Expense Report</h2>
          <p className="text-sm text-slate-500 mt-1">Analyze operational costs and overhead trends</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition border
               ${showFilters ? 'bg-primary-50 border-primary-200 text-primary' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
           >
             <Filter size={18} /> {showFilters ? 'Hide Filters' : 'Filters'}
           </button>
           <button className="flex-1 md:flex-none bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-dark transition shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
              <Printer size={18} /> Print
           </button>
        </div>
      </div>

      {/* 2. Top Summary KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
               <TrendingDown size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Operational Expense</p>
               <h3 className="text-2xl font-black text-slate-900">{formatCurrency(totalExpense)}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
               <Receipt size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Expense Categories</p>
               <h3 className="text-2xl font-black text-slate-900">{MOCK_CATEGORY_SUMMARY.length} active groups</h3>
            </div>
         </div>
         <div className="bg-primary-gradient p-6 rounded-2xl shadow-lg shadow-primary/20 flex items-center gap-4 text-white">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
               <BarChart3 size={24} />
            </div>
            <div className="text-xs leading-relaxed">
               <p className="font-bold mb-0.5 uppercase tracking-widest">Financial Insight</p>
               <p className="opacity-90">Salaries account for 45% of your total overhead this month.</p>
            </div>
         </div>
      </div>

      {/* 3. Filters */}
      {showFilters && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 animate-slide-up">
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Calendar size={14} /> Date Range
              </label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
           </div>
           
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <MapPin size={14} /> Location
              </label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Tag size={14} /> Category
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Categories</option>
                 <option>Salaries</option>
                 <option>Utilities</option>
                 <option>Rent</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Search size={14} /> Search Category
              </label>
              <div className="relative">
                 <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="E.g. Electricity..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>
        </div>
      )}

      {/* 4. Trend Chart Section */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
         <div className="flex items-center justify-between mb-8">
            <div>
               <h3 className="text-lg font-black text-slate-900">Expense Trend</h3>
               <p className="text-sm text-slate-400">Total operational spend over time</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  Total Expense
               </div>
            </div>
         </div>
         <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={MOCK_EXPENSE_CHART}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `Rp ${val/1000000}M`} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="total" fill="#2463eb" radius={[6, 6, 0, 0]} barSize={40} />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* 5. Category Summary Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2.5 text-slate-500 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-success transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-danger transition" title="Export PDF"><Download size={18} /></button>
               </div>
               <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition">
                  <Columns size={16} /> <span>Columns</span>
               </button>
            </div>
            
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
               Showing Summary by Category
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                     <th className="p-4 pl-8">Expense Categories</th>
                     <th className="p-4 text-center">Category Code</th>
                     <th className="p-4 text-right">Contribution (%)</th>
                     <th className="p-4 text-right pr-8">Total Expense</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredCategories.length > 0 ? (
                     filteredCategories.map((item, index) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition group">
                           <td className="p-4 pl-8">
                              <div className="flex items-center gap-3">
                                 <div className="w-1.5 h-6 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                                 <span className="font-bold text-slate-800">{item.category}</span>
                              </div>
                           </td>
                           <td className="p-4 text-center font-mono text-xs text-slate-400">{item.code}</td>
                           <td className="p-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.percentage}%`, backgroundColor: COLORS[index % COLORS.length] }}></div>
                                 </div>
                                 <span className="font-bold text-slate-500">{item.percentage}%</span>
                              </div>
                           </td>
                           <td className="p-4 text-right pr-8 font-black text-slate-900">
                              {formatCurrency(item.total)}
                           </td>
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={4} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <Receipt size={48} className="text-slate-100 mb-3" />
                              <p className="font-bold text-lg text-slate-600">No Expense Data Found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer */}
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td colSpan={3} className="p-5 pl-8 uppercase tracking-widest text-[10px]">Total Expenses (Current Period)</td>
                     <td className="p-5 text-right pr-8 text-xl text-primary-light tracking-tight">{formatCurrency(totalExpense)}</td>
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination Placeholder */}
         <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Reporting <span className="text-slate-900">{filteredCategories.length}</span> categories
            </div>
            <div className="flex items-center gap-2">
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={20} /></button>
               <button className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25">1</button>
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={20} /></button>
            </div>
         </div>
      </div>

      {/* 6. Footer Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
               <Info size={18} className="text-primary" /> Cost Optimization Tips
            </h4>
            <div className="space-y-4">
               <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                     Categories like <strong>Utilities</strong> often show seasonal spikes. Compare March against February to check for leaks or abnormal usage.
                  </p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                     High <strong>Marketing</strong> spend should correlate with increased sales in the "Product Sell Report". If not, evaluate your current campaign ROI.
                  </p>
               </div>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
               <RefreshCcw size={18} className="text-primary" /> Integration Map
            </h4>
            <p className="text-xs text-slate-500 mb-4">This report consolidates data from the following modules:</p>
            <div className="flex flex-wrap gap-2">
               <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-bold text-[10px] uppercase border border-slate-200">Expenses</span>
               <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-bold text-[10px] uppercase border border-slate-200">Expense Categories</span>
               <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md font-bold text-[10px] border border-blue-100 uppercase tracking-tighter">Profit / Loss Report</span>
            </div>
         </div>
      </div>
    </div>
  );
};
