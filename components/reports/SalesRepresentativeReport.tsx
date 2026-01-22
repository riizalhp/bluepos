
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, TrendingUp, DollarSign,
  Receipt, Wallet, Percent, Info, Eye, ArrowRight,
  ChevronDown, X, Briefcase
} from 'lucide-react';

const MOCK_SALES_ADDED = [
  { id: '1', date: '2023-10-25 10:20', invoiceNo: 'INV-2023-501', customer: 'Cafe Artisan', location: 'Main Branch', status: 'Paid', total: 750000, paid: 750000, due: 0 },
  { id: '2', date: '2023-10-25 14:05', invoiceNo: 'INV-2023-505', customer: 'Walk-in Customer', location: 'Main Branch', status: 'Partial', total: 150000, paid: 50000, due: 100000 },
  { id: '3', date: '2023-10-26 11:30', invoiceNo: 'INV-2023-512', customer: 'John Doe', location: 'Main Branch', status: 'Due', total: 450000, paid: 0, due: 450000 },
  { id: '4', date: '2023-10-27 09:45', invoiceNo: 'INV-2023-520', customer: 'Hotel Mulia', location: 'Main Branch', status: 'Paid', total: 2500000, paid: 2500000, due: 0 },
];

const MOCK_COMMISSION_DATA = [
  { id: '1', date: '2023-10-25', ref: 'INV-2023-501', amount: 750000, commission_percent: 5, commission_amount: 37500 },
  { id: '2', date: '2023-10-27', ref: 'INV-2023-520', amount: 2500000, commission_percent: 5, commission_amount: 125000 },
];

