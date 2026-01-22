
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, User, Clock, ShieldCheck, History,
  PlusCircle, Edit3, Trash2, LogIn, LogOut, Settings,
  Info, RefreshCw, X, ChevronDown, Activity, Database
} from 'lucide-react';

interface ActivityLog {
  id: string;
  date: string;
  subjectType: 'User' | 'Sell' | 'Purchase' | 'Product' | 'Stock' | 'System';
  action: 'Created' | 'Updated' | 'Deleted' | 'Login' | 'Logout' | 'Setting Changed';
  by: string;
  note: string;
}

const MOCK_LOGS: ActivityLog[] = [
  { id: '1', date: '2023-10-25 10:20:05', subjectType: 'User', action: 'Login', by: 'Mr Demo Admin', note: 'Session started from IP: 192.168.1.1' },
  { id: '2', date: '2023-10-25 10:45:12', subjectType: 'Product', action: 'Updated', by: 'Mr Demo Admin', note: 'Price updated for "Premium Coffee Beans" (SKU: CB-001)' },
  { id: '3', date: '2023-10-25 11:30:44', subjectType: 'Sell', action: 'Created', by: 'Sarah Cashier', note: 'Invoice generated #INV-2023-501' },
  { id: '4', date: '2023-10-25 14:05:20', subjectType: 'Stock', action: 'Updated', by: 'Mr Demo Admin', note: 'Stock adjustment for "Ceramic Mug" (-2 units damaged)' },
  { id: '5', date: '2023-10-25 16:00:00', subjectType: 'User', action: 'Logout', by: 'Sarah Cashier', note: 'Register closed for shift A' },
  { id: '6', date: '2023-10-26 09:15:33', subjectType: 'System', action: 'Setting Changed', by: 'Mr Demo Admin', note: 'Business tax rate updated from 10% to 11%' },
  { id: '7', date: '2023-10-26 10:00:15', subjectType: 'Purchase', action: 'Created', by: 'Mr Demo Admin', note: 'Purchase Order #PO-2023-112 created' },
  { id: '8', date: '2023-10-26 11:20:00', subjectType: 'Product', action: 'Deleted', by: 'Mr Demo Admin', note: 'Obsolete item removed (SKU: OLD-99)' },
];

