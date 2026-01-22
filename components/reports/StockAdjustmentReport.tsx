
import React, { useState } from 'react';
import { 
  FileText, FileSpreadsheet, Download, Printer, Filter, 
  Calendar, MapPin, Search, Columns, ChevronLeft, ChevronRight,
  ClipboardList, AlertCircle, CheckCircle, Info, MoreVertical, Eye, Trash2
} from 'lucide-react';

const MOCK_ADJUSTMENTS = [
  { 
    id: '1', 
    date: '2023-10-28 10:30', 
    refNo: 'ADJ-2023-001', 
    location: 'Main Branch', 
    type: 'Normal', 
    totalAmount: 150000, 
    recoveredAmount: 0, 
    reason: 'Product damaged during display', 
    addedBy: 'Mr Demo Admin' 
  },
  { 
    id: '2', 
    date: '2023-10-29 14:15', 
    refNo: 'ADJ-2023-002', 
    location: 'Warehouse B', 
    type: 'Abnormal', 
    totalAmount: 2500000, 
    recoveredAmount: 500000, 
    reason: 'Stock opname discrepancy (Lost)', 
    addedBy: 'Sarah Manager' 
  },
  { 
    id: '3', 
    date: '2023-10-30 09:00', 
    refNo: 'ADJ-2023-003', 
    location: 'Store 1', 
    type: 'Normal', 
    totalAmount: 75000, 
    recoveredAmount: 75000, 
    reason: 'Expired items - Replaced by supplier', 
    addedBy: 'Mr Demo Admin' 
  },
];

export const StockAdjustmentReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    refNo: true,
    location: true,
    type: true,
    totalAmount: true,
    recoveredAmount: true,
    reason: true,
    addedBy: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  // Filter Logic
  const filteredData = MOCK_ADJUSTMENTS.filter(item => 
    (item.refNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
     item.reason.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (location === 'All Locations' || item.location === location)
  );

  // Totals
  const totalNormal = filteredData.filter(i => i.type === 'Normal').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalAbnormal = filteredData.filter(i => i.type === 'Abnormal').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalAdjustment = filteredData.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalRecovered = filteredData.reduce((acc, curr) => acc + curr.recoveredAmount, 0);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Stock Adjustment Report</h2>
          <p className="text-sm text-gray-500">Audit manual inventory corrections, shrinkage, and damage</p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
                 <option>Warehouse B</option>
              </select>
              <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                 <option>Today</option>
                 <option>This Week</option>
                 <option>This Month</option>
                 <option>Last Month</option>
                 <option>This Financial Year</option>
              </select>
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Normal</p>
            <h3 className="text-xl font-bold text-blue-600">{formatCurrency(totalNormal)}</h3>
            <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1"><CheckCircle size={10}/> Minor repairs & expiration</p>
         </div>
         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-500">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Abnormal</p>
            <h3 className="text-xl font-bold text-red-600">{formatCurrency(totalAbnormal)}</h3>
            <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1"><AlertCircle size={10}/> Major losses or theft</p>
         </div>
         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-slate-800">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Stock Adjustment</p>
            <h3 className="text-xl font-bold text-slate-800">{formatCurrency(totalAdjustment)}</h3>
            <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1"><ClipboardList size={10}/> Total manual correction value</p>
         </div>
         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Amount Recovered</p>
            <h3 className="text-xl font-bold text-green-600">{formatCurrency(totalRecovered)}</h3>
            <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1"><Info size={10}/> Claims & reimbursements</p>
         </div>
      </div>

      {/* Info Alert */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
         <Info className="text-blue-600 shrink-0 mt-0.5" size={20} />
         <div className="text-sm text-blue-800">
            <p className="font-bold mb-1">Audit Insights:</p>
            <p>Adjustments categorized as <strong>Abnormal</strong> should be investigated as they indicate possible inventory shrinkage or process failures.</p>
         </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
         <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
               <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                  <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF"><Download size={18} /></button>
                  <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print"><Printer size={18} /></button>
               </div>

               <div className="relative">
                  <button onClick={() => setShowColMenu(!showColMenu)} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                     <Columns size={16} /> <span>Columns</span>
                  </button>
                  {showColMenu && (
                     <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2 grid grid-cols-1 gap-1">
                        {Object.keys(visibleColumns).map((key) => (
                           <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                              <input type="checkbox" checked={visibleColumns[key as keyof typeof visibleColumns]} onChange={() => toggleColumn(key as keyof typeof visibleColumns)} className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2" />
                              <span className="text-sm capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="w-full lg:w-64 relative">
               <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Search ref or reason..." 
                 className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center sticky left-0 bg-gray-50 z-10">Action</th>}
                     {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                     {visibleColumns.refNo && <th className="p-4 border-b border-gray-200">Reference No</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                     {visibleColumns.type && <th className="p-4 border-b border-gray-200">Adjustment Type</th>}
                     {visibleColumns.totalAmount && <th className="p-4 border-b border-gray-200 text-right">Total Amount</th>}
                     {visibleColumns.recoveredAmount && <th className="p-4 border-b border-gray-200 text-right">Amount Recovered</th>}
                     {visibleColumns.reason && <th className="p-4 border-b border-gray-200">Reason</th>}
                     {visibleColumns.addedBy && <th className="p-4 border-b border-gray-200">Added By</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/30 transition">
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.05)]">
                                 <div className="flex items-center justify-center gap-2">
                                    <button className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition" title="View Detail"><Eye size={14} /></button>
                                    <button className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition" title="Delete"><Trash2 size={14} /></button>
                                 </div>
                              </td>
                           )}
                           {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                           {visibleColumns.refNo && <td className="p-4 font-bold text-blue-600 cursor-pointer hover:underline">{item.refNo}</td>}
                           {visibleColumns.location && <td className="p-4 text-gray-800">{item.location}</td>}
                           {visibleColumns.type && (
                              <td className="p-4">
                                 <span className={`px-2 py-1 rounded text-[10px] font-extrabold uppercase border ${item.type === 'Normal' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                                    {item.type}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.totalAmount && <td className="p-4 text-right font-bold text-gray-900">{formatCurrency(item.totalAmount)}</td>}
                           {visibleColumns.recoveredAmount && <td className="p-4 text-right font-medium text-green-600">{formatCurrency(item.recoveredAmount)}</td>}
                           {visibleColumns.reason && <td className="p-4 text-gray-500 italic max-w-xs truncate" title={item.reason}>{item.reason}</td>}
                           {visibleColumns.addedBy && <td className="p-4 text-gray-600 font-medium">{item.addedBy}</td>}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={9} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <ClipboardList size={48} className="text-gray-200 mb-2" />
                              <p>No stock adjustments found matching your criteria.</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               <tfoot className="bg-gray-50 font-bold text-sm text-gray-800 border-t-2 border-gray-200">
                  <tr>
                     <td colSpan={visibleColumns.action ? 5 : 4} className="p-4 text-right">Total:</td>
                     {visibleColumns.totalAmount && <td className="p-4 text-right">{formatCurrency(totalAdjustment)}</td>}
                     {visibleColumns.recoveredAmount && <td className="p-4 text-right text-green-600">{formatCurrency(totalRecovered)}</td>}
                     <td colSpan={2}></td>
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
            <div className="text-sm text-gray-500">
               Showing <span className="font-medium text-gray-900">{filteredData.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-medium text-gray-900">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-medium text-gray-900">{filteredData.length}</span> entries
            </div>
            <div className="flex items-center gap-1">
               <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronLeft size={16} /></button>
               <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>
    </div>
  );
};
