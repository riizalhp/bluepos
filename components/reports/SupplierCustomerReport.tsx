
import React, { useState } from 'react';
import { 
  FileText, FileSpreadsheet, Download, Printer, Filter, 
  Search, Columns, ChevronLeft, ChevronRight, ArrowDown, ArrowUp,
  AlertCircle, HelpCircle, Calendar, MapPin
} from 'lucide-react';

const MOCK_REPORT_DATA = [
  { 
    id: '1', 
    contact: 'Perfect Bakers', 
    type: 'Supplier',
    totalPurchase: 2700.00, 
    totalPurchaseReturn: 0.00, 
    totalSale: 0.00, 
    totalSellReturn: 0.00, 
    openingBalance: 0.00, 
    due: -2700.00 
  },
  { 
    id: '2', 
    contact: 'Walk-In Customer', 
    type: 'Customer',
    totalPurchase: 0.00, 
    totalPurchaseReturn: 0.00, 
    totalSale: 237.50, 
    totalSellReturn: 0.00, 
    openingBalance: 0.00, 
    due: 225.00 
  },
  { 
    id: '3', 
    contact: 'Fresh Produce Co', 
    type: 'Supplier',
    totalPurchase: 1500.00, 
    totalPurchaseReturn: 200.00, 
    totalSale: 0.00, 
    totalSellReturn: 0.00, 
    openingBalance: -500.00, 
    due: -1800.00 
  },
  { 
    id: '4', 
    contact: 'John Doe', 
    type: 'Customer',
    totalPurchase: 0.00, 
    totalPurchaseReturn: 0.00, 
    totalSale: 1250.00, 
    totalSellReturn: 50.00, 
    openingBalance: 100.00, 
    due: 1300.00 
  },
];

export const SupplierCustomerReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('This Month');
  const [location, setLocation] = useState('All Locations');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    contact: true,
    totalPurchase: true,
    totalPurchaseReturn: true,
    totalSale: true,
    totalSellReturn: true,
    openingBalance: true,
    due: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  // Filter Logic
  const filteredData = MOCK_REPORT_DATA.filter(item => 
    item.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Summary Calculations
  const totalPurchase = filteredData.reduce((sum, item) => sum + item.totalPurchase, 0);
  const totalPurchaseReturn = filteredData.reduce((sum, item) => sum + item.totalPurchaseReturn, 0);
  const totalSale = filteredData.reduce((sum, item) => sum + item.totalSale, 0);
  const totalSellReturn = filteredData.reduce((sum, item) => sum + item.totalSellReturn, 0);
  const totalDue = filteredData.reduce((sum, item) => sum + item.due, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Supplier & Customer Report</h2>
          <p className="text-sm text-gray-500">Overview of transactions and outstanding balances (Due)</p>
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
                 <option>This Financial Year</option>
              </select>
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
         <HelpCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
         <div className="text-sm text-blue-800">
            <p className="font-bold mb-1">Understanding 'Due' Amount:</p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-1">
               <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> <strong>Positive (+):</strong> Customer owes you money (Receivable).</li>
               <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> <strong>Negative (-):</strong> You owe Supplier money (Payable).</li>
               <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gray-400"></span> <strong>Zero (0):</strong> Fully paid / Settled.</li>
            </ul>
         </div>
      </div>

      {/* Main Content */}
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
                 placeholder="Search contact..." 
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
                     {visibleColumns.contact && <th className="p-4 border-b border-gray-200">Contact</th>}
                     {visibleColumns.totalPurchase && <th className="p-4 border-b border-gray-200 text-right">Total Purchase</th>}
                     {visibleColumns.totalPurchaseReturn && <th className="p-4 border-b border-gray-200 text-right">Total Purchase Return</th>}
                     {visibleColumns.totalSale && <th className="p-4 border-b border-gray-200 text-right">Total Sale</th>}
                     {visibleColumns.totalSellReturn && <th className="p-4 border-b border-gray-200 text-right">Total Sell Return</th>}
                     {visibleColumns.openingBalance && <th className="p-4 border-b border-gray-200 text-right">Opening Balance Due</th>}
                     {visibleColumns.due && <th className="p-4 border-b border-gray-200 text-right bg-gray-50">Due</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/30 transition">
                           {visibleColumns.contact && (
                              <td className="p-4">
                                 <p className="font-bold text-gray-800">{item.contact}</p>
                                 <p className="text-xs text-gray-500">{item.type}</p>
                              </td>
                           )}
                           {visibleColumns.totalPurchase && <td className="p-4 text-right text-gray-600">{formatCurrency(item.totalPurchase)}</td>}
                           {visibleColumns.totalPurchaseReturn && <td className="p-4 text-right text-gray-600">{formatCurrency(item.totalPurchaseReturn)}</td>}
                           {visibleColumns.totalSale && <td className="p-4 text-right text-gray-600">{formatCurrency(item.totalSale)}</td>}
                           {visibleColumns.totalSellReturn && <td className="p-4 text-right text-gray-600">{formatCurrency(item.totalSellReturn)}</td>}
                           {visibleColumns.openingBalance && <td className="p-4 text-right text-gray-600">{formatCurrency(item.openingBalance)}</td>}
                           {visibleColumns.due && (
                              <td className={`p-4 text-right font-bold text-base bg-gray-50/50 ${item.due < 0 ? 'text-red-600' : item.due > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                                 {formatCurrency(item.due)}
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={7} className="p-12 text-center text-gray-500">
                           No data found matching your search.
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer Row */}
               <tfoot className="bg-gray-100 font-bold text-sm text-gray-800 border-t-2 border-gray-200">
                  <tr>
                     {visibleColumns.contact && <td className="p-4 text-right">Total:</td>}
                     {visibleColumns.totalPurchase && <td className="p-4 text-right">{formatCurrency(totalPurchase)}</td>}
                     {visibleColumns.totalPurchaseReturn && <td className="p-4 text-right">{formatCurrency(totalPurchaseReturn)}</td>}
                     {visibleColumns.totalSale && <td className="p-4 text-right">{formatCurrency(totalSale)}</td>}
                     {visibleColumns.totalSellReturn && <td className="p-4 text-right">{formatCurrency(totalSellReturn)}</td>}
                     {visibleColumns.openingBalance && <td className="p-4 text-right">-</td>}
                     {visibleColumns.due && (
                        <td className={`p-4 text-right text-lg ${totalDue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                           {formatCurrency(totalDue)}
                        </td>
                     )}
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
