
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, Tag, X, Save, 
  FileText, FileSpreadsheet, Download, Printer, Columns,
  Info, Lightbulb, ChevronLeft, ChevronRight
} from 'lucide-react';

interface ExpenseCategory {
  id: string;
  name: string;
  code: string;
  description?: string;
}

const MOCK_CATEGORIES: ExpenseCategory[] = [
  // Operasional
  { id: '1', name: 'Gaji', code: 'EXP-GAJI', description: 'Employee Salaries & Wages' },
  { id: '2', name: 'Listrik', code: 'EXP-UTIL', description: 'Electricity Bill (PLN)' },
  { id: '3', name: 'Air', code: 'EXP-WATER', description: 'Water Bill (PDAM)' },
  { id: '4', name: 'Internet', code: 'EXP-NET', description: 'Wi-Fi & Connectivity' },
  { id: '5', name: 'Sewa', code: 'EXP-RENT', description: 'Building/Space Rental' },
  { id: '6', name: 'Transport', code: 'EXP-TRP', description: 'Logistics & Travel' },
  
  // Produksi
  { id: '7', name: 'Gas', code: 'EXP-GAS', description: 'Cooking Gas' },
  { id: '8', name: 'Maintenance Alat', code: 'EXP-MNT', description: 'Equipment Repairs' },
  { id: '9', name: 'Bahan Pendukung', code: 'EXP-SUP', description: 'Non-stock ingredients/packaging' },
  
  // Marketing
  { id: '10', name: 'Iklan', code: 'EXP-ADS', description: 'Digital Ads (Meta/Google)' },
  { id: '11', name: 'Promo', code: 'EXP-PRM', description: 'Sales Promotions cost' },
  { id: '12', name: 'Influencer', code: 'EXP-KOL', description: 'Marketing Collabs' },
  
  // Lain-lain
  { id: '13', name: 'Pajak', code: 'EXP-TAX', description: 'Business Taxes' },
  { id: '14', name: 'Administrasi', code: 'EXP-ADM', description: 'Office Supplies & Admin' },
];

export const ExpenseCategories: React.FC = () => {
  const [categories, setCategories] = useState<ExpenseCategory[]>(MOCK_CATEGORIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<ExpenseCategory>({ id: '', name: '', code: '', description: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Display State
  const [showColMenu, setShowColMenu] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({ name: true, code: true, description: true, action: true });
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCategories.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentItems = filteredCategories.slice(startIndex, startIndex + entriesPerPage);

  const openModal = (category?: ExpenseCategory) => {
    if (category) {
      setEditingId(category.id);
      setFormData(category);
    } else {
      setEditingId(null);
      setFormData({ id: '', name: '', code: '', description: '' });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingId) {
      setCategories(prev => prev.map(c => c.id === editingId ? { ...c, ...formData } : c));
    } else {
      setCategories(prev => [...prev, { ...formData, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in relative pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Expense Categories</h2>
          <p className="text-sm text-gray-500 mt-1">Classify your operational costs for profit & loss analysis.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} /> Add Category
        </button>
      </div>

      {/* Best Practice Tip */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col sm:flex-row items-start gap-4">
         <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shrink-0">
            <Lightbulb size={20} />
         </div>
         <div className="text-sm text-blue-800 space-y-1">
            <p className="font-bold">Why is this important?</p>
            <ul className="list-disc pl-4 text-blue-700 space-y-1">
               <li><strong>Clean Reports:</strong> Analyzing expenses becomes easier when categorized correctly.</li>
               <li><strong>Structure:</strong> Create categories <em>before</em> inputting expenses. Don't create too many categories.</li>
               <li><strong>Example:</strong> Group <i>Electricity</i>, <i>Water</i>, <i>Internet</i> under <strong>Operational</strong> or distinct utility codes.</li>
            </ul>
         </div>
      </div>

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
                  <button onClick={() => setShowColMenu(!showColMenu)} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                     <Columns size={16} /> <span>Column Visibility</span>
                  </button>
                  {showColMenu && (
                     <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                        {Object.keys(visibleColumns).map((key) => (
                           <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                              <input type="checkbox" checked={visibleColumns[key as keyof typeof visibleColumns]} onChange={() => toggleColumn(key as keyof typeof visibleColumns)} className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2" />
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
                 placeholder="Search categories..." 
                 className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                 value={searchTerm}
                 onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
               />
            </div>
         </div>

         {/* Table */}
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     {visibleColumns.name && <th className="p-4 border-b border-gray-200">Category Name</th>}
                     {visibleColumns.code && <th className="p-4 border-b border-gray-200">Category Code</th>}
                     {visibleColumns.description && <th className="p-4 border-b border-gray-200">Description</th>}
                     {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {currentItems.length > 0 ? (
                     currentItems.map(cat => (
                        <tr key={cat.id} className="hover:bg-blue-50/50 transition">
                           {visibleColumns.name && <td className="p-4 font-bold text-gray-800">{cat.name}</td>}
                           {visibleColumns.code && (
                              <td className="p-4">
                                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-mono border border-gray-200">
                                    {cat.code || '-'}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.description && <td className="p-4 text-gray-600">{cat.description}</td>}
                           {visibleColumns.action && (
                              <td className="p-4 text-center">
                                 <div className="flex items-center justify-center gap-2">
                                    <button onClick={() => openModal(cat)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition" title="Edit">
                                       <Edit size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded transition" title="Delete">
                                       <Trash2 size={16} />
                                    </button>
                                 </div>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={4} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Tag size={48} className="text-gray-200 mb-2" />
                              <p>No expense categories found.</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
            <div className="text-sm text-gray-500">
               Showing <span className="font-medium text-gray-900">{filteredCategories.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-medium text-gray-900">{Math.min(startIndex + entriesPerPage, filteredCategories.length)}</span> of <span className="font-medium text-gray-900">{filteredCategories.length}</span> entries
            </div>
            <div className="flex items-center gap-1">
               <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronLeft size={16} /></button>
               <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-md animate-scale-up">
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                 <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Tag size={20} className="text-blue-600" /> {editingId ? 'Edit Category' : 'Add Category'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"><X size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-5">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                      placeholder="e.g. Gaji, Listrik, Marketing"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category Code</label>
                    <input 
                      type="text" 
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                      placeholder="e.g. EXP-GAJI"
                      value={formData.code}
                      onChange={(e) => setFormData({...formData, code: e.target.value})}
                    />
                    <p className="text-xs text-gray-500 mt-1">Optional. Useful for accounting software integration.</p>
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                    <textarea 
                      rows={3} 
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      placeholder="e.g. Monthly employee wages"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                 </div>
                 <div className="pt-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 -mx-6 -mb-6 p-6 rounded-b-xl">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-sm flex items-center gap-2">
                       <Save size={18} /> Save
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};
