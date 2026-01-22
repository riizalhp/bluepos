
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  X, Save, Layers, PlusCircle, MinusCircle
} from 'lucide-react';

interface Variation {
  id: string;
  name: string;
  values: string[];
}

const MOCK_VARIATIONS: Variation[] = [
  { id: '1', name: 'Size', values: ['Small', 'Medium', 'Large'] },
  { id: '2', name: 'Color', values: ['Red', 'Blue', 'Black', 'White'] },
  { id: '3', name: 'Spice Level', values: ['Level 0', 'Level 1', 'Level 2', 'Level 3'] }
];

export const Variations: React.FC = () => {
  const [variations, setVariations] = useState<Variation[]>(MOCK_VARIATIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [showColMenu, setShowColMenu] = useState(false);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<{name: string, currentValue: string, values: string[]}>({
    name: '',
    currentValue: '',
    values: []
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    values: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter & Pagination
  const filteredVariations = variations.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.values.some(val => val.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredVariations.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentItems = filteredVariations.slice(startIndex, startIndex + entriesPerPage);

  // CRUD Actions
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this variation? This may affect products using it.')) {
      setVariations(prev => prev.filter(v => v.id !== id));
    }
  };

  const openModal = (variation?: Variation) => {
    if (variation) {
      setEditingId(variation.id);
      setFormData({ name: variation.name, currentValue: '', values: [...variation.values] });
    } else {
      setEditingId(null);
      setFormData({ name: '', currentValue: '', values: [] });
    }
    setIsModalOpen(true);
  };

  const handleAddValue = () => {
    if (formData.currentValue.trim()) {
      setFormData(prev => ({
        ...prev,
        values: [...prev.values, prev.currentValue.trim()],
        currentValue: ''
      }));
    }
  };

  const handleRemoveValue = (index: number) => {
    setFormData(prev => ({
      ...prev,
      values: prev.values.filter((_, i) => i !== index)
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingId) {
      setVariations(prev => prev.map(v => v.id === editingId ? { ...v, name: formData.name, values: formData.values } : v));
    } else {
      const newVariation: Variation = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        values: formData.values
      };
      setVariations(prev => [...prev, newVariation]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 flex flex-col min-h-[calc(100vh-100px)] relative animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Variations</h2>
          <p className="text-sm text-gray-500 mt-1">Manage product attributes (e.g., Size, Color) and their values.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible flex-1">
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
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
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
                placeholder="Search variations..." 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" 
                value={searchTerm} 
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} 
              />
           </div>
        </div>

        {/* Entries Selector */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
           <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Show</span>
              <select className="border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500" value={entriesPerPage} onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}>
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
                  {visibleColumns.name && <th className="p-4 border-b border-gray-200">Variations</th>}
                  {visibleColumns.values && <th className="p-4 border-b border-gray-200">Values</th>}
                  {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
                {currentItems.length > 0 ? (
                  currentItems.map((variation) => (
                    <tr key={variation.id} className="hover:bg-blue-50/50 transition">
                       {visibleColumns.name && <td className="p-4 font-bold text-gray-800 align-top">{variation.name}</td>}
                       {visibleColumns.values && (
                         <td className="p-4 align-top">
                           <div className="flex flex-wrap gap-1.5">
                             {variation.values.map((val, idx) => (
                               <span key={idx} className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs border border-gray-200 font-medium">
                                 {val}
                               </span>
                             ))}
                           </div>
                         </td>
                       )}
                       {visibleColumns.action && (
                          <td className="p-4 text-center align-top">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => openModal(variation)} className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition font-medium text-xs">
                                 <Edit size={14} /> Edit
                              </button>
                              <button onClick={() => handleDelete(variation.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition font-medium text-xs">
                                 <Trash2 size={14} /> Delete
                              </button>
                            </div>
                          </td>
                       )}
                    </tr>
                  ))
                ) : (
                   <tr>
                      <td colSpan={3} className="p-12 text-center text-gray-500">
                         <div className="flex flex-col items-center justify-center">
                            <Layers size={48} className="text-gray-200 mb-2" />
                            <p>No data available in table</p>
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
            Showing <span className="font-medium text-gray-900">{filteredVariations.length > 0 ? startIndex + 1 : 0}</span> to{' '}
            <span className="font-medium text-gray-900">{Math.min(startIndex + entriesPerPage, filteredVariations.length)}</span> of{' '}
            <span className="font-medium text-gray-900">{filteredVariations.length}</span> entries
          </div>

          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronLeft size={16} /></button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${currentPage === page ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>{page}</button>
              ))}
            </div>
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
                    <Layers size={20} className="text-blue-600" /> {editingId ? 'Edit Variation' : 'Add Variation'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"><X size={24} /></button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-6">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Variation Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                      placeholder="e.g. Size, Color, Spice Level" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Add Values</label>
                    <div className="flex gap-2 mb-2">
                        <input 
                          type="text" 
                          className="flex-1 border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                          placeholder="e.g. Small" 
                          value={formData.currentValue}
                          onChange={(e) => setFormData({...formData, currentValue: e.target.value})}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddValue();
                            }
                          }}
                        />
                        <button 
                          type="button" 
                          onClick={handleAddValue}
                          className="bg-blue-600 text-white p-2.5 rounded-lg hover:bg-blue-700 transition"
                        >
                          <PlusCircle size={20} />
                        </button>
                    </div>
                    
                    <div className="min-h-[100px] border border-gray-200 rounded-lg p-3 bg-gray-50 flex flex-wrap content-start gap-2">
                        {formData.values.length === 0 && (
                          <span className="text-gray-400 text-xs italic w-full text-center mt-8">Add values above (e.g. Red, Green, Blue)</span>
                        )}
                        {formData.values.map((val, index) => (
                          <div key={index} className="inline-flex items-center bg-white border border-gray-200 rounded-full px-3 py-1 text-sm text-gray-700 shadow-sm">
                             {val}
                             <button type="button" onClick={() => handleRemoveValue(index)} className="ml-2 text-gray-400 hover:text-red-500">
                                <MinusCircle size={16} />
                             </button>
                          </div>
                        ))}
                    </div>
                 </div>

                 <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">Cancel</button>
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
