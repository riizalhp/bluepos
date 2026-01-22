
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Eye, Edit, Trash2, ArrowRight, Truck, MapPin, Calendar, X,
  MoreVertical, Plus
} from 'lucide-react';

// Mock Data
const MOCK_TRANSFERS = [
  { 
    id: '1', 
    date: '2023-10-28 10:30', 
    refNo: 'TR-2023-001', 
    locationFrom: 'Gudang Pusat', 
    locationTo: 'Outlet A', 
    status: 'Completed', 
    shippingCharges: 50000, 
    totalAmount: 2500000, 
    notes: 'Restock monthly supply' 
  },
  { 
    id: '2', 
    date: '2023-10-29 14:15', 
    refNo: 'TR-2023-002', 
    locationFrom: 'Warehouse B', 
    locationTo: 'Awesome Restaurant', 
    status: 'Pending', 
    shippingCharges: 0, 
    totalAmount: 1200000, 
    notes: 'Urgent request for coffee beans' 
  },
  { 
    id: '3', 
    date: '2023-10-25 09:00', 
    refNo: 'TR-2023-003', 
    locationFrom: 'Outlet A', 
    locationTo: 'Gudang Pusat', 
    status: 'Cancelled', 
    shippingCharges: 0, 
    totalAmount: 500000, 
    notes: 'Return damaged goods' 
  },
];

export const StockTransferList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    status: '',
    locationFrom: '',
    locationTo: '',
    dateRange: ''
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    refNo: true,
    locationFrom: true,
    locationTo: true,
    status: true,
    shippingCharges: true,
    totalAmount: true,
    notes: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'pending': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Filter Logic
  const filteredData = MOCK_TRANSFERS.filter(item => 
    (item.refNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
     item.notes.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.status === '' || item.status === filters.status) &&
    (filters.locationFrom === '' || item.locationFrom === filters.locationFrom) &&
    (filters.locationTo === '' || item.locationTo === filters.locationTo)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">All Stock Transfers</h2>
          <p className="text-sm text-gray-500 mt-1">Manage stock movement between different locations</p>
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
             <Plus size={18} /> Add Transfer
           </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date Range</label>
              <div className="relative">
                 <input type="date" className="w-full border-gray-300 rounded-lg p-2 pl-8 text-sm focus:ring-blue-500 focus:border-blue-500" />
                 <Calendar className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
              </div>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
              <select 
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.status}
                 onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                 <option value="">All Status</option>
                 <option value="Completed">Completed</option>
                 <option value="Pending">Pending</option>
                 <option value="Cancelled">Cancelled</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Location (From)</label>
              <select 
                 className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                 value={filters.locationFrom}
                 onChange={(e) => setFilters({...filters, locationFrom: e.target.value})}
              >
                 <option value="">All Locations</option>
                 <option value="Gudang Pusat">Gudang Pusat</option>
                 <option value="Warehouse B">Warehouse B</option>
              </select>
           </div>
           <div className="flex items-end">
              <button 
                onClick={() => setFilters({ status: '', locationFrom: '', locationTo: '', dateRange: '' })}
                className="w-full text-sm text-red-500 hover:text-red-700 font-medium flex items-center justify-center gap-1 hover:bg-red-50 px-3 py-2 rounded-lg transition border border-transparent hover:border-red-100"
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
                placeholder="Search transfer..." 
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
                     {visibleColumns.refNo && <th className="p-4 border-b border-gray-200">Reference No</th>}
                     {visibleColumns.locationFrom && <th className="p-4 border-b border-gray-200">Location (From)</th>}
                     {visibleColumns.locationTo && <th className="p-4 border-b border-gray-200">Location (To)</th>}
                     {visibleColumns.status && <th className="p-4 border-b border-gray-200">Status</th>}
                     {visibleColumns.shippingCharges && <th className="p-4 border-b border-gray-200 text-right">Shipping</th>}
                     {visibleColumns.totalAmount && <th className="p-4 border-b border-gray-200 text-right">Total Amount</th>}
                     {visibleColumns.notes && <th className="p-4 border-b border-gray-200">Notes</th>}
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center sticky right-0 bg-gray-50 z-10">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/50 transition">
                           {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                           {visibleColumns.refNo && <td className="p-4 font-bold text-blue-600">{item.refNo}</td>}
                           
                           {/* Location Logic */}
                           {visibleColumns.locationFrom && <td className="p-4 text-gray-700">{item.locationFrom}</td>}
                           {visibleColumns.locationTo && (
                             <td className="p-4">
                                <div className="flex items-center gap-2">
                                   {visibleColumns.locationFrom && <ArrowRight size={14} className="text-gray-400" />}
                                   <span className="text-gray-900 font-medium">{item.locationTo}</span>
                                </div>
                             </td>
                           )}

                           {visibleColumns.status && (
                             <td className="p-4">
                               <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadge(item.status)}`}>
                                 {item.status}
                               </span>
                             </td>
                           )}
                           {visibleColumns.shippingCharges && <td className="p-4 text-right text-gray-600">Rp {item.shippingCharges.toLocaleString('id-ID')}</td>}
                           {visibleColumns.totalAmount && <td className="p-4 text-right font-bold text-gray-900">Rp {item.totalAmount.toLocaleString('id-ID')}</td>}
                           {visibleColumns.notes && <td className="p-4 text-gray-500 text-xs italic max-w-xs truncate">{item.notes}</td>}
                           
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky right-0 bg-white shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.05)] border-l border-gray-50">
                                 <div className="flex items-center justify-center gap-2">
                                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition" title="View"><Eye size={16} /></button>
                                    <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition" title="Edit"><Edit size={16} /></button>
                                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded transition" title="Delete"><Trash2 size={16} /></button>
                                    <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition" title="Print"><Printer size={16} /></button>
                                 </div>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={10} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Truck size={48} className="text-gray-200 mb-3" />
                              <p className="font-medium text-gray-600">No stock transfers found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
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
