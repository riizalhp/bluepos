
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Eye, Edit, Trash2, Plus, Upload, Calendar, MapPin, User,
  Receipt, DollarSign, RefreshCw
} from 'lucide-react';

const MOCK_EXPENSES = [
  { 
    id: '1', date: '2023-10-28', refNo: 'EXP-2023-001', 
    category: 'Utilities', subCategory: 'Electricity', location: 'Main Branch', 
    paymentStatus: 'Paid', tax: 0, totalAmount: 1500000, paymentDue: 0,
    expenseFor: 'Operational', contact: 'PLN Persero', note: 'Monthly bill', 
    addedBy: 'Mr Demo Admin', recurring: true
  },
  { 
    id: '2', date: '2023-10-29', refNo: 'EXP-2023-002', 
    category: 'Rent', subCategory: 'Shop Rent', location: 'Store 1', 
    paymentStatus: 'Due', tax: 500000, totalAmount: 5500000, paymentDue: 5500000,
    expenseFor: 'Premises', contact: 'Building Owner', note: 'October Rent', 
    addedBy: 'Sarah Manager', recurring: true
  },
  { 
    id: '3', date: '2023-10-30', refNo: 'EXP-2023-003', 
    category: 'Marketing', subCategory: 'Social Media', location: 'Main Branch', 
    paymentStatus: 'Partial', tax: 0, totalAmount: 750000, paymentDue: 350000,
    expenseFor: 'Ads', contact: 'Meta Ads', note: 'IG Promo', 
    addedBy: 'Mr Demo Admin', recurring: false
  },
];

