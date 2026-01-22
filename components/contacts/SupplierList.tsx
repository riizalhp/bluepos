
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, Eye, 
  FileText, FileSpreadsheet, Printer, Columns, Download, 
  ChevronLeft, ChevronRight, X, Building, User, 
  Mail, Phone, MapPin, Box, CheckCircle2,
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { Supplier } from '../../types';

interface SupplierListProps {
  suppliers: Supplier[];
  onNavigateToAdd: () => void;
  onEdit: (supplier: Supplier) => void;
  onDelete: (id: string) => void;
}

export const SupplierList: React.FC<SupplierListProps> = ({ suppliers, onNavigateToAdd, onEdit, onDelete }) => {
  const [supplierSearch, setSupplierSearch] = useState('');
  const [supplierPage, setSupplierPage] = useState(1);
  const [supplierPerPage, setSupplierPerPage] = useState(10);
  const [showSupplierColMenu, setShowSupplierColMenu] = useState(false);
  
  // Quick View Sidebar State
  const [viewingSupplier, setViewingSupplier] = useState<Supplier | null>(null);

  const [visibleSupplierColumns, setVisibleSupplierColumns] = useState({
    action: true,
    contactId: true,
    businessName: true,
    name: true,
    email: true,
    taxNumber: true,
    payTerm: true,
    openingBalance: true,
    advanceBalance: true,
    addedOn: true,
  });

  const toggleSupplierColumn = (key: keyof typeof visibleSupplierColumns) => {
    setVisibleSupplierColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredSuppliers = suppliers.filter(s => 
    s.businessName.toLowerCase().includes(supplierSearch.toLowerCase()) || 
    s.name.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    s.contactId.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    s.email.toLowerCase().includes(supplierSearch.toLowerCase())
  );

  const totalSupplierPages = Math.ceil(filteredSuppliers.length / supplierPerPage);
  const supplierStartIndex = (supplierPage - 1) * supplierPerPage;
  const currentItems = filteredSuppliers.slice(supplierStartIndex, supplierStartIndex + supplierPerPage);

  const handleDeleteClick = (id: string) => {
    if(window.confirm('Are you sure you want to permanently delete this supplier? This action cannot be undone.')) {
        onDelete(id);
    }
  };

  return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
           <div>
             <h2 className="text-2xl font-black text-slate-900 tracking-tight">Suppliers</h2>
             <p className="text-sm text-slate-500 font-medium">Manage your supplier list and balances.</p>
           </div>
           <button 
             onClick={onNavigateToAdd}
             className="bg-primary text-white px-6 py-2.5 rounded-2xl text-sm font-black hover:bg-primary-dark transition flex items-center gap-2 shadow-lg shadow-primary/20"
           >
             <Plus size={18} />
             Add Supplier
           </button>
        </div>

        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-visible">
           <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30 rounded-t-[2rem]">
              <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                 <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                    <button className="p-2 text-slate-400 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                    <button className="p-2 text-slate-400 hover:text-green-600 transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                    <button className="p-2 text-slate-400 hover:text-red-600 transition" title="Export PDF"><Download size={18} /></button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition" title="Print"><Printer size={18} /></button>
                 </div>

                 <div className="relative">
                    <button onClick={() => setShowSupplierColMenu(!showSupplierColMenu)} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm">
                      <Columns size={16} /> <span>Columns</span>
                    </button>
                    {showSupplierColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in border border-slate-100">
                        {Object.keys(visibleSupplierColumns).map((key) => (
                          <label key={key} className="flex items-center px-2 py-2 hover:bg-slate-50 rounded-xl cursor-pointer group transition-colors">
                            <input type="checkbox" checked={visibleSupplierColumns[key as keyof typeof visibleSupplierColumns]} onChange={() => toggleSupplierColumn(key as keyof typeof visibleSupplierColumns)} className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4" />
                            <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                 </div>
              </div>

              <div className="w-full lg:w-80 relative group">
                 <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                 <input type="text" placeholder="Search suppliers..." className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all shadow-sm" value={supplierSearch} onChange={(e) => { setSupplierSearch(e.target.value); setSupplierPage(1); }} />
              </div>
           </div>

           <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Show</span>
                  <select className="border border-slate-200 rounded-xl p-1.5 text-xs font-bold focus:ring-4 focus:ring-primary/10 bg-white outline-none" value={supplierPerPage} onChange={(e) => { setSupplierPerPage(Number(e.target.value)); setSupplierPage(1); }}>
                     <option value={10}>10</option>
                     <option value={25}>25</option>
                     <option value={50}>50</option>
                     <option value={100}>100</option>
                  </select>
                  <span>entries</span>
               </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                 <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                    <tr>
                       {visibleSupplierColumns.action && <th className="p-5 pl-8">Control</th>}
                       {visibleSupplierColumns.contactId && <th className="p-5">Contact ID</th>}
                       {visibleSupplierColumns.businessName && <th className="p-5">Business Name</th>}
                       {visibleSupplierColumns.name && <th className="p-5">PIC Name</th>}
                       {visibleSupplierColumns.email && <th className="p-5">Email</th>}
                       {visibleSupplierColumns.taxNumber && <th className="p-5">Tax Number</th>}
                       {visibleSupplierColumns.payTerm && <th className="p-5">Pay Term</th>}
                       {visibleSupplierColumns.openingBalance && <th className="p-5 text-right">Opening Bal.</th>}
                       {visibleSupplierColumns.advanceBalance && <th className="p-5 text-right">Advance Bal.</th>}
                       {visibleSupplierColumns.addedOn && <th className="p-5 pr-8">Added On</th>}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50 text-sm">
                    {currentItems.length > 0 ? (
                       currentItems.map((supplier) => (
                          <tr key={supplier.id} className="hover:bg-slate-50 transition duration-150 group">
                             {visibleSupplierColumns.action && (
                                <td className="p-5 pl-8">
                                   <div className="flex items-center gap-2">
                                      <button onClick={() => setViewingSupplier(supplier)} className="text-slate-400 hover:text-primary bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="View Supplier"><Eye size={16} strokeWidth={2.5}/></button>
                                      <button onClick={() => onEdit(supplier)} className="text-blue-600 hover:bg-blue-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="Edit Record"><Edit size={16} strokeWidth={2.5}/></button>
                                      <button onClick={() => handleDeleteClick(supplier.id)} className="text-red-500 hover:bg-red-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="Delete Supplier"><Trash2 size={16} strokeWidth={2.5}/></button>
                                   </div>
                                </td>
                             )}
                             {visibleSupplierColumns.contactId && <td className="p-5 font-black text-slate-900 tracking-tight">{supplier.contactId}</td>}
                             {visibleSupplierColumns.businessName && <td className="p-5 text-slate-700 font-bold">{supplier.businessName}</td>}
                             {visibleSupplierColumns.name && <td className="p-5 text-slate-600 font-medium">{supplier.name}</td>}
                             {/* Line 156: Fixed incorrect state name from visibleColumns to visibleSupplierColumns */}
                             {visibleSupplierColumns.email && <td className="p-5 text-slate-500 font-mono text-xs">{supplier.email}</td>}
                             {visibleSupplierColumns.taxNumber && <td className="p-5 text-slate-500 font-mono text-xs">{supplier.taxNumber}</td>}
                             {visibleSupplierColumns.payTerm && <td className="p-5 text-slate-600 font-medium">{supplier.payTerm}</td>}
                             {visibleSupplierColumns.openingBalance && <td className="p-5 text-right font-bold text-slate-800">Rp {(Number(supplier.openingBalance) || 0).toLocaleString('id-ID')}</td>}
                             {visibleSupplierColumns.advanceBalance && <td className="p-5 text-right font-bold text-emerald-600">Rp {(Number(supplier.advanceBalance) || 0).toLocaleString('id-ID')}</td>}
                             {visibleSupplierColumns.addedOn && <td className="p-5 pr-8 text-slate-400 text-xs italic">{supplier.addedOn}</td>}
                          </tr>
                       ))
                    ) : (
                       <tr><td colSpan={10} className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest">No suppliers found matching your search.</td></tr>
                    )}
                 </tbody>
              </table>
           </div>

           <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2rem]">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Showing <span className="text-slate-900">{filteredSuppliers.length > 0 ? supplierStartIndex + 1 : 0}</span> to <span className="text-slate-900">{Math.min(supplierStartIndex + supplierPerPage, filteredSuppliers.length)}</span> of <span className="text-slate-900">{filteredSuppliers.length}</span> entries
             </div>
             <div className="flex items-center gap-2">
               <button onClick={() => setSupplierPage(prev => Math.max(prev - 1, 1))} disabled={supplierPage === 1} className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronLeft size={18} /></button>
               <button onClick={() => setSupplierPage(prev => Math.min(prev + 1, totalSupplierPages))} disabled={supplierPage === totalSupplierPages || totalSupplierPages === 0} className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronRight size={18} /></button>
             </div>
           </div>
        </div>

        {/* --- VIEW SIDEBAR --- */}
        {viewingSupplier && (
           <div className="fixed inset-0 z-[100] flex justify-end animate-fade-in">
              <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setViewingSupplier(null)}></div>
              <div className="bg-white w-full max-w-md mt-[72px] h-[calc(100vh-72px)] shadow-2xl relative animate-slide-left flex flex-col rounded-tl-[3rem] border-l border-slate-100 overflow-hidden">
                 <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-4">
                       <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                          <Building size={24} />
                       </div>
                       <div>
                          <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">{viewingSupplier.businessName}</h3>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">{viewingSupplier.contactId}</span>
                       </div>
                    </div>
                    <button onClick={() => setViewingSupplier(null)} className="p-2.5 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-red-500 transition shadow-sm hover:scale-110 active:scale-95"><X size={20}/></button>
                 </div>
                 <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10">
                    <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl w-fit">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active Vendor</span>
                    </div>
                    <div className="space-y-6">
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><User size={12}/> Primary PIC</p>
                          <p className="font-bold text-slate-800 text-lg">{viewingSupplier.name}</p>
                       </div>
                       <div className="grid grid-cols-1 gap-6">
                          <div className="space-y-1">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Mail size={12}/> Email Address</p>
                             <p className="text-sm font-bold text-slate-700">{viewingSupplier.email}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Phone size={12}/> Phone Number</p>
                             <p className="text-sm font-bold text-slate-700">{viewingSupplier.phone}</p>
                          </div>
                       </div>
                    </div>
                    <div className="space-y-3 pt-6 border-t border-slate-50">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Box size={12}/> Supplied Products / Categories</p>
                       <div className="flex flex-wrap gap-2">
                          {viewingSupplier.suppliedItems?.map((item, i) => (
                             <span key={i} className="px-3 py-1.5 bg-primary/5 text-primary rounded-xl text-[10px] font-black uppercase tracking-tight border border-primary/10">{item}</span>
                          )) || <p className="text-xs text-slate-400 italic">No items linked yet.</p>}
                       </div>
                    </div>
                    <div className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100 flex items-center justify-between">
                       <div><p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Opening Bal.</p><p className="text-xl font-black text-blue-700">Rp {(Number(viewingSupplier.openingBalance) || 0).toLocaleString()}</p></div>
                       <div className="p-3 bg-white rounded-2xl text-blue-400 shadow-sm"><ChevronRightIcon size={18}/></div>
                    </div>
                    <div className="space-y-3 pt-4 border-t border-slate-50">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin size={12}/> Vendor Location</p>
                       <div className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100 text-xs text-slate-600 font-bold leading-relaxed">{viewingSupplier.address}</div>
                    </div>
                 </div>
                 <div className="p-8 border-t border-slate-50 bg-white shrink-0">
                    <button onClick={() => { onEdit(viewingSupplier); setViewingSupplier(null); }} className="w-full py-4 bg-primary text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.15em] hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/20">
                       <Edit size={16}/> Edit Record
                    </button>
                 </div>
              </div>
           </div>
        )}
      </div>
  );
};
