
import React, { useState } from 'react';
import { 
  Truck, Plus, Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  MoreVertical, Eye, Edit, Trash2, Calendar, UploadCloud, 
  Save, X, Info, CreditCard, Banknote, HelpCircle, User,
  RotateCcw
} from 'lucide-react';

interface PurchasesProps {
  view?: string;
}

// --- Mock Data ---
const MOCK_PURCHASES = [
  { id: '1', date: '2023-10-25', ref: 'PO-2023-001', location: 'Main Branch', supplier: 'Univer Suppliers', status: 'Received', paymentStatus: 'Paid', total: 1500000, due: 0, addedBy: 'Mr Demo Admin' },
  { id: '2', date: '2023-10-24', ref: 'PO-2023-002', location: 'Store 1', supplier: 'Fresh Produce Co', status: 'Pending', paymentStatus: 'Due', total: 750000, due: 750000, addedBy: 'Kevin Manager' },
  { id: '3', date: '2023-10-23', ref: 'PO-2023-003', location: 'Main Branch', supplier: 'Alpha Clothings', status: 'Ordered', paymentStatus: 'Partial', total: 3200000, due: 1200000, addedBy: 'Mr Demo Admin' },
  { id: '4', date: '2023-10-22', ref: 'PO-2023-004', location: 'Warehouse', supplier: 'Tech Solutions', status: 'Received', paymentStatus: 'Paid', total: 5500000, due: 0, addedBy: 'Sarah Staff' },
];

const MOCK_RETURNS = [
  { id: '1', date: '2023-10-28', ref: 'RET-2023-001', parentRef: 'PO-2023-001', location: 'Main Branch', supplier: 'Univer Suppliers', paymentStatus: 'Paid', total: 500000, due: 0 },
  { id: '2', date: '2023-10-29', ref: 'RET-2023-002', parentRef: 'PO-2023-004', location: 'Warehouse', supplier: 'Tech Solutions', paymentStatus: 'Due', total: 1200000, due: 1200000 },
];

