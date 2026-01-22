
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, Tag, Layers, X, Calendar, Save,
  FileText, FileSpreadsheet, Download, Printer, Columns, Power, ChevronLeft, ChevronRight
} from 'lucide-react';
import { MOCK_DISCOUNTS } from '../../constants';

export const Discounts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showColMenu, setShowColMenu] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [discounts, setDiscounts] = useState(MOCK_DISCOUNTS);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [visibleColumns, setVisibleColumns] = useState({
    checkbox: true,
    action: true,
    name: true,
    startsAt: true,
    endsAt: true,
    amount: true,
    priority: true,
    brand: true,
    category: true,
    products: true,
    location: true,
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(discounts.map(d => d.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleDeactivateSelected = () => {
    if (confirm('Are you sure you want to deactivate selected discounts?')) {
      setDiscounts(prev => prev.map(d => selectedIds.includes(d.id) ? { ...d, isActive: false } : d));
      setSelectedIds([]);
    }
  };

  // Filter Logic
  const filteredData = discounts.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.amount.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6 animate-fade-in relative">
       {/* Header */}
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Discounts</h2>
          <p className="text-sm text-gray-500 mt-1">Manage promotional discounts and offers</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} /> Add
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
         <div className="p-4 border-b border-gray-100 flex flex-col xl:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
           <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
              {/* Export Buttons */}
              <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                 <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV"><FileText size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF"><Download size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print"><Printer size={18} /></button>
              </div>

              {/* Column Visibility */}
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

              {/* Deactivate Button */}
              {selectedIds.length > 0 && (
                <button 
                  onClick={handleDeactivateSelected}
                  className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-100 shadow-sm transition"
                >
                  <Power size={16} />
                  Deactivate Selected ({selectedIds.length})
                </button>
              )}
           </div>

           <div className="w-full xl:w-64 relative">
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
         
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     {visibleColumns.checkbox && (
                       <th className="p-4 border-b border-gray-200 w-10 text-center">
                         <input type="checkbox" onChange={handleSelectAll} checked={selectedIds.length === discounts.length && discounts.length > 0} className="rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                       </th>
                     )}
                     {visibleColumns.name && <th className="p-4 border-b border-gray-200">Name</th>}
                     {visibleColumns.startsAt && <th className="p-4 border-b border-gray-200">Starts At</th>}
                     {visibleColumns.endsAt && <th className="p-4 border-b border-gray-200">Ends At</th>}
                     {visibleColumns.amount && <th className="p-4 border-b border-gray-200">Discount Amount</th>}
                     {visibleColumns.priority && <th className="p-4 border-b border-gray-200">Priority</th>}
                     {visibleColumns.brand && <th className="p-4 border-b border-gray-200">Brand</th>}
                     {visibleColumns.category && <th className="p-4 border-b border-gray-200">Category</th>}
                     {visibleColumns.products && <th className="p-4 border-b border-gray-200">Products</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-gray-200">Location</th>}
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map((item) => (
                        <tr key={item.id} className={`hover:bg-blue-50/50 transition ${!item.isActive ? 'opacity-60 bg-gray-50' : ''}`}>
                           {visibleColumns.checkbox && (
                             <td className="p-4 text-center">
                               <input 
                                type="checkbox" 
                                checked={selectedIds.includes(item.id)} 
                                onChange={() => handleSelectRow(item.id)}
                                className="rounded text-blue-600 focus:ring-blue-500 border-gray-300" 
                               />
                             </td>
                           )}
                           {visibleColumns.name && (
                             <td className="p-4 font-medium text-gray-800">
                               {item.name}
                               {!item.isActive && <span className="ml-2 px-1.5 py-0.5 bg-gray-200 text-gray-600 rounded text-[10px] uppercase">Inactive</span>}
                             </td>
                           )}
                           {visibleColumns.startsAt && <td className="p-4 text-gray-600">{item.startsAt}</td>}
                           {visibleColumns.endsAt && <td className="p-4 text-gray-600">{item.endsAt}</td>}
                           {visibleColumns.amount && (
                              <td className="p-4 font-bold text-green-600">
                                 {item.amount}
                              </td>
                           )}
                           {visibleColumns.priority && <td className="p-4 text-gray-600">{item.priority}</td>}
                           {visibleColumns.brand && <td className="p-4 text-gray-600">{item.brand}</td>}
                           {visibleColumns.category && <td className="p-4 text-gray-600">{item.category}</td>}
                           {visibleColumns.products && <td className="p-4 text-gray-600 max-w-xs truncate" title={item.products}>{item.products}</td>}
                           {visibleColumns.location && <td className="p-4 text-gray-600">{item.location}</td>}
                           {visibleColumns.action && (
                              <td className="p-4 text-center">
                                 <div className="flex items-center justify-center gap-2">
                                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Edit"><Edit size={16} /></button>
                                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 size={16} /></button>
                                 </div>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={11} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Tag size={48} className="text-gray-200 mb-2" />
                              <p>No discounts found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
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

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-scale-up">
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                 <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Tag size={20} className="text-blue-600" /> Add New Discount
                 </h3>
                 <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"><X size={24} /></button>
              </div>
              
              <div className="p-6 space-y-6">
                 {/* Basic Info */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Name <span className="text-red-500">*</span></label>
                       <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="e.g. End of Year Sale" />
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Priority</label>
                       <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Higher value = Higher priority" />
                    </div>
                 </div>

                 {/* Discount Amount & Type */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="md:col-span-1">
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Discount Type <span className="text-red-500">*</span></label>
                       <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                          <option value="fixed">Fixed Amount</option>
                          <option value="percentage">Percentage (%)</option>
                       </select>
                    </div>
                    <div className="md:col-span-2">
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Discount Amount <span className="text-red-500">*</span></label>
                       <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="0" />
                    </div>
                 </div>

                 {/* Dates */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Starts At <span className="text-red-500">*</span></label>
                       <div className="relative">
                          <input type="datetime-local" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" />
                          <Calendar className="absolute right-3 top-2.5 text-gray-400" size={18} />
                       </div>
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Ends At <span className="text-red-500">*</span></label>
                       <div className="relative">
                          <input type="datetime-local" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" />
                          <Calendar className="absolute right-3 top-2.5 text-gray-400" size={18} />
                       </div>
                    </div>
                 </div>

                 {/* Applicability */}
                 <div className="space-y-4 border-t border-gray-100 pt-4">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2"><Layers size={18} className="text-purple-600"/> Applies To</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                          <label className="block text-sm font-medium text-gray-600 mb-1">Brand</label>
                          <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                             <option value="">All Brands</option>
                             <option value="nescafe">Nescafe</option>
                             <option value="indomilk">Indomilk</option>
                          </select>
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                          <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                             <option value="">All Categories</option>
                             <option value="beverage">Beverage</option>
                             <option value="food">Food</option>
                          </select>
                       </div>
                       <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-600 mb-1">Specific Products</label>
                          <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Search and select products..." />
                          <p className="text-xs text-gray-500 mt-1">Leave blank to apply to all products matching brand/category criteria.</p>
                       </div>
                       <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-600 mb-1">Business Location</label>
                          <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                             <option value="">All Locations</option>
                             <option value="main">Main Branch</option>
                             <option value="store1">Store 1</option>
                          </select>
                       </div>
                    </div>
                 </div>

                 {/* Active Checkbox */}
                 <div className="flex items-center">
                    <input id="is_active" type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" defaultChecked />
                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900 font-medium">Is Active</label>
                 </div>

              </div>
              
              <div className="p-5 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-xl">
                 <button onClick={() => setIsAddModalOpen(false)} className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">Cancel</button>
                 <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-sm flex items-center gap-2">
                    <Save size={18} /> Save Discount
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
