
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, Eye, 
  FileText, FileSpreadsheet, Printer, Columns, Download, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Customer } from '../../types';

interface CustomerListProps {
  customers: Customer[];
  onNavigateToAdd: () => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

export const CustomerList: React.FC<CustomerListProps> = ({ customers, onNavigateToAdd, onEdit, onDelete }) => {
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerPage, setCustomerPage] = useState(1);
  const [customerPerPage, setCustomerPerPage] = useState(10);
  const [showCustomerColMenu, setShowCustomerColMenu] = useState(false);
  const [visibleCustomerColumns, setVisibleCustomerColumns] = useState({
    action: true,
    contactId: true,
    businessName: true,
    name: true,
    email: true,
    taxNumber: true,
    creditLimit: true,
    payTerm: true,
    openingBalance: true,
    advanceBalance: true,
    addedOn: true,
    customerGroup: true
  });

  const toggleCustomerColumn = (key: keyof typeof visibleCustomerColumns) => {
    setVisibleCustomerColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.businessName.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.contactId.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const totalCustomerPages = Math.ceil(filteredCustomers.length / customerPerPage);
  const customerStartIndex = (customerPage - 1) * customerPerPage;
  const currentCustomers = filteredCustomers.slice(customerStartIndex, customerStartIndex + customerPerPage);

  const handleDeleteClick = (id: string) => {
    if(window.confirm('Are you sure you want to delete this customer?')) {
        onDelete(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
           <div>
             <h2 className="text-2xl font-black text-slate-900 tracking-tight">Customers</h2>
             <p className="text-sm text-slate-500 font-medium">Manage your customer list, credits, and groups.</p>
           </div>
           <button 
             onClick={onNavigateToAdd}
             className="bg-primary text-white px-6 py-2.5 rounded-2xl text-sm font-black hover:bg-primary-dark transition flex items-center gap-2 shadow-lg shadow-primary/20"
           >
             <Plus size={18} />
             Add Customer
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
                    <button onClick={() => setShowCustomerColMenu(!showCustomerColMenu)} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm">
                      <Columns size={16} /> <span>Columns</span>
                    </button>
                    {showCustomerColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in border border-slate-100">
                        {Object.keys(visibleCustomerColumns).map((key) => (
                          <label key={key} className="flex items-center px-2 py-2 hover:bg-slate-50 rounded-xl cursor-pointer group transition-colors">
                            <input type="checkbox" checked={visibleCustomerColumns[key as keyof typeof visibleCustomerColumns]} onChange={() => toggleCustomerColumn(key as keyof typeof visibleCustomerColumns)} className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4" />
                            <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                 </div>
              </div>

              <div className="w-full lg:w-80 relative group">
                 <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                 <input type="text" placeholder="Search customers..." className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all shadow-sm" value={customerSearch} onChange={(e) => { setCustomerSearch(e.target.value); setCustomerPage(1); }} />
              </div>
           </div>

           <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Show</span>
                  <select className="border border-slate-200 rounded-xl p-1.5 text-xs font-bold focus:ring-4 focus:ring-primary/10 bg-white outline-none" value={customerPerPage} onChange={(e) => { setCustomerPerPage(Number(e.target.value)); setCustomerPage(1); }}>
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
                       {visibleCustomerColumns.action && <th className="p-5 pl-8">Control</th>}
                       {visibleCustomerColumns.contactId && <th className="p-5">Contact ID</th>}
                       {visibleCustomerColumns.businessName && <th className="p-5">Business Name</th>}
                       {visibleCustomerColumns.name && <th className="p-5">Name</th>}
                       {visibleCustomerColumns.email && <th className="p-5">Email</th>}
                       {visibleCustomerColumns.taxNumber && <th className="p-5">Tax Number</th>}
                       {visibleCustomerColumns.creditLimit && <th className="p-5 text-right">Credit Limit</th>}
                       {visibleCustomerColumns.payTerm && <th className="p-5">Pay Term</th>}
                       {visibleCustomerColumns.openingBalance && <th className="p-5 text-right">Opening Balance</th>}
                       {visibleCustomerColumns.advanceBalance && <th className="p-5 text-right">Advance Balance</th>}
                       {visibleCustomerColumns.addedOn && <th className="p-5">Added On</th>}
                       {visibleCustomerColumns.customerGroup && <th className="p-5 pr-8">Group</th>}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50 text-sm">
                    {currentCustomers.length > 0 ? (
                       currentCustomers.map((customer) => (
                          <tr key={customer.id} className="hover:bg-slate-50 transition duration-150 group">
                             {visibleCustomerColumns.action && (
                                <td className="p-5 pl-8">
                                   <div className="flex items-center gap-2">
                                      <button className="text-slate-400 hover:text-primary bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="View Customer"><Eye size={16} strokeWidth={2.5}/></button>
                                      <button onClick={() => onEdit(customer)} className="text-blue-600 hover:bg-blue-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="Edit Record"><Edit size={16} strokeWidth={2.5}/></button>
                                      <button onClick={() => handleDeleteClick(customer.id)} className="text-red-500 hover:bg-red-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110 active:scale-95" title="Delete Customer"><Trash2 size={16} strokeWidth={2.5}/></button>
                                   </div>
                                </td>
                             )}
                             {visibleCustomerColumns.contactId && <td className="p-5 font-black text-slate-900 tracking-tight">{customer.contactId}</td>}
                             {visibleCustomerColumns.businessName && <td className="p-5 text-slate-700 font-bold">{customer.businessName || '-'}</td>}
                             {visibleCustomerColumns.name && <td className="p-5 text-slate-600 font-medium">{customer.name}</td>}
                             {visibleCustomerColumns.email && <td className="p-5 text-slate-500 font-mono text-xs">{customer.email || '-'}</td>}
                             {visibleCustomerColumns.taxNumber && <td className="p-5 text-slate-500 font-mono text-xs">{customer.taxNumber || '-'}</td>}
                             {visibleCustomerColumns.creditLimit && <td className="p-5 text-right font-bold text-slate-700">{customer.creditLimit ? `Rp ${(Number(customer.creditLimit) || 0).toLocaleString('id-ID')}` : 'No Limit'}</td>}
                             {visibleCustomerColumns.payTerm && <td className="p-5"><span className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-black uppercase text-slate-600 border border-slate-200">{customer.payTerm}</span></td>}
                             {visibleCustomerColumns.openingBalance && <td className="p-5 text-right font-bold text-slate-800">Rp {(Number(customer.openingBalance) || 0).toLocaleString('id-ID')}</td>}
                             {visibleCustomerColumns.advanceBalance && <td className="p-5 text-right font-bold text-emerald-600">Rp {(Number(customer.advanceBalance) || 0).toLocaleString('id-ID')}</td>}
                             {visibleCustomerColumns.addedOn && <td className="p-5 text-slate-400 text-xs italic">{customer.addedOn}</td>}
                             {visibleCustomerColumns.customerGroup && (
                                <td className="p-5 pr-8">
                                   <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-[10px] font-black uppercase border border-primary/10 tracking-tighter">{customer.customerGroup}</span>
                                </td>
                             )}
                          </tr>
                       ))
                    ) : (
                       <tr><td colSpan={12} className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest">No customers found matching "{customerSearch}"</td></tr>
                    )}
                 </tbody>
              </table>
           </div>

           <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2rem]">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Showing <span className="text-slate-900">{filteredCustomers.length > 0 ? customerStartIndex + 1 : 0}</span> to <span className="text-slate-900">{Math.min(customerStartIndex + customerPerPage, filteredCustomers.length)}</span> of <span className="text-slate-900">{filteredCustomers.length}</span> entries
             </div>
             <div className="flex items-center gap-2">
               <button onClick={() => setCustomerPage(prev => Math.max(prev - 1, 1))} disabled={customerPage === 1} className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronLeft size={18} /></button>
               <button onClick={() => setCustomerPage(prev => Math.min(prev + 1, totalCustomerPages))} disabled={customerPage === totalCustomerPages || totalCustomerPages === 0} className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronRight size={18} /></button>
             </div>
           </div>
        </div>
    </div>
  );
};