const ListPurchasesView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    supplier: '',
    status: '',
    paymentStatus: '',
    location: '',
    dateRange: ''
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    action: true,
    date: true,
    ref: true,
    location: true,
    supplier: true,
    status: true,
    paymentStatus: true,
    total: true,
    due: true,
    addedBy: true
  });

  const filteredPurchases = MOCK_PURCHASES.filter(p => 
    (p.supplier.toLowerCase().includes(searchTerm.toLowerCase()) || 
     p.ref.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.supplier === '' || p.supplier === filters.supplier) &&
    (filters.status === '' || p.status === filters.status)
  );

  const totalPages = Math.ceil(filteredPurchases.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Received': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Ordered': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-700';
      case 'Due': return 'bg-red-100 text-red-700';
      case 'Partial': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">List Purchases</h2>
          <p className="text-sm text-gray-500 mt-1">Manage purchase orders and supplier transactions</p>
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
             <Plus size={18} /> Add
           </button>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Supplier</label>
              <select 
                className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                value={filters.supplier}
                onChange={e => setFilters({...filters, supplier: e.target.value})}
              >
                 <option value="">All Suppliers</option>
                 <option value="Univer Suppliers">Univer Suppliers</option>
                 <option value="Fresh Produce Co">Fresh Produce Co</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Purchase Status</label>
              <select 
                className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                value={filters.status}
                onChange={e => setFilters({...filters, status: e.target.value})}
              >
                 <option value="">All Status</option>
                 <option value="Received">Received</option>
                 <option value="Pending">Pending</option>
                 <option value="Ordered">Ordered</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Payment Status</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                 <option value="">All</option>
                 <option value="Paid">Paid</option>
                 <option value="Due">Due</option>
                 <option value="Partial">Partial</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Location</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                 <option value="">All Locations</option>
                 <option value="Main Branch">Main Branch</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date Range</label>
              <input type="date" className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500" />
           </div>
           <div className="col-span-full flex justify-end pt-2 border-t border-gray-100">
              <button 
                onClick={() => setFilters({ supplier: '', status: '', paymentStatus: '', location: '', dateRange: '' })}
                className="text-sm text-red-500 hover:underline"
              >
                Clear Filters
              </button>
           </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        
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
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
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
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
              <tr>
                {visibleColumns.action && <th className="p-4 border-b border-gray-200">Action</th>}
                {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                {visibleColumns.ref && <th className="p-4 border-b border-gray-200">Reference No</th>}
                {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                {visibleColumns.supplier && <th className="p-4 border-b border-gray-200">Supplier</th>}
                {visibleColumns.status && <th className="p-4 border-b border-gray-200">Purchase Status</th>}
                {visibleColumns.paymentStatus && <th className="p-4 border-b border-gray-200">Payment Status</th>}
                {visibleColumns.total && <th className="p-4 border-b border-gray-200 text-right">Grand Total</th>}
                {visibleColumns.due && <th className="p-4 border-b border-gray-200 text-right">Payment Due</th>}
                {visibleColumns.addedBy && <th className="p-4 border-b border-gray-200">Added By</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredPurchases.length > 0 ? (
                filteredPurchases.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/50 transition">
                    {visibleColumns.action && (
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition"><Eye size={14} /></button>
                          <button className="p-1.5 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded transition"><Edit size={14} /></button>
                          <button className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    )}
                    {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                    {visibleColumns.ref && <td className="p-4 font-medium text-blue-600">{item.ref}</td>}
                    {visibleColumns.location && <td className="p-4 text-gray-600">{item.location}</td>}
                    {visibleColumns.supplier && <td className="p-4 font-medium text-gray-800">{item.supplier}</td>}
                    {visibleColumns.status && (
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold border ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                    )}
                    {visibleColumns.paymentStatus && (
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getPaymentStatusColor(item.paymentStatus)}`}>
                          {item.paymentStatus}
                        </span>
                      </td>
                    )}
                    {visibleColumns.total && <td className="p-4 text-right font-bold text-gray-800">Rp {item.total.toLocaleString('id-ID')}</td>}
                    {visibleColumns.due && <td className="p-4 text-right text-red-600 font-medium">Rp {item.due.toLocaleString('id-ID')}</td>}
                    {visibleColumns.addedBy && <td className="p-4 text-gray-500 text-xs">{item.addedBy}</td>}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="p-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                       <Truck size={48} className="text-gray-200 mb-2" />
                       <p>No data available in table</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
            {/* Summary Footer */}
            <tfoot className="bg-gray-50 font-bold text-sm text-gray-800 border-t border-gray-200">
               <tr>
                  <td colSpan={Object.values(visibleColumns).filter((v, i) => v && i < 7).length} className="p-4 text-right">Total:</td>
                  {visibleColumns.total && <td className="p-4 text-right">Rp {filteredPurchases.reduce((sum, item) => sum + item.total, 0).toLocaleString('id-ID')}</td>}
                  {visibleColumns.due && <td className="p-4 text-right">Rp {filteredPurchases.reduce((sum, item) => sum + item.due, 0).toLocaleString('id-ID')}</td>}
                  {visibleColumns.addedBy && <td></td>}
               </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer Summary & Pagination */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex gap-6 text-sm">
              <div className="bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-lg border border-yellow-200 font-medium">
                 Purchase Due: <span className="font-bold">Rp 1,950,000</span>
              </div>
              <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg border border-green-200 font-medium">
                 Purchase Return: <span className="font-bold">Rp 0.00</span>
              </div>
           </div>

           <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 mr-2">Page {currentPage} of {totalPages || 1}</span>
              <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
              >
                 <ChevronLeft size={16} />
              </button>
              <button 
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
              >
                 <ChevronRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const ListPurchaseReturnView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    supplier: '',
    status: '',
    paymentStatus: '',
    location: '',
    dateRange: ''
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    date: true,
    ref: true,
    parent: true,
    location: true,
    supplier: true,
    paymentStatus: true,
    total: true,
    due: true,
    action: true
  });

  const filteredReturns = MOCK_RETURNS.filter(p => 
    (p.supplier.toLowerCase().includes(searchTerm.toLowerCase()) || 
     p.ref.toLowerCase().includes(searchTerm.toLowerCase()) ||
     p.parentRef.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.supplier === '' || p.supplier === filters.supplier) &&
    (filters.paymentStatus === '' || p.paymentStatus === filters.paymentStatus)
  );

  const totalPages = Math.ceil(filteredReturns.length / itemsPerPage);

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-700';
      case 'Due': return 'bg-red-100 text-red-700';
      case 'Partial': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Purchase Returns</h2>
          <p className="text-sm text-gray-500 mt-1">Manage returns to suppliers</p>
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
             <Plus size={18} /> Add
           </button>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Supplier</label>
              <select 
                className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                value={filters.supplier}
                onChange={e => setFilters({...filters, supplier: e.target.value})}
              >
                 <option value="">All Suppliers</option>
                 <option value="Univer Suppliers">Univer Suppliers</option>
                 <option value="Fresh Produce Co">Fresh Produce Co</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Location</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                 <option value="">All Locations</option>
                 <option value="Main Branch">Main Branch</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Payment Status</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                 <option value="">All</option>
                 <option value="Paid">Paid</option>
                 <option value="Due">Due</option>
                 <option value="Partial">Partial</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date Range</label>
              <input type="date" className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500" />
           </div>
           <div className="col-span-full flex justify-end pt-2 border-t border-gray-100">
              <button 
                onClick={() => setFilters({ supplier: '', status: '', paymentStatus: '', location: '', dateRange: '' })}
                className="text-sm text-red-500 hover:underline"
              >
                Clear Filters
              </button>
           </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        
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
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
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
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
              <tr>
                {visibleColumns.date && <th className="p-4 border-b border-gray-200">Date</th>}
                {visibleColumns.ref && <th className="p-4 border-b border-gray-200">Reference No</th>}
                {visibleColumns.parent && <th className="p-4 border-b border-gray-200">Parent Purchase</th>}
                {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                {visibleColumns.supplier && <th className="p-4 border-b border-gray-200">Supplier</th>}
                {visibleColumns.paymentStatus && <th className="p-4 border-b border-gray-200">Payment Status</th>}
                {visibleColumns.total && <th className="p-4 border-b border-gray-200 text-right">Grand Total</th>}
                {visibleColumns.due && <th className="p-4 border-b border-gray-200 text-right">Payment Due</th>}
                {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredReturns.length > 0 ? (
                filteredReturns.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/50 transition">
                    {visibleColumns.date && <td className="p-4 text-gray-600">{item.date}</td>}
                    {visibleColumns.ref && <td className="p-4 font-medium text-blue-600">{item.ref}</td>}
                    {visibleColumns.parent && <td className="p-4 font-medium text-gray-600">{item.parentRef}</td>}
                    {visibleColumns.location && <td className="p-4 text-gray-600">{item.location}</td>}
                    {visibleColumns.supplier && <td className="p-4 font-medium text-gray-800">{item.supplier}</td>}
                    {visibleColumns.paymentStatus && (
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getPaymentStatusColor(item.paymentStatus)}`}>
                          {item.paymentStatus}
                        </span>
                      </td>
                    )}
                    {visibleColumns.total && <td className="p-4 text-right font-bold text-gray-800">Rp {item.total.toLocaleString('id-ID')}</td>}
                    {visibleColumns.due && <td className="p-4 text-right text-red-600 font-medium">Rp {item.due.toLocaleString('id-ID')}</td>}
                    {visibleColumns.action && (
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition"><Eye size={14} /></button>
                          <button className="p-1.5 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded transition"><Edit size={14} /></button>
                          <button className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="p-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                       <RotateCcw size={48} className="text-gray-200 mb-2" />
                       <p>No data available in table</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
            {/* Summary Footer */}
            <tfoot className="bg-gray-50 font-bold text-sm text-gray-800 border-t border-gray-200">
               <tr>
                  <td colSpan={Object.values(visibleColumns).filter((v, i) => v && i < 6).length} className="p-4 text-right">Total:</td>
                  {visibleColumns.total && <td className="p-4 text-right">Rp {filteredReturns.reduce((sum, item) => sum + item.total, 0).toLocaleString('id-ID')}</td>}
                  {visibleColumns.due && <td className="p-4 text-right">Rp {filteredReturns.reduce((sum, item) => sum + item.due, 0).toLocaleString('id-ID')}</td>}
                  {visibleColumns.action && <td></td>}
               </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer Summary & Pagination */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex gap-6 text-sm">
              <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-200 font-medium">
                 Purchase Return: <span className="font-bold">Rp {filteredReturns.reduce((sum, item) => sum + item.total, 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="bg-red-50 text-red-700 px-3 py-1.5 rounded-lg border border-red-200 font-medium">
                 Payment Due: <span className="font-bold">Rp {filteredReturns.reduce((sum, item) => sum + item.due, 0).toLocaleString('id-ID')}</span>
              </div>
           </div>

           <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 mr-2">Page {currentPage} of {totalPages || 1}</span>
              <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
              >
                 <ChevronLeft size={16} />
              </button>
              <button 
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
              >
                 <ChevronRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const AddPurchaseView = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Coffee Beans', qty: 10, cost: 120000, discount: 0, tax: 0, margin: 25 },
  ]);

  const addProduct = () => {
    const newId = products.length + 1;
    setProducts([...products, { id: newId, name: '', qty: 1, cost: 0, discount: 0, tax: 0, margin: 0 }]);
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const calculateLineTotal = (item: any) => {
    const discountedCost = item.cost - (item.cost * (item.discount / 100));
    return discountedCost * item.qty;
  };

  const netTotal = products.reduce((sum, item) => sum + calculateLineTotal(item), 0);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Add Purchase</h2>
      </div>

      {/* 1. Information Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
            <Info size={18} className="text-blue-600" /> General Information
         </h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Supplier <span className="text-red-500">*</span></label>
               <div className="flex gap-2">
                  <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                     <option value="">Select Supplier</option>
                     <option value="1">Univer Suppliers</option>
                     <option value="2">Fresh Produce Co</option>
                  </select>
                  <button className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"><Plus size={18}/></button>
               </div>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Reference No</label>
               <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Keep blank to auto-generate" />
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Purchase Date <span className="text-red-500">*</span></label>
               <div className="relative">
                  <input type="datetime-local" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" />
                  <Calendar className="absolute right-3 top-2.5 text-gray-400" size={18} />
               </div>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Purchase Status <span className="text-red-500">*</span></label>
               <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                  <option value="received">Received</option>
                  <option value="pending">Pending</option>
                  <option value="ordered">Ordered</option>
               </select>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
               <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Supplier Address" />
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Business Location <span className="text-red-500">*</span></label>
               <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                  <option value="1">Main Branch</option>
                  <option value="2">Store 1</option>
               </select>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Pay Term</label>
               <div className="flex gap-2">
                  <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="e.g. 30" />
                  <select className="border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                     <option>Days</option>
                     <option>Months</option>
                  </select>
               </div>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Attach Document</label>
               <div className="flex items-center gap-2">
                  <label className="flex-1 cursor-pointer bg-gray-50 border border-gray-300 text-gray-500 rounded-lg p-2.5 hover:bg-gray-100 transition flex items-center gap-2">
                     <UploadCloud size={18} /> <span className="text-sm truncate">Choose file...</span>
                     <input type="file" className="hidden" />
                  </label>
               </div>
               <p className="text-[10px] text-gray-400 mt-1">Max: 5MB. Allowed: pdf, csv, zip, doc, jpg, png.</p>
            </div>
         </div>
      </div>

      {/* 2. Product Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
               <Truck size={18} className="text-orange-600" /> Purchase Items
            </h3>
            <div className="relative w-full sm:w-96">
               <Search className="absolute left-3 top-3 text-gray-400" size={18} />
               <input 
                 type="text" 
                 className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                 placeholder="Enter Product name / SKU / Scan bar code"
               />
            </div>
         </div>

         <div className="overflow-x-auto border border-gray-200 rounded-lg mb-4">
            <table className="w-full text-left border-collapse min-w-[1000px]">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     <th className="p-3 border-r border-gray-200 w-10">#</th>
                     <th className="p-3 border-r border-gray-200 w-64">Product Name</th>
                     <th className="p-3 border-r border-gray-200 w-32">Purchase Qty</th>
                     <th className="p-3 border-r border-gray-200 w-32">Unit Cost <br/><span className="text-[10px] normal-case">(Before Discount)</span></th>
                     <th className="p-3 border-r border-gray-200 w-24">Discount %</th>
                     <th className="p-3 border-r border-gray-200 w-32">Unit Cost <br/><span className="text-[10px] normal-case">(Before Tax)</span></th>
                     <th className="p-3 border-r border-gray-200 w-32">Line Total</th>
                     <th className="p-3 border-r border-gray-200 w-24">Profit Margin %</th>
                     <th className="p-3 border-r border-gray-200 w-32">Unit Selling Price</th>
                     <th className="p-3 text-center w-10"><Trash2 size={14}/></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {products.map((item, idx) => (
                     <tr key={item.id} className="hover:bg-gray-50">
                        <td className="p-3 border-r border-gray-200 text-center">{idx + 1}</td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="text" className="w-full bg-transparent border-none focus:ring-0 p-0 font-medium text-gray-800" value={item.name || "Premium Coffee Beans"} readOnly />
                           <span className="text-xs text-gray-500">Current Stock: 45 Pc(s)</span>
                        </td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="number" className="w-full border border-gray-300 rounded p-1.5 text-center focus:ring-blue-500 focus:border-blue-500" defaultValue={item.qty} />
                           <select className="mt-1 w-full border-none bg-transparent text-xs p-0 text-gray-500 text-center">
                              <option>Pc(s)</option>
                              <option>Kg</option>
                           </select>
                        </td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="number" className="w-full border border-gray-300 rounded p-1.5 text-right focus:ring-blue-500 focus:border-blue-500" defaultValue={item.cost} />
                        </td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="number" className="w-full border border-gray-300 rounded p-1.5 text-center focus:ring-blue-500 focus:border-blue-500" defaultValue={item.discount} />
                        </td>
                        <td className="p-3 border-r border-gray-200 text-right font-medium text-gray-700">
                           {(item.cost * (1 - item.discount/100)).toLocaleString()}
                        </td>
                        <td className="p-3 border-r border-gray-200 text-right font-bold text-gray-800">
                           {calculateLineTotal(item).toLocaleString()}
                        </td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="number" className="w-full border border-gray-300 rounded p-1.5 text-center focus:ring-blue-500 focus:border-blue-500" defaultValue={item.margin} />
                        </td>
                        <td className="p-3 border-r border-gray-200">
                           <input type="number" className="w-full border border-gray-300 rounded p-1.5 text-right focus:ring-blue-500 focus:border-blue-500" 
                              defaultValue={item.cost * (1 + item.margin/100)} 
                           />
                        </td>
                        <td className="p-3 text-center">
                           <button onClick={() => removeProduct(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded transition"><X size={14}/></button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
         
         <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            <button onClick={addProduct} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
               <Plus size={16} /> Add new product row
            </button>
            <div className="text-right">
               <p className="text-sm text-gray-500">Total Items: <span className="font-bold text-gray-800">{products.length}</span></p>
               <p className="text-lg font-bold text-gray-800">Net Total Amount: Rp {netTotal.toLocaleString('id-ID')}</p>
            </div>
         </div>
      </div>

      {/* 3. Discount & Tax */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Discount Type</label>
               <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                  <option value="none">None</option>
                  <option value="fixed">Fixed</option>
                  <option value="percentage">Percentage</option>
               </select>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Discount Amount</label>
               <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="0" />
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Purchase Tax</label>
               <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                  <option value="none">None</option>
                  <option value="vat">VAT (10%)</option>
                  <option value="gst">GST (5%)</option>
               </select>
            </div>
            <div className="col-span-full">
               <label className="block text-sm font-semibold text-gray-700 mb-1">Additional Notes</label>
               <textarea rows={3} className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Any comments..."></textarea>
            </div>
         </div>
      </div>

      {/* 4. Shipping & Additional Expenses */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
            <Truck size={18} className="text-purple-600" /> Shipping & Expenses
         </h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Shipping Details</label>
               <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Carrier, Tracking No..." />
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Additional Shipping Charges</label>
               <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="0.00" />
            </div>
            <div className="col-span-full">
                <button type="button" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"><Plus size={14} /> Add additional expenses</button>
            </div>
         </div>
         <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
             <div className="bg-gray-50 p-4 rounded-lg w-full md:w-1/3">
                <div className="flex justify-between mb-2 text-sm">
                   <span className="text-gray-600">Net Total:</span>
                   <span className="font-medium">Rp {netTotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between mb-2 text-sm">
                   <span className="text-gray-600">Discount:</span>
                   <span className="font-medium text-red-500">(-) Rp 0.00</span>
                </div>
                <div className="flex justify-between mb-2 text-sm">
                   <span className="text-gray-600">Tax:</span>
                   <span className="font-medium text-green-600">(+) Rp 0.00</span>
                </div>
                <div className="flex justify-between mb-2 text-sm">
                   <span className="text-gray-600">Shipping:</span>
                   <span className="font-medium text-green-600">(+) Rp 0.00</span>
                </div>
                <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-lg text-gray-900">
                   <span>Purchase Total:</span>
                   <span>Rp {netTotal.toLocaleString('id-ID')}</span>
                </div>
             </div>
         </div>
      </div>

      {/* 5. Add Payment */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
            <CreditCard size={18} className="text-green-600" /> Add Payment
         </h3>
         
         <div className="bg-yellow-50 text-yellow-800 p-3 rounded-lg text-sm mb-6 border border-yellow-100 flex items-center gap-2">
            <Info size={16} /> Advance Balance: <span className="font-bold">Rp 0.00</span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Amount <span className="text-red-500">*</span></label>
               <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="0.00" />
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Paid on <span className="text-red-500">*</span></label>
               <div className="relative">
                  <input type="datetime-local" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" />
                  <Calendar className="absolute right-3 top-2.5 text-gray-400" size={18} />
               </div>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Payment Method <span className="text-red-500">*</span></label>
               <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                  <option value="cash">Cash</option>
                  <option value="bank">Bank Transfer</option>
                  <option value="card">Card</option>
                  <option value="cheque">Cheque</option>
                  <option value="deposit">Deposit</option>
               </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Payment Account</label>
                <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                    <option value="">None</option>
                    <option value="cash_account">Cash Account</option>
                    <option value="bank_account">Bank Account</option>
                </select>
            </div>
            <div className="col-span-2">
               <label className="block text-sm font-semibold text-gray-700 mb-1">Payment Note</label>
               <textarea rows={1} className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Cheque no, transaction ID..."></textarea>
            </div>
         </div>
         
         <div className="mt-4 flex justify-end">
             <div className="text-right">
                <span className="text-sm text-gray-500 block">Payment Due</span>
                <span className="text-xl font-bold text-red-600">Rp {netTotal.toLocaleString('id-ID')}</span>
             </div>
         </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 md:left-20 lg:left-64 p-4 bg-white/95 backdrop-blur-sm border-t border-gray-200 z-10 flex justify-end gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
         <button className="px-6 py-2.5 bg-blue-700 text-white rounded-lg font-bold hover:bg-blue-800 transition shadow-md flex items-center justify-center gap-2">
            <Save size={18} /> Save Purchase
         </button>
      </div>
    </div>
  );
};

const Purchases: React.FC<PurchasesProps> = ({ view = 'list' }) => {
  if (view === 'add') {
    return <AddPurchaseView />;
  }

  if (view === 'return') {
    return <ListPurchaseReturnView />;
  }

  // Default List View
  return <ListPurchasesView />;
};

export default Purchases;
