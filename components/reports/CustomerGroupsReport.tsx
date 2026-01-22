
import React, { useState } from 'react';
import { 
  FileText, FileSpreadsheet, Download, Printer, Filter, 
  Calendar, MapPin, Search, Columns, ChevronLeft, ChevronRight,
  Users, Info, TrendingUp, PieChart
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

const MOCK_DATA = [
  { id: '1', group: 'Walk-In Customer', totalSale: 15450000, transactionCount: 124 },
  { id: '2', group: 'VIP', totalSale: 8750000, transactionCount: 15 },
  { id: '3', group: 'Member', totalSale: 12300000, transactionCount: 45 },
  { id: '4', group: 'Corporate', totalSale: 25000000, transactionCount: 5 },
  { id: '5', group: 'Staff', totalSale: 1200000, transactionCount: 30 },
];

export const CustomerGroupsReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('This Month');
  const [location, setLocation] = useState('All Locations');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showColMenu, setShowColMenu] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    group: true,
    count: true,
    totalSale: true,
    percent: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  // Filter Logic
  const filteredData = MOCK_DATA.filter(item => 
    item.group.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Totals
  const totalSalesAllGroups = filteredData.reduce((acc, curr) => acc + curr.totalSale, 0);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const COLORS = ['#2463eb', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Customer Groups Report</h2>
          <p className="text-sm text-gray-500">Sales breakdown by customer segmentation</p>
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

      {/* Charts & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Top Performer Card */}
         <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg shadow-blue-200">
            <div className="flex items-start justify-between mb-4">
               <div>
                  <p className="text-blue-100 text-sm font-medium mb-1">Top Performing Group</p>
                  <h3 className="text-2xl font-bold">Corporate</h3>
               </div>
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <TrendingUp size={24} className="text-white" />
               </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
               <p className="text-3xl font-extrabold">{formatCurrency(25000000)}</p>
               <p className="text-xs text-blue-100 mt-1">Contributes 40% of total sales</p>
            </div>
         </div>

         {/* Chart */}
         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Sales Distribution</h3>
            <div className="h-48 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_DATA} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                     <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                     <XAxis type="number" hide />
                     <YAxis dataKey="group" type="category" width={100} tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                     <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(value: number) => formatCurrency(value)}
                     />
                     <Bar dataKey="totalSale" radius={[0, 4, 4, 0]} barSize={20}>
                        {MOCK_DATA.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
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
                 placeholder="Search group..." 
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
                     {visibleColumns.group && <th className="p-4 border-b border-gray-200">Customer Group</th>}
                     {visibleColumns.count && <th className="p-4 border-b border-gray-200 text-center">Transactions</th>}
                     {visibleColumns.totalSale && <th className="p-4 border-b border-gray-200 text-right">Total Sale</th>}
                     {visibleColumns.percent && <th className="p-4 border-b border-gray-200 text-right">% Contribution</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item, index) => {
                        const percent = ((item.totalSale / totalSalesAllGroups) * 100).toFixed(1);
                        return (
                           <tr key={item.id} className="hover:bg-blue-50/30 transition">
                              {visibleColumns.group && (
                                 <td className="p-4">
                                    <div className="flex items-center gap-3">
                                       <div className="w-2 h-8 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                                       <span className="font-bold text-gray-800">{item.group}</span>
                                    </div>
                                 </td>
                              )}
                              {visibleColumns.count && <td className="p-4 text-center text-gray-600">{item.transactionCount}</td>}
                              {visibleColumns.totalSale && <td className="p-4 text-right font-bold text-gray-900">{formatCurrency(item.totalSale)}</td>}
                              {visibleColumns.percent && (
                                 <td className="p-4 text-right">
                                    <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">
                                       {percent}%
                                    </span>
                                 </td>
                              )}
                           </tr>
                        );
                     })
                  ) : (
                     <tr>
                        <td colSpan={4} className="p-12 text-center text-gray-500">
                           No data found matching your search.
                        </td>
                     </tr>
                  )}
               </tbody>
               {/* Footer Row */}
               <tfoot className="bg-gray-50 font-bold text-sm text-gray-800 border-t border-gray-200">
                  <tr>
                     {visibleColumns.group && <td className="p-4 text-right">Total:</td>}
                     {visibleColumns.count && <td className="p-4 text-center">{filteredData.reduce((acc, curr) => acc + curr.transactionCount, 0)}</td>}
                     {visibleColumns.totalSale && <td className="p-4 text-right">{formatCurrency(totalSalesAllGroups)}</td>}
                     {visibleColumns.percent && <td className="p-4 text-right">100.0%</td>}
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