export const ExpenseList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    dateRange: '',
    category: '',
    paymentStatus: '',
    location: '',
    contact: ''
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    action: true,
    date: true,
    refNo: true,
    recurring: true,
    category: true,
    location: true,
    paymentStatus: true,
    tax: false,
    totalAmount: true,
    paymentDue: true,
    expenseFor: true,
    contact: true,
    note: true,
    addedBy: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getPaymentStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'paid': return 'bg-green-100 text-green-700 border-green-200';
      case 'due': return 'bg-red-100 text-red-700 border-red-200';
      case 'partial': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Filter Logic
  const filteredData = MOCK_EXPENSES.filter(item => 
    (item.refNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
     item.note.toLowerCase().includes(searchTerm.toLowerCase()) ||
     item.contact.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.location === '' || item.location === filters.location) &&
    (filters.paymentStatus === '' || item.paymentStatus === filters.paymentStatus) &&
    (filters.category === '' || item.category === filters.category)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Summaries
  const totalExpenseAmount = filteredData.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalExpenseDue = filteredData.reduce((acc, curr) => acc + curr.paymentDue, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">All Expenses</h2>
          <p className="text-sm text-gray-500 mt-1">Manage operational costs and overheads</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className={`px-4 py-2 border rounded-lg text-sm font-medium flex items-center gap-2 transition
               ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
           >
             <Filter size={16} /> Filters
           </button>
           <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition flex items-center gap-2 shadow-sm">
             <Upload size={18} /> Import
           </button>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
             <Plus size={18} /> Add Expense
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
              <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
              <select 
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.category}
                 onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                 <option value="">All Categories</option>
                 <option value="Utilities">Utilities</option>
                 <option value="Rent">Rent</option>
                 <option value="Marketing">Marketing</option>
              </select>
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
              <label className="block text-xs font-semibold text-gray-600 mb-1">Contact</label>
              <div className="relative">
                <input 
                   type="text"
                   placeholder="Supplier/Employee"
                   className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500"
                   value={filters.contact}
                   onChange={(e) => setFilters({...filters, contact: e.target.value})}
                />
                <User className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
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
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2 grid grid-cols-1 gap-1 max-h-64 overflow-y-auto">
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
                placeholder="Search expenses..." 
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
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center sticky left-0 bg-gray-50 z-10 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.1)]">Action</th>}
                     {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                     {visibleColumns.refNo && <th className="p-4 border-b border-gray-200">Reference No</th>}
                     {visibleColumns.category && <th className="p-4 border-b border-gray-200">Category</th>}
                     {visibleColumns.recurring && <th className="p-4 border-b border-gray-200 text-center">Recurring</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                     {visibleColumns.paymentStatus && <th className="p-4 border-b border-gray-200">Payment Status</th>}
                     {visibleColumns.tax && <th className="p-4 border-b border-gray-200 text-right">Tax</th>}
                     {visibleColumns.totalAmount && <th className="p-4 border-b border-gray-200 text-right">Total Amount</th>}
                     {visibleColumns.paymentDue && <th className="p-4 border-b border-gray-200 text-right">Payment Due</th>}
                     {visibleColumns.expenseFor && <th className="p-4 border-b border-gray-200">Expense For</th>}
                     {visibleColumns.contact && <th className="p-4 border-b border-gray-200">Contact</th>}
                     {visibleColumns.note && <th className="p-4 border-b border-gray-200">Note</th>}
                     {visibleColumns.addedBy && <th className="p-4 border-b border-gray-200">Added By</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/50 transition relative">
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky left-0 bg-white z-10 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.05)] border-r border-gray-100">
                                 <div className="flex items-center justify-center gap-1">
                                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Edit"><Edit size={16} /></button>
                                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 size={16} /></button>
                                    <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded" title="View"><Eye size={16} /></button>
                                 </div>
                              </td>
                           )}
                           {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                           {visibleColumns.refNo && <td className="p-4 font-medium text-gray-800">{item.refNo}</td>}
                           {visibleColumns.category && (
                             <td className="p-4">
                                <span className="font-medium text-gray-800">{item.category}</span>
                                {item.subCategory && <span className="text-xs text-gray-500 block"> - {item.subCategory}</span>}
                             </td>
                           )}
                           {visibleColumns.recurring && (
                             <td className="p-4 text-center">
                                {item.recurring && <RefreshCw size={16} className="text-blue-500 mx-auto" />}
                             </td>
                           )}
                           {visibleColumns.location && <td className="p-4 text-gray-600">{item.location}</td>}
                           {visibleColumns.paymentStatus && (
                             <td className="p-4">
                               <span className={`px-2 py-1 rounded text-xs font-bold border ${getPaymentStatusBadge(item.paymentStatus)}`}>
                                 {item.paymentStatus}
                               </span>
                             </td>
                           )}
                           {visibleColumns.tax && <td className="p-4 text-right text-gray-600">Rp {item.tax.toLocaleString('id-ID')}</td>}
                           {visibleColumns.totalAmount && <td className="p-4 text-right font-bold text-gray-900">Rp {item.totalAmount.toLocaleString('id-ID')}</td>}
                           {visibleColumns.paymentDue && <td className="p-4 text-right font-medium text-red-600">Rp {item.paymentDue.toLocaleString('id-ID')}</td>}
                           {visibleColumns.expenseFor && <td className="p-4 text-gray-600">{item.expenseFor}</td>}
                           {visibleColumns.contact && <td className="p-4 text-gray-600">{item.contact}</td>}
                           {visibleColumns.note && <td className="p-4 text-gray-500 text-xs italic max-w-xs truncate">{item.note}</td>}
                           {visibleColumns.addedBy && <td className="p-4 text-gray-600 text-xs">{item.addedBy}</td>}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={14} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Receipt size={48} className="text-gray-200 mb-2" />
                              <p>No expenses found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>

         {/* Footer Summary & Pagination */}
         <div className="bg-white border-t border-gray-200 rounded-b-xl">
            {/* Totals Section */}
            <div className="p-4 bg-gray-50 flex flex-wrap gap-4 border-b border-gray-100 justify-end">
               <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-full"><DollarSign size={16} /></div>
                  <div>
                     <p className="text-xs text-gray-500 font-semibold uppercase">Total Expense</p>
                     <p className="text-lg font-bold text-gray-900">Rp {totalExpenseAmount.toLocaleString('id-ID')}</p>
                  </div>
               </div>
               <div className="bg-white px-4 py-2 rounded-lg border border-red-100 shadow-sm flex items-center gap-3">
                  <div className="p-2 bg-red-50 text-red-600 rounded-full"><DollarSign size={16} /></div>
                  <div>
                     <p className="text-xs text-gray-500 font-semibold uppercase">Total Due</p>
                     <p className="text-lg font-bold text-red-600">Rp {totalExpenseDue.toLocaleString('id-ID')}</p>
                  </div>
               </div>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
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
    </div>
  );
};
