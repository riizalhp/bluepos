
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, Store, Clock,
  CreditCard, Banknote, Wallet, Receipt,
  CheckCircle2, XCircle, Eye, RefreshCw, X, Info
} from 'lucide-react';

const MOCK_REGISTERS = [
  {
    id: '1',
    openTime: '2023-10-25 08:00',
    closeTime: '2023-10-25 16:00',
    location: 'Main Branch',
    user: 'Sarah Cashier',
    status: 'Closed',
    cash: 2500000,
    card: 1200000,
    cheque: 0,
    bankTransfer: 450000,
    advance: 0,
    custom1: 850000, // QRIS
    custom2: 300000, // ShopeePay
    others: 0,
    total: 5300000
  },
  {
    id: '2',
    openTime: '2023-10-25 16:00',
    closeTime: '-',
    location: 'Main Branch',
    user: 'John Nightstaff',
    status: 'Open',
    cash: 1200000,
    card: 500000,
    cheque: 0,
    bankTransfer: 0,
    advance: 0,
    custom1: 150000,
    custom2: 0,
    others: 0,
    total: 1850000
  },
  {
    id: '3',
    openTime: '2023-10-25 09:00',
    closeTime: '2023-10-25 21:00',
    location: 'Store 1',
    user: 'Susan Manager',
    status: 'Closed',
    cash: 4800000,
    card: 2100000,
    cheque: 500000,
    bankTransfer: 0,
    advance: 200000,
    custom1: 1200000,
    custom2: 450000,
    others: 50000,
    total: 9300000
  },
];

