
import React, { useState } from 'react';
import { 
  FileText, Plus, Search, Filter, Printer, Download,
  Columns, ChevronLeft, ChevronRight, Eye, Edit, Trash2,
  FileSpreadsheet, MoreVertical, Calendar, User, MapPin, X,
  ChevronDown
} from 'lucide-react';
import { NavSection } from '../../types';

interface ListQuotationsProps {
  onNavigate?: (section: NavSection) => void;
}

export const ListQuotations: React.FC<ListQuotationsProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showColMenu, setShowColMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    invoiceNo: true,
    customer: true,
    location: true,
    total: true,
    status: true,
    addedBy: true,
    action: true
  });

  const mockQuotes = [
    { id: '1', date: '2023-10-25', invoiceNo: 'QT-001', customer: 'Sinar Jaya Cafe', location: 'Main Branch', total: 4500000, status: 'Sent', staff: 'Sarah Admin' },
    { id: '2', date: '2023-10-24', invoiceNo: 'QT-002', customer: 'Resto Bahari', location: 'Main Branch', total: 12500000, status: 'Accepted', staff: 'Sarah Admin' },
    { id: '3', date: '2023-10-24', invoiceNo: 'QT-003', customer: 'Hotel Mulia', location: 'Store 1', total: 34500000, status: 'Pending', staff: 'John Barista' },
    { id: '4', date: '2023-10-23', invoiceNo: 'QT-004', customer: 'Walk-in Guest', location: 'Main Branch', total: 150000, status: 'Declined', staff: 'John Barista' },
  ];

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Accepted': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Sent': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Declined': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  const filteredQuotes = mockQuotes.filter(q => 
    q.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
             <h2 className="text-2xl font-black text-slate-900 tracking-tight">Price Quotations</h2>
             <p className="text-sm text-slate-500 font-medium">Issue and manage formal offers for your guests</p>
          </div>
          <button 
            onClick={() => onNavigate?.(NavSection.AddQuotation)}
            className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2 shadow-xl shadow-primary/20 hover:bg-primary-dark transition active:scale-95"
          >
             <Plus size={18} strokeWidth={3}/> Create Quotation
          </button>
       </div>

       <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          {/* Toolbar */}
          <div className="p-6 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
             <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                {/* Export Buttons */}
                <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                   <button className="p-2 text-slate-400 hover:text-primary transition" title="Print List"><Printer size={18} /></button>
                   <button className="p-2 text-slate-400 hover:text-green-600 transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                   <button className="p-2 text-slate-400 hover:text-red-600 transition" title="Export PDF"><Download size={18} /></button>
                   <button className="p-2 text-slate-400 hover:text-slate-900 transition" title="Export CSV"><FileText size={18} /></button>
                </div>

                {/* Column Visibility */}
                <div className="relative">
                   <button 
                     onClick={() => setShowColMenu(!showColMenu)}
                     className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm"
                   >
                      <Columns size={16} /> <span>Columns</span>
                   </button>
                   {showColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in border border-slate-100">
                         <div className="px-2 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-2">Display Columns</div>
                         {Object.keys(visibleColumns).map((key) => (
                           <label key={key} className="flex items-center px-2 py-2 hover:bg-slate-50 rounded-xl cursor-pointer group transition-colors">
                              <input 
                                type="checkbox" 
                                checked={visibleColumns[key as keyof typeof visibleColumns]} 
                                onChange={() => toggleColumn(key as keyof typeof visibleColumns)} 
                                className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4" 
                              />
                              <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                         ))}
                      </div>
                   )}
                </div>
             </div>

             {/* Search */}
             <div className="w-full lg:w-80 relative group">
                <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                <input 
                   type="text" 
                   placeholder="Search quotation ID or customer..." 
                   className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
                   value={searchTerm}
                   onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                />
             </div>
          </div>

          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                   <tr>
                      {visibleColumns.action && <th className="p-5 pl-8 text-center">Action</th>}
                      {visibleColumns.date && <th className="p-5">Date</th>}
                      {visibleColumns.invoiceNo && <th className="p-5">Quotation ID</th>}
                      {visibleColumns.customer && <th className="p-5">Customer</th>}
                      {visibleColumns.location && <th className="p-5">Location</th>}
                      {visibleColumns.total && <th className="p-5 text-right">Total Amount</th>}
                      {visibleColumns.status && <th className="p-5 text-center">Status</th>}
                      {visibleColumns.addedBy && <th className="p-5 pr-8">Created By</th>}
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm font-bold text-slate-700">
                   {filteredQuotes.length > 0 ? (
                      filteredQuotes.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-50 transition duration-150 group">
                           {visibleColumns.action && (
                              <td className="p-5 pl-8">
                                 <div className="flex items-center justify-center gap-2">
                                    <button className="p-2 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-primary transition shadow-sm hover:scale-110 active:scale-95" title="View"><Eye size={16} strokeWidth={2.5}/></button>
                                    <button className="p-2 bg-white border border-slate-100 rounded-xl text-blue-600 hover:bg-blue-50 transition shadow-sm hover:scale-110 active:scale-95" title="Edit"><Edit size={16} strokeWidth={2.5}/></button>
                                    <button className="p-2 bg-white border border-slate-100 rounded-xl text-red-500 hover:bg-red-50 transition shadow-sm hover:scale-110 active:scale-95" title="Delete"><Trash2 size={16} strokeWidth={2.5}/></button>
                                 </div>
                              </td>
                           )}
                           {visibleColumns.date && <td className="p-5 text-slate-500 font-medium italic">{q.date}</td>}
                           {visibleColumns.invoiceNo && <td className="p-5 font-black text-primary tracking-tight">{q.invoiceNo}</td>}
                           {visibleColumns.customer && <td className="p-5 text-slate-800">{q.customer}</td>}
                           {visibleColumns.location && (
                             <td className="p-5">
                                <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold">
                                   <MapPin size={12} /> {q.location}
                                </div>
                             </td>
                           )}
                           {visibleColumns.total && <td className="p-5 text-right font-black text-slate-900">Rp {q.total.toLocaleString()}</td>}
                           {visibleColumns.status && (
                              <td className="p-5 text-center">
                                 <span className={`px-2.5 py-1 rounded-lg text-[10px] uppercase font-black tracking-tighter border ${getStatusStyle(q.status)}`}>
                                    {q.status}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.addedBy && (
                              <td className="p-5 pr-8">
                                 <div className="flex items-center gap-2 text-slate-400 text-[11px] font-bold">
                                    <User size={12} /> {q.staff}
                                 </div>
                              </td>
                           )}
                        </tr>
                      ))
                   ) : (
                      <tr>
                        <td colSpan={8} className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest">
                           <div className="flex flex-col items-center justify-center">
                              <FileText size={48} className="opacity-10 mb-4" />
                              <p>No quotations found matching your search.</p>
                           </div>
                        </td>
                      </tr>
                   )}
                </tbody>
             </table>
          </div>

          {/* Footer / Pagination */}
          <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2.5rem]">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
                <span>Showing {filteredQuotes.length} Records</span>
                <div className="w-px h-3 bg-slate-200"></div>
                <span>Total Value: Rp {filteredQuotes.reduce((s,q) => s+q.total, 0).toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2">
                <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronLeft size={18} /></button>
                <div className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25">1</div>
                <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronRight size={18} /></button>
             </div>
          </div>
       </div>
    </div>
  );
};
