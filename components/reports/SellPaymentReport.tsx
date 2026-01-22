
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, User, CreditCard, RefreshCcw, Info, 
  DollarSign, Eye, Wallet, Receipt, Users, Tags
} from 'lucide-react';

const MOCK_SELL_PAYMENTS = [
  {
    id: '1',
    refNo: 'SPAY-2023-001',
    paidOn: '2023-10-25 11:20',
    amount: 150000,
    customer: 'Walk-in Customer',
    contactId: 'CO0001',
    customerGroup: 'General',
    method: 'Cash',
    sellRef: 'INV-2023-501',
    location: 'Main Branch'
  },
  {
    id: '2',
    refNo: 'SPAY-2023-002',
    paidOn: '2023-10-25 14:05',
    amount: 450000,
    customer: 'John Doe',
    contactId: 'CO0012',
    customerGroup: 'VIP',
    method: 'Debit Card',
    sellRef: 'INV-2023-502',
    location: 'Store 1'
  },
  {
    id: '3',
    refNo: 'SPAY-2023-005',
    paidOn: '2023-10-26 10:30',
    amount: 3900000,
    customer: 'Cafe Artisan',
    contactId: 'CO0045',
    customerGroup: 'Wholesale',
    method: 'Bank Transfer',
    sellRef: 'INV-2023-503',
    location: 'Main Branch'
  },
  {
    id: '4',
    refNo: 'SPAY-2023-008',
    paidOn: '2023-10-26 16:45',
    amount: 75000,
    customer: 'Walk-in Customer',
    contactId: 'CO0001',
    customerGroup: 'General',
    method: 'QRIS',
    sellRef: 'INV-2023-505',
    location: 'Store 1'
  },
  {
    id: '5',
    refNo: 'SPAY-2023-012',
    paidOn: '2023-10-27 09:00',
    amount: 1000000,
    customer: 'John Doe',
    contactId: 'CO0012',
    customerGroup: 'VIP',
    method: 'Cash',
    sellRef: 'INV-2023-502', // Partial payment installment
    location: 'Store 1'
  }
];

