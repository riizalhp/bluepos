
import React, { useState } from 'react';
import { 
  Printer, Filter, Calendar, MapPin, 
  FileText, Download, FileSpreadsheet, Columns,
  Search, ChevronLeft, ChevronRight, Info, AlertTriangle,
  ArrowDownLeft, ArrowUpRight, Receipt, CheckCircle
} from 'lucide-react';

export const TaxReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'output' | 'input' | 'expense'>('output');
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');
  const [showChecklist, setShowChecklist] = useState(true);

  // Mock Summary Data
  const summary = {
    output: 4500000, // Sales Tax (PPN Keluaran)
    input: 1500000,  // Purchase Tax (PPN Masukan)
    expense: 250000  // Expense Tax
  };

  const netTax = summary.output - summary.input - summary.expense;

  // Mock Table Data
  const outputData = [
    { date: '2023-10-25', ref: 'INV-2023-001', party: 'Walk-in Customer', taxNo: '-', amount: 150000, method: 'Cash' },
    { date: '2023-10-25', ref: 'INV-2023-002', party: 'John Doe', taxNo: '12.345.678.9-012.000', amount: 450000, method: 'Card' },
    { date: '2023-10-24', ref: 'INV-2023-003', party: 'Cafe A', taxNo: '98.765.432.1-321.000', amount: 3900000, method: 'Bank Transfer' },
  ];

  const inputData = [
    { date: '2023-10-20', ref: 'PO-2023-001', party: 'Univer Suppliers', taxNo: '55.444.333.2-111.000', amount: 1200000, method: 'Bank Transfer' },
    { date: '2023-10-22', ref: 'PO-2023-002', party: 'Fresh Produce Co', taxNo: '-', amount: 300000, method: 'Cash' },
  ];

  const expenseData = [
    { date: '2023-10-28', ref: 'EXP-2023-001', party: 'PLN (Electricity)', taxNo: '00.000.000.0-000.000', amount: 150000, method: 'Bank Transfer' },
    { date: '2023-10-29', ref: 'EXP-2023-002', party: 'Telkom (Internet)', taxNo: '11.222.333.4-555.000', amount: 100000, method: 'Auto-Debit' },
  ];

  const renderTable = () => {
    let data: any[] = [];
    let columns = ['Date', 'Reference No', 'Party', 'Tax Number', 'Payment Method', 'Tax Amount'];
    
    if (activeTab === 'output') data = outputData;
    if (activeTab === 'input') data = inputData;
    if (activeTab === 'expense') data = expenseData;

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className={`p-4 border-b border-gray-200 ${col === 'Tax Amount' ? 'text-right' : ''}`}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {data.length > 0 ? (
              data.map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-50/50 transition">
                  <td className="p-4 text-gray-600">{item.date}</td>
                  <td className="p-4 font-medium text-blue-600">{item.ref}</td>
                  <td className="p-4 text-gray-800 font-medium">{item.party}</td>
                  <td className="p-4 text-gray-500 font-mono text-xs">{item.taxNo}</td>
                  <td className="p-4 text-gray-600">{item.method}</td>
                  <td className="p-4 text-right font-bold text-gray-800">Rp {item.amount.toLocaleString('id-ID')}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="p-12 text-center text-gray-500">
                  No tax data available for this period.
                </td>
              </tr>
            )}
          </tbody>
          <tfoot className="bg-gray-50 font-bold text-sm text-gray-800 border-t border-gray-200">
             <tr>
                <td colSpan={5} className="p-4 text-right">Total {activeTab === 'output' ? 'Output' : activeTab === 'input' ? 'Input' : 'Expense'} Tax:</td>
                <td className="p-4 text-right">
                   Rp {data.reduce((sum, item) => sum + item.amount, 0).toLocaleString('id-ID')}
                </td>
             </tr>
          </tfoot>
        </table>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Tax Report</h2>
          <p className="text-sm text-gray-500">Input Tax (Purchase) vs Output Tax (Sales)</p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
           {/* Filters */}
           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
              </select>
              <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                 <option>This Month</option>
                 <option>Last Month</option>
                 <option>This Quarter</option>
                 <option>This Year</option>
              </select>
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm">
              <Printer size={18} /> Print
           </button>
        </div>
      </div>

      {/* 2. Setup Checklist Reminder */}
      {showChecklist && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 relative animate-slide-down">
           <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={20} />
           <div className="flex-1">
              <h4 className="font-bold text-yellow-800 text-sm mb-1">Setup Requirement for Tax Reporting</h4>
              <p className="text-sm text-yellow-700 mb-2">Ensure the following are configured to generate accurate tax reports:</p>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-yellow-800">
                 <span className="flex items-center gap-1"><CheckCircle size={12}/> Tax Rates configured in Settings</span>
                 <span className="flex items-center gap-1"><CheckCircle size={12}/> Order Tax assigned in Sales</span>
                 <span className="flex items-center gap-1"><CheckCircle size={12}/> Product Tax assigned</span>
              </div>
           </div>
           <button onClick={() => setShowChecklist(false)} className="text-yellow-500 hover:text-yellow-700">
              <span className="sr-only">Close</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>
      )}

      {/* 3. Overall Summary */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
         <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Overall Tax Summary</h3>
         
         <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex-1 w-full space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-50 border border-green-100 rounded-lg">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-full text-green-600 shadow-sm"><ArrowUpRight size={18} /></div>
                      <span className="font-medium text-gray-700">Output Tax (Sales)</span>
                   </div>
                   <span className="text-lg font-bold text-green-700">+ Rp {summary.output.toLocaleString('id-ID')}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-red-50 border border-red-100 rounded-lg">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-full text-red-600 shadow-sm"><ArrowDownLeft size={18} /></div>
                      <span className="font-medium text-gray-700">Input Tax (Purchase)</span>
                   </div>
                   <span className="text-lg font-bold text-red-700">- Rp {summary.input.toLocaleString('id-ID')}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-orange-50 border border-orange-100 rounded-lg">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-full text-orange-600 shadow-sm"><Receipt size={18} /></div>
                      <span className="font-medium text-gray-700">Expense Tax</span>
                   </div>
                   <span className="text-lg font-bold text-orange-700">- Rp {summary.expense.toLocaleString('id-ID')}</span>
                </div>
            </div>

            {/* Net Calculation */}
            <div className={`p-6 rounded-2xl border-2 w-full md:w-96 text-center ${netTax >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'}`}>
                <p className="text-sm font-bold text-gray-500 uppercase mb-2">
                   {netTax >= 0 ? 'Tax Payable (Kurang Bayar)' : 'Tax Credit (Lebih Bayar)'}
                </p>
                <h2 className={`text-4xl font-extrabold ${netTax >= 0 ? 'text-blue-700' : 'text-green-700'}`}>
                   Rp {Math.abs(netTax).toLocaleString('id-ID')}
                </h2>
                <p className="text-xs text-gray-500 mt-2">
                   Output Tax - Input Tax - Expense Tax
                </p>
            </div>
         </div>
      </div>

      {/* 4. Details Tabs & Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         {/* Tabs */}
         <div className="flex border-b border-gray-100">
            <button 
               onClick={() => setActiveTab('output')}
               className={`flex-1 py-4 text-sm font-bold text-center transition-colors border-b-2 
                  ${activeTab === 'output' ? 'border-green-500 text-green-700 bg-green-50/50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
               Output Tax (Sales)
            </button>
            <button 
               onClick={() => setActiveTab('input')}
               className={`flex-1 py-4 text-sm font-bold text-center transition-colors border-b-2 
                  ${activeTab === 'input' ? 'border-red-500 text-red-700 bg-red-50/50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
               Input Tax (Purchase)
            </button>
            <button 
               onClick={() => setActiveTab('expense')}
               className={`flex-1 py-4 text-sm font-bold text-center transition-colors border-b-2 
                  ${activeTab === 'expense' ? 'border-orange-500 text-orange-700 bg-orange-50/50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
               Expense Tax
            </button>
         </div>

         {/* Toolbar */}
         <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                  <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF"><Download size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print"><Printer size={18} /></button>
               </div>
               <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                  <Columns size={16} /> <span>Columns</span>
               </button>
            </div>
            
            <div className="w-full md:w-64 relative">
               <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
               <input type="text" placeholder="Search transaction..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" />
            </div>
         </div>

         {/* Render Active Table */}
         {renderTable()}

         {/* Pagination */}
         <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50/30">
            <div className="text-sm text-gray-500">
               Showing 1 to 10 of 24 entries
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronLeft size={16} /></button>
               <button className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

    </div>
  );
};
