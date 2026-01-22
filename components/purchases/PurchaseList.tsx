
import React, { useState } from 'react';
import { 
  Truck, Plus, Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Eye, Edit, Trash2, RotateCcw
} from 'lucide-react';

const MOCK_PURCHASES = [
  { id: '1', date: '2023-10-25', ref: 'PO-2023-001', location: 'Main Branch', supplier: 'Univer Suppliers', status: 'Received', paymentStatus: 'Paid', total: 1500000, due: 0, addedBy: 'Mr Demo Admin' },
  { id: '2', date: '2023-10-24', ref: 'PO-2023-002', location: 'Store 1', supplier: 'Fresh Produce Co', status: 'Pending', paymentStatus: 'Due', total: 750000, due: 750000, addedBy: 'Kevin Manager' },
  { id: '3', date: '2023-10-23', ref: 'PO-2023-003', location: 'Main Branch', supplier: 'Alpha Clothings', status: 'Ordered', paymentStatus: 'Partial', total: 3200000, due: 1200000, addedBy: 'Mr Demo Admin' },
  { id: '4', date: '2023-10-22', ref: 'PO-2023-004', location: 'Warehouse', supplier: 'Tech Solutions', status: 'Received', paymentStatus: 'Paid', total: 5500000, due: 0, addedBy: 'Sarah Staff' },
];

export const PurchaseList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [filters, setFilters] = useState({
    supplier: '',
    status: '',
    paymentStatus: '',
    location: '',
    dateRange: ''
  });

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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">List Purchases</h2>
          <p className="text-sm text-gray-500 mt-1">Manage purchase orders and supplier transactions</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setShowFilters(!showFilters)} className={`px-4 py-2 border rounded-lg text-sm font-medium flex items-center gap-2 transition ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
             <Filter size={16} /> Filters
           </button>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
             <Plus size={18} /> Add
           </button>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-down">
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Supplier</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500" value={filters.supplier} onChange={e => setFilters({...filters, supplier: e.target.value})}>
                 <option value="">All Suppliers</option>
                 <option value="Univer Suppliers">Univer Suppliers</option>
                 <option value="Fresh Produce Co">Fresh Produce Co</option>
              </select>
           </div>
           <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Purchase Status</label>
              <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500" value={filters.status} onChange={e => setFilters({...filters, status: e.target.value})}>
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
              <button onClick={() => setFilters({ supplier: '', status: '', paymentStatus: '', location: '', dateRange: '' })} className="text-sm text-red-500 hover:underline">Clear Filters</button>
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
                <button onClick={() => setShowColMenu(!showColMenu)} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                  <Columns size={16} /> <span>Column visibility</span>
                </button>
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                    {Object.keys(visibleColumns).map(col => (
                      <label key={col} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                        <input type="checkbox" checked={visibleColumns[col as keyof typeof visibleColumns]} onChange={() => toggleColumn(col as keyof typeof visibleColumns)} className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2" />
                        <span className="text-sm text-gray-700 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
           </div>

           <div className="w-full lg:w-64 relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
           </div>
        </div>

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
                      <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold border ${getStatusColor(item.status)}`}>{item.status}</span></td>
                    )}
                    {visibleColumns.paymentStatus && (
                      <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold ${getPaymentStatusColor(item.paymentStatus)}`}>{item.paymentStatus}</span></td>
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

        <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex gap-6 text-sm">
              <div className="bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-lg border border-yellow-200 font-medium">Purchase Due: <span className="font-bold">Rp 1,950,000</span></div>
              <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg border border-green-200 font-medium">Purchase Return: <span className="font-bold">Rp 0.00</span></div>
           </div>
           <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 mr-2">Page {currentPage} of {totalPages || 1}</span>
              <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"><ChevronLeft size={16} /></button>
              <button onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages || totalPages === 0} className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"><ChevronRight size={16} /></button>
           </div>
        </div>
      </div>
    </div>
  );
};