export const SellPaymentReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [visibleColumns, setVisibleColumns] = useState({
    refNo: true,
    paidOn: true,
    amount: true,
    customer: true,
    contactId: true,
    customerGroup: true,
    method: true,
    sellRef: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredData = MOCK_SELL_PAYMENTS.filter(item => 
    item.refNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.contactId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sellRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalReceived = filteredData.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Sell Payment Report</h2>
          <p className="text-sm text-slate-500 mt-1">Audit incoming cash from customer sales and installments</p>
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

      {/* 2. KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
               <Wallet size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Received</p>
               <h3 className="text-2xl font-black text-slate-900">{formatCurrency(totalReceived)}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
               <Receipt size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Count</p>
               <h3 className="text-2xl font-black text-slate-900">{filteredData.length} Payments</h3>
            </div>
         </div>
         <div className="hidden lg:flex bg-primary-gradient p-6 rounded-2xl shadow-lg shadow-primary/20 items-center gap-4 text-white">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
               <Info size={24} />
            </div>
            <div className="text-xs leading-relaxed">
               <p className="font-bold mb-1 uppercase tracking-widest">Financial Audit</p>
               <p className="opacity-90">Verify bank receipts against "Bank Transfer" and "QRIS" method rows.</p>
            </div>
         </div>
      </div>

      {/* 3. Filter Bar */}
      {showFilters && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 animate-slide-up">
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Calendar size={14} /> Paid On
              </label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
           </div>
           
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <User size={14} /> Customer
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Customers</option>
                 <option>Walk-in Customer</option>
                 <option>John Doe</option>
                 <option>Cafe Artisan</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Tags size={14} /> Group
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Groups</option>
                 <option>General</option>
                 <option>VIP</option>
                 <option>Wholesale</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <CreditCard size={14} /> Method
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Methods</option>
                 <option>Cash</option>
                 <option>Bank Transfer</option>
                 <option>QRIS</option>
                 <option>Debit Card</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Search size={14} /> Search
              </label>
              <div className="relative">
                 <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="Ref or Invoice..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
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

            <div className="flex items-center gap-3 text-xs font-bold">
               <span className="text-slate-400">Page Size:</span>
               <select className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-slate-700 shadow-sm outline-none focus:ring-2 focus:ring-primary/20">
                  <option>10 Rows</option>
                  <option>25 Rows</option>
                  <option>50 Rows</option>
               </select>
            </div>
         </div>

         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                     {visibleColumns.refNo && <th className="p-4 pl-6">Reference No</th>}
                     {visibleColumns.paidOn && <th className="p-4">Paid On</th>}
                     {visibleColumns.amount && <th className="p-4 text-right">Amount</th>}
                     {visibleColumns.customer && <th className="p-4">Customer</th>}
                     {visibleColumns.contactId && <th className="p-4">Contact ID</th>}
                     {visibleColumns.customerGroup && <th className="p-4">Group</th>}
                     {visibleColumns.method && <th className="p-4">Method</th>}
                     {visibleColumns.sellRef && <th className="p-4">Sell Invoice</th>}
                     {visibleColumns.action && <th className="p-4 text-center pr-6 sticky right-0 bg-slate-50/50 z-10 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)]">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                     filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition group">
                           {visibleColumns.refNo && (
                              <td className="p-4 pl-6 font-extrabold text-primary">
                                 {item.refNo}
                              </td>
                           )}
                           {visibleColumns.paidOn && <td className="p-4 text-slate-400 text-xs">{item.paidOn}</td>}
                           {visibleColumns.amount && (
                              <td className="p-4 text-right font-black text-slate-900">
                                 {formatCurrency(item.amount)}
                              </td>
                           )}
                           {visibleColumns.customer && (
                              <td className="p-4 font-bold text-slate-700">
                                 {item.customer}
                              </td>
                           )}
                           {visibleColumns.contactId && (
                              <td className="p-4 font-mono text-xs text-slate-400">
                                 {item.contactId}
                              </td>
                           )}
                           {visibleColumns.customerGroup && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-bold text-[10px] uppercase border border-slate-200">
                                    {item.customerGroup}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.method && (
                              <td className="p-4">
                                 <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full uppercase">
                                    <CreditCard size={10} /> {item.method}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.sellRef && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md font-bold text-[10px] border border-blue-100 uppercase tracking-tighter">
                                    {item.sellRef}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky right-0 bg-white group-hover:bg-slate-50 z-10 border-l border-slate-50 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)]">
                                 <button className="p-1.5 text-slate-400 hover:text-primary rounded-lg transition" title="View Transaction">
                                    <Eye size={18} />
                                 </button>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={9} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <Receipt size={48} className="text-slate-100 mb-3" />
                              <p className="font-bold text-lg text-slate-600">No Payments Recorded</p>
                              <p className="text-xs">Adjust your search or filters to see results</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer */}
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td colSpan={2} className="p-5 uppercase tracking-widest text-[10px]">Total Revenue Received</td>
                     {visibleColumns.amount && <td className="p-4 text-right text-lg text-primary-light tracking-tight">{formatCurrency(totalReceived)}</td>}
                     <td colSpan={visibleColumns.action ? 6 : 5}></td>
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Auditing <span className="text-slate-900">{filteredData.length}</span> payment entries
            </div>
            <div className="flex items-center gap-2">
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={20} /></button>
               <button className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25">1</button>
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={20} /></button>
            </div>
         </div>
      </div>

      {/* Financial Insights Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-lg shadow-primary/20">
            <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-100 mb-4 flex items-center gap-2">
               <RefreshCcw size={16} /> Reconciliation Tips
            </h4>
            <p className="text-sm text-blue-50 leading-relaxed mb-4">
               Use this report to match your bank statement at the end of the day. Filter by <strong>Payment Method</strong> to quickly isolate Cash, Card, or Transfer payments.
            </p>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
               <Info size={18} className="text-primary" /> Multi-payment Logic
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500">If a customer pays in installments, each payment will appear as a unique row in this report.</p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500">Ref No with <strong>SPAY</strong> prefix indicates a Sell Payment transaction.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