export const ActivityLogReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [userFilter, setUserFilter] = useState('All Users');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [showColMenu, setShowColMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    subjectType: true,
    action: true,
    by: true,
    note: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getActionBadge = (action: string) => {
    switch(action) {
      case 'Created': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Updated': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Deleted': return 'bg-red-50 text-red-700 border-red-100';
      case 'Login':
      case 'Logout': return 'bg-purple-50 text-purple-700 border-purple-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  const getActionIcon = (action: string) => {
    switch(action) {
      case 'Created': return <PlusCircle size={12} />;
      case 'Updated': return <Edit3 size={12} />;
      case 'Deleted': return <Trash2 size={12} />;
      case 'Login': return <LogIn size={12} />;
      case 'Logout': return <LogOut size={12} />;
      default: return <Settings size={12} />;
    }
  };

  const filteredData = MOCK_LOGS.filter(log => {
    const matchesSearch = log.note.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.by.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = userFilter === 'All Users' || log.by === userFilter;
    const matchesType = typeFilter === 'All Types' || log.subjectType === typeFilter;
    return matchesSearch && matchesUser && matchesType;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header & Filters */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <ShieldCheck className="text-primary" size={28} /> Activity Log
            </h2>
            <p className="text-sm text-slate-500 mt-1">Audit trail and user operation history</p>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
             <div className="relative group flex-1 min-w-[180px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all"
                  value={userFilter}
                  onChange={(e) => setUserFilter(e.target.value)}
                >
                   <option>All Users</option>
                   <option>Mr Demo Admin</option>
                   <option>Sarah Cashier</option>
                   <option>John Nightstaff</option>
                </select>
                <User className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>

             <div className="relative group flex-1 min-w-[180px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                   <option>All Types</option>
                   <option>User</option>
                   <option>Sell</option>
                   <option>Purchase</option>
                   <option>Product</option>
                   <option>Stock</option>
                   <option>System</option>
                </select>
                <Database className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>

             <div className="relative group flex-1 min-w-[180px]">
                <select className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all">
                   <option>Today</option>
                   <option>Last 7 Days</option>
                   <option>This Month</option>
                </select>
                <Calendar className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>
          </div>
        </div>
      </div>

      {/* 2. KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
               <Activity size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Actions</p>
               <h3 className="text-2xl font-black text-slate-900">{filteredData.length} Events</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
               <LogIn size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auth Events</p>
               <h3 className="text-2xl font-black text-slate-900">
                 {MOCK_LOGS.filter(l => l.action === 'Login' || l.action === 'Logout').length} Sessions
               </h3>
            </div>
         </div>
         <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl flex items-center gap-4 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-16 h-16 bg-white/5 rounded-bl-full -mr-4 -mt-4"></div>
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
               <History size={24} className="text-blue-400" />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Activity</p>
               <h3 className="text-lg font-black text-white">2 Minutes Ago</h3>
            </div>
         </div>
      </div>

      {/* 3. Main Log Table Card */}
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
                 placeholder="Search logs..." 
                 className="w-full bg-white border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none shadow-sm"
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
                    {visibleColumns.date && <th className="p-5 pl-8">Date & Time</th>}
                    {visibleColumns.subjectType && <th className="p-5">Subject</th>}
                    {visibleColumns.action && <th className="p-5 text-center">Action</th>}
                    {visibleColumns.by && <th className="p-5">Performed By</th>}
                    {visibleColumns.note && <th className="p-5">Note</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {currentItems.length > 0 ? (
                    currentItems.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 transition group">
                          {visibleColumns.date && (
                             <td className="p-5 pl-8 text-slate-500 font-medium italic">
                                <div className="flex items-center gap-2">
                                   <Clock size={14} className="text-slate-300" />
                                   {log.date}
                                </div>
                             </td>
                          )}
                          {visibleColumns.subjectType && (
                             <td className="p-5">
                                <span className="bg-slate-100 text-slate-800 px-2 py-1 rounded-lg text-[10px] font-black uppercase border border-slate-200">
                                   {log.subjectType}
                                </span>
                             </td>
                          )}
                          {visibleColumns.action && (
                            <td className="p-5 text-center">
                               <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border flex items-center justify-center gap-1.5 w-fit mx-auto ${getActionBadge(log.action)}`}>
                                  {getActionIcon(log.action)}
                                  {log.action}
                               </span>
                            </td>
                          )}
                          {visibleColumns.by && (
                             <td className="p-5">
                                <div className="flex items-center gap-3">
                                   <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shadow-sm shrink-0">
                                      <img src={`https://ui-avatars.com/api/?name=${log.by.replace(' ', '+')}&background=random`} alt="" className="w-full h-full object-cover" />
                                   </div>
                                   <span className="font-bold text-slate-900">{log.by}</span>
                                </div>
                             </td>
                          )}
                          {visibleColumns.note && (
                             <td className="p-5">
                                <p className="text-slate-600 font-medium max-w-md truncate" title={log.note}>{log.note}</p>
                             </td>
                          )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan={5} className="p-20 text-center text-slate-400">
                          <History size={48} className="mx-auto mb-3 opacity-10" />
                          <p className="font-bold text-slate-600">No activity logs found</p>
                          <p className="text-xs">Adjust your filters to audit different periods</p>
                       </td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <Info size={14} className="text-primary" />
               Current View: <span className="text-slate-900 font-black">{filteredData.length} Activities recorded</span>
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={16} /></button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Security Tip Footer */}
      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start gap-4">
         <div className="p-3 bg-white rounded-2xl shadow-sm border border-blue-100 text-blue-600 shrink-0">
            <RefreshCw size={24} />
         </div>
         <div>
            <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-500 mb-2">Security Note</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
               The Activity Log records events automatically and cannot be deleted by standard users. Use this to track <strong>Stock Adjustments</strong> and <strong>Deleted Invoices</strong> to prevent internal fraud. If you notice unexplained deletions, review the timestamp against CCTV or shift schedules.
            </p>
         </div>
      </div>
    </div>
  );
};
