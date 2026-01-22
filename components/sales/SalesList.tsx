
import React, { useState } from 'react';
import { 
  FileText, Eye, Download, Printer, Columns, 
  ChevronLeft, ChevronRight, MoreVertical, Edit, Trash2, 
  Search, Filter, FileSpreadsheet, Plus, MapPin, User, Calendar, X, Truck
} from 'lucide-react';

// Mock data (ideally imported, but included here for standalone consistency if needed, or better, imported)
// For this refactor I'll re-declare local mock data or import if the file structure allows. 
// Assuming types are available.
const MOCK_ALL_SALES = [
  { 
    id: '1', date: '2023-10-26 14:30', invoiceNo: 'INV-2023-001', 
    customer: 'Walk-in Customer', contactNumber: '-', location: 'Main Branch', 
    paymentStatus: 'Paid', paymentMethod: 'Cash', 
    totalAmount: 150000, totalPaid: 150000, sellDue: 0, sellReturnDue: 0, 
    shippingStatus: 'Delivered', totalItems: 3, addedBy: 'Mr Demo Admin', 
    staffNote: '', sellNote: 'Regular customer', shippingDetails: '', serviceStaff: ''
  },
  // ... (rest of mock data can be imported or fetched)
];

export const SalesList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    action: true,
    date: true,
    invoiceNo: true,
    customer: true,
    contactNumber: false,
    location: true,
    paymentStatus: true,
    paymentMethod: true,
    totalAmount: true,
    totalPaid: true,
    sellDue: true,
    sellReturnDue: false,
    shippingStatus: true,
    totalItems: true,
    addedBy: true,
  });

  // Filter State
  const [filters, setFilters] = useState({
    location: '',
    customer: '',
    paymentStatus: '',
    dateRange: '',
    user: ''
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-700 border-green-200';
      case 'Partial': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Due': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Overdue': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getShippingStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200';
      case 'Shipped': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Packed': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Ordered': return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'Cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  // Filter Logic
  const filteredData = MOCK_ALL_SALES.filter(sale => 
    (sale.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
     sale.customer.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.location === '' || sale.location === filters.location) &&
    (filters.paymentStatus === '' || sale.paymentStatus === filters.paymentStatus) &&
    (filters.customer === '' || sale.customer.toLowerCase().includes(filters.customer.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Summary Calculations
  const totalAmount = filteredData.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalPaid = filteredData.reduce((acc, curr) => acc + curr.totalPaid, 0);
  const totalDue = filteredData.reduce((acc, curr) => acc + curr.sellDue, 0);
  const paidCount = filteredData.filter(s => s.paymentStatus === 'Paid').length;
  const cashCount = filteredData.filter(s => s.paymentMethod === 'Cash').length;

  return (
    <div className="space-y-6 animate-fade-in">
       {/* Header */}
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">All Sales</h2>
          <p className="text-sm text-gray-500 mt-1">Manage all sales transactions</p>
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
             <Plus size={18} /> Add Sale
           </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Business Location</label>
              <div className="relative">
                <select 
                   className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
                   value={filters.location}
                   onChange={(e) => setFilters({...filters, location: e.target.value})}
                >
                   <option value="">All Locations</option>
                   <option value="Main Branch">Main Branch</option>
                   <option value="Store 1">Store 1</option>
                   <option value="Warehouse">Warehouse</option>
                </select>
                <MapPin className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Customer</label>
              <div className="relative">
                <input 
                   type="text"
                   placeholder="Search customer..."
                   className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500"
                   value={filters.customer}
                   onChange={(e) => setFilters({...filters, customer: e.target.value})}
                />
                <User className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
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
                 <option value="Overdue">Overdue</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date Range</label>
              <div className="relative">
                 <input type="date" className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500" />
                 <Calendar className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Staff / User</label>
              <select 
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.user}
                 onChange={(e) => setFilters({...filters, user: e.target.value})}
              >
                 <option value="">All Users</option>
                 <option value="Mr Demo Admin">Mr Demo Admin</option>
                 <option value="Sarah Cashier">Sarah Cashier</option>
              </select>
           </div>
           <div className="col-span-full md:col-span-3 flex justify-end items-end pt-1">
              <button 
                onClick={() => setFilters({ location: '', customer: '', paymentStatus: '', dateRange: '', user: '' })}
                className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1 hover:bg-red-50 px-3 py-1.5 rounded transition"
              >
                <X size={14} /> Clear Filters
              </button>
           </div>
        </div>
      )}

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
                placeholder="Search invoice..." 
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
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center sticky left-0 bg-gray-50 z-10 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.1)]">Action</th>}
                     {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                     {visibleColumns.invoiceNo && <th className="p-4 border-b border-gray-200">Invoice No.</th>}
                     {visibleColumns.customer && <th className="p-4 border-b border-gray-200">Customer Name</th>}
                     {visibleColumns.contactNumber && <th className="p-4 border-b border-gray-200">Contact Number</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                     {visibleColumns.paymentStatus && <th className="p-4 border-b border-gray-200">Payment Status</th>}
                     {visibleColumns.paymentMethod && <th className="p-4 border-b border-gray-200">Payment Method</th>}
                     {visibleColumns.totalAmount && <th className="p-4 border-b border-gray-200 text-right">Total Amount</th>}
                     {visibleColumns.totalPaid && <th className="p-4 border-b border-gray-200 text-right">Total Paid</th>}
                     {visibleColumns.sellDue && <th className="p-4 border-b border-gray-200 text-right">Sell Due</th>}
                     {visibleColumns.sellReturnDue && <th className="p-4 border-b border-gray-200 text-right">Sell Return Due</th>}
                     {visibleColumns.shippingStatus && <th className="p-4 border-b border-gray-200">Shipping Status</th>}
                     {visibleColumns.totalItems && <th className="p-4 border-b border-gray-200 text-center">Items</th>}
                     {visibleColumns.addedBy && <th className="p-4 border-b border-gray-200">Added By</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((sale) => (
                        <tr key={sale.id} className="hover:bg-blue-50/50 transition">
                           {visibleColumns.action && (
                              <td className="p-4 sticky left-0 bg-white z-10 shadow-[4px_0_10px_-4px_rgba(0,0,0,0.05)] border-r border-gray-100">
                                 <div className="flex items-center justify-center gap-1">
                                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="View"><Eye size={16} /></button>
                                    <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded" title="Edit"><Edit size={16} /></button>
                                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 size={16} /></button>
                                    <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded" title="More"><MoreVertical size={16} /></button>
                                 </div>
                              </td>
                           )}
                           {visibleColumns.date && <td className="p-4 text-gray-600">{sale.date}</td>}
                           {visibleColumns.invoiceNo && <td className="p-4 font-medium text-blue-600 hover:underline cursor-pointer">{sale.invoiceNo}</td>}
                           {visibleColumns.customer && <td className="p-4 text-gray-800 font-medium">{sale.customer}</td>}
                           {visibleColumns.contactNumber && <td className="p-4 text-gray-500">{sale.contactNumber}</td>}
                           {visibleColumns.location && <td className="p-4 text-gray-600">{sale.location}</td>}
                           {visibleColumns.paymentStatus && (
                              <td className="p-4">
                                 <span className={`px-2 py-1 rounded text-xs font-bold border ${getPaymentStatusColor(sale.paymentStatus)}`}>
                                    {sale.paymentStatus}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.paymentMethod && <td className="p-4 text-gray-600">{sale.paymentMethod}</td>}
                           {visibleColumns.totalAmount && <td className="p-4 text-right font-bold text-gray-900">Rp {sale.totalAmount.toLocaleString('id-ID')}</td>}
                           {visibleColumns.totalPaid && <td className="p-4 text-right text-green-600">Rp {sale.totalPaid.toLocaleString('id-ID')}</td>}
                           {visibleColumns.sellDue && <td className="p-4 text-right text-red-600 font-medium">Rp {sale.sellDue.toLocaleString('id-ID')}</td>}
                           {visibleColumns.sellReturnDue && <td className="p-4 text-right text-gray-600">Rp {sale.sellReturnDue.toLocaleString('id-ID')}</td>}
                           {visibleColumns.shippingStatus && (
                              <td className="p-4">
                                 <span className={`px-2 py-1 rounded text-xs font-bold border flex items-center gap-1 w-fit ${getShippingStatusColor(sale.shippingStatus)}`}>
                                    <Truck size={12} /> {sale.shippingStatus}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.totalItems && <td className="p-4 text-center text-gray-600">{sale.totalItems}</td>}
                           {visibleColumns.addedBy && <td className="p-4 text-gray-500 text-xs">{sale.addedBy}</td>}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={15} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Search size={48} className="text-gray-200 mb-2" />
                              <p>No sales found matching your criteria</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>

         <div className="bg-gray-50 border-t border-gray-200 p-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Total Paid</p>
                  <p className="font-bold text-green-600">{paidCount} Trans.</p>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Total Cash</p>
                  <p className="font-bold text-gray-800">{cashCount} Trans.</p>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                  <p className="font-bold text-gray-900">Rp {totalAmount.toLocaleString('id-ID')}</p>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Total Paid Amount</p>
                  <p className="font-bold text-green-600">Rp {totalPaid.toLocaleString('id-ID')}</p>
               </div>
               <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Total Due</p>
                  <p className="font-bold text-red-600">Rp {totalDue.toLocaleString('id-ID')}</p>
               </div>
            </div>
         </div>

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
