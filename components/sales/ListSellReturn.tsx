
import React, { useState } from 'react';
import { 
  Plus, Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Eye, Edit, Trash2, RotateCcw, MapPin, User, Calendar, X,
  DollarSign
} from 'lucide-react';

// Mock Data for Sell Returns
const MOCK_SELL_RETURNS = [
  { 
    id: '1', 
    date: '2023-10-28 14:00', 
    invoiceNo: 'CN-2023-001', 
    parentSale: 'INV-2023-001',
    customer: 'Walk-in Customer', 
    location: 'Main Branch', 
    paymentStatus: 'Paid', 
    totalAmount: 50000, 
    paymentDue: 0 
  },
  { 
    id: '2', 
    date: '2023-10-29 09:30', 
    invoiceNo: 'CN-2023-002', 
    parentSale: 'INV-2023-045',
    customer: 'John Doe', 
    location: 'Store 1', 
    paymentStatus: 'Due', 
    totalAmount: 125000, 
    paymentDue: 125000 
  },
];

export const ListSellReturn: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    dateRange: '',
    customer: '',
    location: '',
    paymentStatus: '',
    parentSale: ''
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    invoiceNo: true,
    parentSale: true,
    customer: true,
    location: true,
    paymentStatus: true,
    totalAmount: true,
    paymentDue: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter Logic
  const filteredData = MOCK_SELL_RETURNS.filter(item => 
    (item.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
     item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
     item.parentSale.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.location === '' || item.location === filters.location) &&
    (filters.paymentStatus === '' || item.paymentStatus === filters.paymentStatus) &&
    (filters.customer === '' || item.customer.toLowerCase().includes(filters.customer.toLowerCase())) &&
    (filters.parentSale === '' || item.parentSale.toLowerCase().includes(filters.parentSale.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Totals Calculation
  const totalReturnAmount = filteredData.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalPaymentDue = filteredData.reduce((acc, curr) => acc + curr.paymentDue, 0);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Paid': return 'bg-green-100 text-green-700 border-green-200';
      case 'Due': return 'bg-red-100 text-red-700 border-red-200';
      case 'Partial': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">List Sell Return</h2>
          <p className="text-sm text-gray-500 mt-1">Manage sales returns and refunds</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className={`px-4 py-2 border rounded-lg text-sm font-medium flex items-center gap-2 transition
               ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
           >
             <Filter size={16} /> Filters
           </button>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
             <Plus size={18} /> Add Return
           </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date Range</label>
              <div className="relative">
                 <input type="date" className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500" />
                 <Calendar className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Customer</label>
              <div className="relative">
                <input 
                   type="text"
                   placeholder="Customer name..."
                   className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500"
                   value={filters.customer}
                   onChange={(e) => setFilters({...filters, customer: e.target.value})}
                />
                <User className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Location</label>
              <div className="relative">
                <select 
                   className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
                   value={filters.location}
                   onChange={(e) => setFilters({...filters, location: e.target.value})}
                >
                   <option value="">All Locations</option>
                   <option value="Main Branch">Main Branch</option>
                   <option value="Store 1">Store 1</option>
                </select>
                <MapPin className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Payment Status</label>
              <select 
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.paymentStatus}
                 onChange={(e) => setFilters({...filters, paymentStatus: e.target.value})}
              >
                 <option value="">All Status</option>
                 <option value="Paid">Paid</option>
                 <option value="Due">Due</option>
                 <option value="Partial">Partial</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Parent Sale</label>
              <input 
                 type="text"
                 placeholder="Invoice No..."
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.parentSale}
                 onChange={(e) => setFilters({...filters, parentSale: e.target.value})}
              />
           </div>
           <div className="col-span-full flex justify-end items-end pt-1 border-t border-gray-50 mt-1">
              <button 
                onClick={() => setFilters({ location: '', customer: '', paymentStatus: '', dateRange: '', parentSale: '' })}
                className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1 hover:bg-red-50 px-3 py-1.5 rounded transition"
              >
                <X size={14} /> Clear Filters
              </button>
           </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible min-h-[400px] flex flex-col">
         
         {/* Toolbar */}
         <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
           <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                 <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV"><FileText size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF"><Download size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print"><Printer size={18} /></button>
              </div>

              <div className="relative">
                <button 
                  onClick={() => setShowColMenu(!showColMenu)}
                  className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm"
                >
                  <Columns size={16} />
                  <span>Column visibility</span>
                </button>
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2 grid grid-cols-1 gap-1">
                    {Object.keys(visibleColumns).map(col => (
                      <label key={col} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={visibleColumns[col as keyof typeof visibleColumns]} 
                          onChange={() => toggleColumn(col as keyof typeof visibleColumns)}
                          className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2" 
                        />
                        <span className="text-sm text-gray-700 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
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
                placeholder="Search return..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
         </div>
         
         {/* Table */}
         <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                     {visibleColumns.invoiceNo && <th className="p-4 border-b border-gray-200">Invoice No.</th>}
                     {visibleColumns.parentSale && <th className="p-4 border-b border-gray-200">Parent Sale</th>}
                     {visibleColumns.customer && <th className="p-4 border-b border-gray-200">Customer Name</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                     {visibleColumns.paymentStatus && <th className="p-4 border-b border-gray-200">Payment Status</th>}
                     {visibleColumns.totalAmount && <th className="p-4 border-b border-gray-200 text-right">Total Amount</th>}
                     {visibleColumns.paymentDue && <th className="p-4 border-b border-gray-200 text-right">Payment Due</th>}
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center sticky right-0 bg-gray-50 z-10">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/50 transition">
                           {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                           {visibleColumns.invoiceNo && <td className="p-4 font-bold text-red-600">{item.invoiceNo}</td>}
                           {visibleColumns.parentSale && <td className="p-4 font-medium text-blue-600 cursor-pointer hover:underline">{item.parentSale}</td>}
                           {visibleColumns.customer && <td className="p-4 text-gray-800 font-medium">{item.customer}</td>}
                           {visibleColumns.location && <td className="p-4 text-gray-600">{item.location}</td>}
                           {visibleColumns.paymentStatus && (
                             <td className="p-4">
                               <span className={`px-2 py-1 rounded text-xs font-bold border ${getStatusBadge(item.paymentStatus)}`}>
                                 {item.paymentStatus}
                               </span>
                             </td>
                           )}
                           {visibleColumns.totalAmount && <td className="p-4 text-right font-bold text-gray-900">Rp {item.totalAmount.toLocaleString('id-ID')}</td>}
                           {visibleColumns.paymentDue && <td className="p-4 text-right text-red-600 font-medium">Rp {item.paymentDue.toLocaleString('id-ID')}</td>}
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky right-0 bg-white shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)] border-l border-gray-50">
                                 <div className="flex items-center justify-center gap-2">
                                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="View"><Eye size={16} /></button>
                                    <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded" title="Edit"><Edit size={16} /></button>
                                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 size={16} /></button>
                                 </div>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={9} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <RotateCcw size={48} className="text-gray-200 mb-2" />
                              <p>No sell returns found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>

         {/* Summary Section */}
         <div className="bg-gray-50 border-t border-gray-200 p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl ml-auto">
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center">
                  <span className="text-sm text-gray-500 font-medium">Total Return Amount</span>
                  <span className="font-bold text-gray-900 text-lg">Rp {totalReturnAmount.toLocaleString('id-ID')}</span>
               </div>
               <div className="bg-white p-3 rounded-lg border border-red-100 shadow-sm flex justify-between items-center">
                  <span className="text-sm text-red-500 font-medium">Total Payment Due (Refund)</span>
                  <span className="font-bold text-red-600 text-lg">Rp {totalPaymentDue.toLocaleString('id-ID')}</span>
               </div>
            </div>
         </div>

         {/* Pagination Footer */}
         <div className="p-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-xl">
           <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{filteredData.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-medium text-gray-900">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-medium text-gray-900">{filteredData.length}</span> entries
           </div>
           <div className="flex items-center gap-1">
              <button 
                 onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                 disabled={currentPage === 1}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition"
              >
                 <ChevronLeft size={16} />
              </button>
              <span className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm">{currentPage}</span>
              <button 
                 onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                 disabled={currentPage === totalPages || totalPages === 0}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition"
              >
                 <ChevronRight size={16} />
              </button>
           </div>
         </div>
      </div>
    </div>
  );
};