export const RegisterReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [visibleColumns, setVisibleColumns] = useState({
    openTime: true,
    closeTime: true,
    location: true,
    user: true,
    status: true,
    cash: true,
    card: true,
    bankTransfer: true,
    custom1: true, // QRIS
    total: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredData = MOCK_REGISTERS.filter(item => 
    item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Aggregates
  const totalCash = filteredData.reduce((acc, curr) => acc + curr.cash, 0);
  const totalDigital = filteredData.reduce((acc, curr) => acc + curr.custom1 + curr.custom2, 0);
  const totalOverall = filteredData.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Register Report</h2>
          <p className="text-sm text-slate-500 mt-1">Audit cash drawer activity and payment reconciliation per shift</p>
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

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
               <Banknote size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Physical Cash</p>
               <h3 className="text-xl font-black text-slate-900">{formatCurrency(totalCash)}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
               <Wallet size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Digital Payments</p>
               <h3 className="text-xl font-black text-slate-900">{formatCurrency(totalDigital)}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-primary-50 text-primary rounded-xl">
               <Receipt size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Transactions</p>
               <h3 className="text-xl font-black text-slate-900">{formatCurrency(totalOverall)}</h3>
            </div>
         </div>
         <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 flex items-center gap-4">
            <div className="p-3 bg-white text-orange-600 rounded-xl shadow-sm">
               <Clock size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-orange-800 uppercase tracking-widest">Active Shifts</p>
               <h3 className="text-xl font-black text-orange-900">{filteredData.filter(r => r.status === 'Open').length} Registers</h3>
            </div>
         </div>
      </div>

      {/* 3. Filters */}
      {showFilters && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 animate-slide-up">
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Calendar size={14} /> Date Range
              </label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
           </div>
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <MapPin size={14} /> Location
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none appearance-none">
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
              </select>
           </div>
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <User size={14} /> User / Cashier
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none appearance-none">
                 <option>All Staff</option>
                 <option>Sarah Cashier</option>
                 <option>John Nightstaff</option>
              </select>
           </div>
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Search size={14} /> Search
              </label>
              <input 
                type="text" 
                placeholder="Search staff..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <div className="flex items-end">
              <button onClick={() => setSearchTerm('')} className="w-full py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition flex items-center justify-center gap-2 hover:bg-slate-50 rounded-xl">
                 <RefreshCw size={16} /> Reset
              </button>
           </div>
        </div>
      )}

      {/* 4. Table Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[400px]">
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2.5 text-slate-500 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-success transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-danger transition" title="Export PDF"><Download size={18} /></button>
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowColMenu(!showColMenu)}
                    className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition"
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
                                 className="rounded-md border-slate-300 text-primary focus:ring-primary mr-3 w-4 h-4" 
                              />
                              <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="text-xs font-bold text-slate-400">
               Total {filteredData.length} register sessions found
            </div>
         </div>

         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                     {visibleColumns.openTime && <th className="p-4 pl-6">Open Time</th>}
                     {visibleColumns.closeTime && <th className="p-4">Close Time</th>}
                     {visibleColumns.location && <th className="p-4">Location</th>}
                     {visibleColumns.user && <th className="p-4">Staff</th>}
                     {visibleColumns.status && <th className="p-4">Status</th>}
                     {visibleColumns.cash && <th className="p-4 text-right bg-green-50/20">Cash</th>}
                     {visibleColumns.card && <th className="p-4 text-right">Card</th>}
                     {visibleColumns.bankTransfer && <th className="p-4 text-right">Bank Trf</th>}
                     {visibleColumns.custom1 && <th className="p-4 text-right">QRIS (C1)</th>}
                     {visibleColumns.total && <th className="p-4 text-right pr-6">Total Amount</th>}
                     {visibleColumns.action && <th className="p-4 text-center sticky right-0 bg-slate-50/50 z-10 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)]">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                     filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition group">
                           {visibleColumns.openTime && <td className="p-4 pl-6 text-slate-600 font-medium">{item.openTime}</td>}
                           {visibleColumns.closeTime && <td className="p-4 text-slate-500 italic">{item.closeTime}</td>}
                           {visibleColumns.location && <td className="p-4 text-slate-800 font-bold">{item.location}</td>}
                           {visibleColumns.user && <td className="p-4 text-slate-600">{item.user}</td>}
                           {visibleColumns.status && (
                             <td className="p-4">
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                                   item.status === 'Open' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                                }`}>
                                   {item.status === 'Open' && <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>}
                                   {item.status}
                                </span>
                             </td>
                           )}
                           {visibleColumns.cash && <td className="p-4 text-right font-bold text-green-700 bg-green-50/5">{formatCurrency(item.cash)}</td>}
                           {visibleColumns.card && <td className="p-4 text-right text-slate-600">{formatCurrency(item.card)}</td>}
                           {visibleColumns.bankTransfer && <td className="p-4 text-right text-slate-600">{formatCurrency(item.bankTransfer)}</td>}
                           {visibleColumns.custom1 && <td className="p-4 text-right text-slate-600">{formatCurrency(item.custom1)}</td>}
                           {visibleColumns.total && <td className="p-4 text-right font-black text-slate-900 pr-6">{formatCurrency(item.total)}</td>}
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky right-0 bg-white group-hover:bg-slate-50 z-10 border-l border-slate-50 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)]">
                                 <button className="p-1.5 text-slate-400 hover:text-primary rounded-lg transition" title="View Detailed Shift Report">
                                    <Eye size={18} />
                                 </button>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={11} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <Receipt size={48} className="text-slate-100 mb-3" />
                              <p className="font-bold text-lg text-slate-600">No Register Data Found</p>
                              <p className="text-xs">Try clearing filters to see historic shift data</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer */}
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td colSpan={visibleColumns.openTime && visibleColumns.closeTime && visibleColumns.location && visibleColumns.user && visibleColumns.status ? 5 : 1} className="p-5 uppercase tracking-widest text-[10px]">Grand Total Payments</td>
                     {visibleColumns.cash && <td className="p-4 text-right border-l border-white/10">{formatCurrency(totalCash)}</td>}
                     {visibleColumns.card && <td className="p-4 text-right">{formatCurrency(filteredData.reduce((acc, c) => acc + c.card, 0))}</td>}
                     {visibleColumns.bankTransfer && <td className="p-4 text-right">{formatCurrency(filteredData.reduce((acc, c) => acc + c.bankTransfer, 0))}</td>}
                     {visibleColumns.custom1 && <td className="p-4 text-right">{formatCurrency(filteredData.reduce((acc, c) => acc + c.custom1, 0))}</td>}
                     {visibleColumns.total && <td className="p-4 text-right text-lg text-primary-light tracking-tight pr-6">{formatCurrency(totalOverall)}</td>}
                     {visibleColumns.action && <td className="sticky right-0 bg-slate-900 z-10"></td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-3xl">
            <div className="flex items-center gap-2">
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={20} /></button>
               <button className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25">1</button>
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={20} /></button>
            </div>
         </div>
      </div>

      {/* Audit Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-xl shadow-primary/10 flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
               <Info size={24} />
            </div>
            <div>
               <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-100 mb-2">Shift Reconciliation</h4>
               <p className="text-sm text-blue-50 leading-relaxed">
                  Always compare the <strong>Total Cash</strong> column with physical cash counts at shift handover. Discrepancies usually indicate unrecorded payouts or processing errors.
               </p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest text-[10px]">
               <RefreshCw size={16} className="text-primary" /> Multi-Outlet Sync
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Register data is captured per device and location. If you have multiple POS terminals at one branch, each terminal generates its own register row.</p>
               </div>
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p><strong>Total Digital</strong> includes Custom Payment 1 (QRIS), Custom Payment 2 (E-Wallet), and Credit/Debit cards.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
