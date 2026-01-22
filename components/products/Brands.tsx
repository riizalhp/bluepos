
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  X, Save, Tag, Info, AlertCircle 
} from 'lucide-react';

interface Brand {
  id: string;
  name: string;
  note: string;
}

const INITIAL_BRANDS: Brand[] = [
  { id: '1', name: 'Coca-Cola', note: 'Soft drinks & beverages' },
  { id: '2', name: 'Nestlé', note: 'Dairy, coffee, and creamer products' },
  { id: '3', name: 'Indofood', note: 'Instant noodles, flour, and seasonings' },
  { id: '4', name: 'Aqua', note: 'Bottled mineral water' },
  { id: '5', name: 'Heinz', note: 'Sauces, ketchup, and condiments' },
  { id: '6', name: 'Unilever', note: 'Ice cream (Walls) and seasonings (Royco)' },
  { id: '7', name: 'Diamond', note: 'Fresh milk and refrigeration items' },
  { id: '8', name: 'ABC', note: 'Traditional sauces and syrups' },
];

export const Brands: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>(INITIAL_BRANDS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Brand>({ id: '', name: '', note: '' });

  // Pagination & Display
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [showColMenu, setShowColMenu] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({ 
    name: true, 
    note: true, 
    action: true 
  });

  // Filtering
  const filteredBrands = brands.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.note.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredBrands.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentItems = filteredBrands.slice(startIndex, startIndex + entriesPerPage);

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const openModal = (brand?: Brand) => {
    if (brand) {
      setEditingId(brand.id);
      setFormData(brand);
    } else {
      setEditingId(null);
      setFormData({ id: '', name: '', note: '' });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this brand?')) {
      setBrands(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingId) {
      setBrands(prev => prev.map(b => b.id === editingId ? { ...formData, id: editingId } : b));
    } else {
      const newBrand = { 
        ...formData, 
        id: Math.random().toString(36).substr(2, 9) 
      };
      setBrands(prev => [...prev, newBrand]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in relative pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Brands</h2>
          <p className="text-sm text-gray-500 mt-1">Manage product brands and manufacturers</p>
        </div>
        <button 
          onClick={() => openModal()} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} /> Add Brand
        </button>
      </div>

      {/* Best Practice Banner */}
      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3">
        <Info className="text-orange-600 shrink-0 mt-0.5" size={20} />
        <div className="text-sm text-orange-800">
          <p className="font-bold mb-1">Restaurant Menu Tips:</p>
          <ul className="list-disc pl-4 space-y-1 text-orange-700">
            <li><strong>When to use Brands:</strong> Selling retail items (e.g., bottled water, chips), ingredients tracking, or specific vendor products (e.g., Heinz Ketchup).</li>
            <li><strong>When to skip:</strong> Internal menu items made in-house (e.g., Nasi Goreng, House Blend Coffee) typically do not need a Brand.</li>
          </ul>
        </div>
      </div>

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
                  <Columns size={16} /> <span>Column Visibility</span>
                </button>
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2 animate-in fade-in zoom-in-95 duration-100">
                    {Object.keys(visibleColumns).map((key) => (
                      <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={visibleColumns[key as keyof typeof visibleColumns]} 
                          onChange={() => toggleColumn(key as keyof typeof visibleColumns)} 
                          className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2" 
                        />
                        <span className="text-sm capitalize text-gray-700">{key}</span>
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
                placeholder="Search brand..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" 
                value={searchTerm} 
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} 
              />
           </div>
        </div>

        {/* Entries */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
           <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Show</span>
              <select 
                className="border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500" 
                value={entriesPerPage} 
                onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              >
                 <option value={10}>10</option>
                 <option value={25}>25</option>
                 <option value={50}>50</option>
                 <option value={100}>100</option>
              </select>
              <span>entries</span>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
             <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                <tr>
                   {visibleColumns.name && <th className="p-4 border-b border-gray-200">Brand Name</th>}
                   {visibleColumns.note && <th className="p-4 border-b border-gray-200">Note</th>}
                   {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
                {currentItems.length > 0 ? (
                   currentItems.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/50 transition group">
                         {visibleColumns.name && <td className="p-4 font-bold text-gray-800">{item.name}</td>}
                         {visibleColumns.note && <td className="p-4 text-gray-600">{item.note}</td>}
                         {visibleColumns.action && (
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button 
                                  onClick={() => openModal(item)} 
                                  className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition font-medium text-xs"
                                >
                                  <Edit size={14} /> Edit
                                </button>
                                <button 
                                  onClick={() => handleDelete(item.id)} 
                                  className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition font-medium text-xs"
                                >
                                  <Trash2 size={14} /> Delete
                                </button>
                              </div>
                            </td>
                         )}
                      </tr>
                   ))
                ) : (
                   <tr><td colSpan={3} className="p-12 text-center text-gray-500">No brands found matching "{searchTerm}"</td></tr>
                )}
             </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
           <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{filteredBrands.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-medium text-gray-900">{Math.min(startIndex + entriesPerPage, filteredBrands.length)}</span> of <span className="font-medium text-gray-900">{filteredBrands.length}</span> entries
           </div>
           <div className="flex items-center gap-1">
             <button 
               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
               disabled={currentPage === 1} 
               className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"
             >
               <ChevronLeft size={16} />
             </button>
             
             <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition
                      ${currentPage === page 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                  >
                    {page}
                  </button>
                ))}
             </div>

             <button 
               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
               disabled={currentPage === totalPages || totalPages === 0} 
               className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"
             >
               <ChevronRight size={16} />
             </button>
           </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-md animate-scale-up">
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                 <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Tag size={20} className="text-blue-600" /> {editingId ? 'Edit Brand' : 'Add New Brand'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit}>
                 <div className="p-6 space-y-5">
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Brand Name <span className="text-red-500">*</span></label>
                       <input 
                         type="text" 
                         className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                         required 
                         placeholder="e.g. Coca-Cola"
                         value={formData.name} 
                         onChange={(e) => setFormData({...formData, name: e.target.value})} 
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Note / Description</label>
                       <textarea 
                         className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                         rows={3} 
                         placeholder="Optional notes about this brand or supplier..."
                         value={formData.note} 
                         onChange={(e) => setFormData({...formData, note: e.target.value})} 
                       />
                    </div>
                 </div>
                 <div className="p-5 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-xl">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-sm flex items-center gap-2">
                       <Save size={18} /> Save Brand
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};