export const SalesRepresentativeReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sales' | 'commission' | 'expenses'>('sales');
  const [staff, setStaff] = useState('Sarah Cashier');
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    invoice: true,
    customer: true,
    location: true,
    status: true,
    total: true,
    paid: true,
    due: true,
    action: true
  });

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const summary = {
    totalSale: 3850000,
    totalReturn: 0,
    totalExpense: 150000,
    totalCommission: 162500
  };

  const netSale = summary.totalSale - summary.totalReturn - summary.totalExpense;

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header & Filters */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sales Representative Report</h2>
            <p className="text-sm text-slate-500 mt-1">Track performance and commission for individual staff</p>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
             <div className="relative group flex-1 min-w-[200px]">
                <select 
                  className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary focus:border-primary appearance-none transition-all"
                  value={staff}
                  onChange={(e) => setStaff(e.target.value)}
                >
                   <option>Sarah Cashier</option>
                   <option>John Nightstaff</option>
                   <option>Admin User</option>
                </select>
                <User className="absolute left-3.5 top-3 text-primary" size={18} />
                <ChevronDown className="absolute right-3.5 top-3.5 text-slate-400 pointer-events-none" size={14} />
             </div>

             <div className="relative group flex-1 min-w-[160px]">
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
             </div>

             <div className="relative group flex-1 min-w-[160px]">
                <select className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-primary appearance-none transition-all">
                   <option>This Month</option>
                   <option>Last Month</option>
                   <option>Custom Range</option>
                </select>
                <Calendar className="absolute left-3.5 top-3 text-slate-400" size={18} />
             </div>
          </div>
        </div>
      </div>

      {/* 2. KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-blue-50 text-primary rounded-2xl">
                  <TrendingUp size={24} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue</span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Sales - Return</p>
            <h3 className="text-2xl font-black text-slate-900">{formatCurrency(summary.totalSale - summary.totalReturn)}</h3>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group hover:border-red-200 transition-all">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                  <Receipt size={24} />
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Costs</span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Expense</p>
            <h3 className="text-2xl font-black text-slate-900">{formatCurrency(summary.totalExpense)}</h3>
         </div>

         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-125"></div>
            <div className="relative z-10">
               <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit mb-4">
                  <Wallet size={20} />
               </div>
               <p className="text-xs font-bold text-blue-100 uppercase mb-1 tracking-wider">Net Contribution</p>
               <h3 className="text-2xl font-black">{formatCurrency(netSale)}</h3>
            </div>
         </div>

         <div className="bg-emerald-600 p-6 rounded-3xl text-white shadow-xl shadow-emerald-200 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-125"></div>
            <div className="relative z-10">
               <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit mb-4">
                  <Percent size={20} />
               </div>
               <p className="text-xs font-bold text-emerald-100 uppercase mb-1 tracking-wider">Commission Earned</p>
               <h3 className="text-2xl font-black">{formatCurrency(summary.totalCommission)}</h3>
            </div>
         </div>
      </div>

      {/* 3. Main Report Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
         {/* Tabs Section */}
         <div className="flex bg-slate-50/50 border-b border-slate-100 p-1.5">
            <button 
               onClick={() => setActiveTab('sales')}
               className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-2xl transition-all
                  ${activeTab === 'sales' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
               Sales Added
            </button>
            <button 
               onClick={() => setActiveTab('commission')}
               className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-2xl transition-all
                  ${activeTab === 'commission' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
               Sales With Commission
            </button>
            <button 
               onClick={() => setActiveTab('expenses')}
               className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-2xl transition-all
                  ${activeTab === 'expenses' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
               Expenses
            </button>
         </div>

         {/* Toolbar */}
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-white">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2 text-slate-500 hover:text-primary transition" title="Print"><Printer size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-success transition" title="Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-danger transition" title="PDF"><Download size={18} /></button>
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowColMenu(!showColMenu)}
                    className="flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-100 transition"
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

            <div className="relative w-full lg:w-64">
               <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
               <input type="text" placeholder="Search invoice..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
         </div>

         {/* Table Content */}
         <div className="overflow-x-auto flex-1 custom-scrollbar">
            {activeTab === 'sales' && (
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                    <tr>
                      {visibleColumns.date && <th className="p-4 border-b border-slate-200">Date</th>}
                      {visibleColumns.invoice && <th className="p-4 border-b border-slate-200">Invoice No.</th>}
                      {visibleColumns.customer && <th className="p-4 border-b border-slate-200">Customer</th>}
                      {visibleColumns.location && <th className="p-4 border-b border-slate-200">Location</th>}
                      {visibleColumns.status && <th className="p-4 border-b border-slate-200 text-center">Payment</th>}
                      {visibleColumns.total && <th className="p-4 border-b border-slate-200 text-right">Total Amount</th>}
                      {visibleColumns.paid && <th className="p-4 border-b border-slate-200 text-right">Paid</th>}
                      {visibleColumns.due && <th className="p-4 border-b border-slate-200 text-right pr-6">Due</th>}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                    {MOCK_SALES_ADDED.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition group">
                          {visibleColumns.date && <td className="p-4 pl-6 text-slate-500 text-xs italic">{item.date}</td>}
                          {visibleColumns.invoice && <td className="p-4 font-black text-primary">{item.invoiceNo}</td>}
                          {visibleColumns.customer && <td className="p-4 font-bold text-slate-700">{item.customer}</td>}
                          {visibleColumns.location && <td className="p-4 text-slate-500 text-xs"><div className="flex items-center gap-1"><MapPin size={12}/>{item.location}</div></td>}
                          {visibleColumns.status && (
                            <td className="p-4 text-center">
                                <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter border ${
                                  item.status === 'Paid' ? 'bg-green-50 text-green-700 border-green-100' : 
                                  item.status === 'Partial' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-red-50 text-red-700 border-red-100'
                                }`}>
                                  {item.status}
                                </span>
                            </td>
                          )}
                          {visibleColumns.total && <td className="p-4 text-right font-black text-slate-900">{formatCurrency(item.total)}</td>}
                          {visibleColumns.paid && <td className="p-4 text-right text-green-600 font-medium">{formatCurrency(item.paid)}</td>}
                          {visibleColumns.due && <td className="p-4 text-right font-bold text-red-600 pr-6">{formatCurrency(item.due)}</td>}
                      </tr>
                    ))}
                </tbody>
                <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                    <td colSpan={5} className="p-5 pl-6 uppercase tracking-widest text-[10px]">Staff Performance Total</td>
                    <td className="p-5 text-right">{formatCurrency(summary.totalSale)}</td>
                    <td className="p-5 text-right text-green-400">{formatCurrency(3300000)}</td>
                    <td className="p-5 text-right pr-6 text-red-400">{formatCurrency(550000)}</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {activeTab === 'commission' && (
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="p-4 pl-6">Date</th>
                      <th className="p-4">Ref Invoice</th>
                      <th className="p-4 text-right">Eligible Amount</th>
                      <th className="p-4 text-center">Comm. %</th>
                      <th className="p-4 text-right pr-6">Comm. Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                    {MOCK_COMMISSION_DATA.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition group">
                          <td className="p-4 pl-6 text-slate-500">{item.date}</td>
                          <td className="p-4 font-black text-primary">{item.ref}</td>
                          <td className="p-4 text-right font-medium text-slate-800">{formatCurrency(item.amount)}</td>
                          <td className="p-4 text-center">
                             <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-black">{item.commission_percent}%</span>
                          </td>
                          <td className="p-4 text-right font-black text-emerald-600 pr-6">{formatCurrency(item.commission_amount)}</td>
                      </tr>
                    ))}
                </tbody>
                <tfoot className="bg-emerald-900 text-white font-bold text-sm">
                  <tr>
                    <td colSpan={4} className="p-5 pl-6 uppercase tracking-widest text-[10px]">Total Commission to Pay</td>
                    <td className="p-5 text-right pr-6 text-lg">{formatCurrency(summary.totalCommission)}</td>
                  </tr>
                </tfoot>
              </table>
            )}

            {activeTab === 'expenses' && (
              <div className="p-20 text-center text-slate-400">
                  <Receipt size={48} className="mx-auto mb-3 opacity-20" />
                  <p className="font-bold text-slate-600">No expenses recorded for this staff.</p>
                  <p className="text-xs mt-1">Staff-specific costs like transport or lunch will appear here.</p>
              </div>
            )}
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white rounded-b-3xl">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <Info size={14} className="text-primary" />
               Staff ID: <span className="text-slate-900 font-black">ST-0042</span>
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={16} /></button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Audit Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-2xl">
               <Briefcase size={24} className="text-blue-400" />
            </div>
            <div>
               <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-300 mb-2">Manager Insight</h4>
               <p className="text-sm text-slate-300 leading-relaxed">
                  Analyze the <strong>Due</strong> column for invoices added by this staff. If one representative has consistently high receivables, check if they are following payment collection procedures.
               </p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest text-[10px]">
               <Info size={18} className="text-primary" /> About Commission
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Commission percentages are defined in <strong>User Management &gt; Commission Agents</strong>.</p>
               </div>
               <div className="flex items-start gap-3 text-xs text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p>Invoices marked as <strong>Draft</strong> or <strong>Cancelled</strong> are excluded from commission calculations.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
