
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  X, Save, Ruler
} from 'lucide-react';
import { Unit } from '../../types';

const MOCK_UNITS: Unit[] = [
  { id: '1', name: 'Pieces', shortName: 'Pc(s)', allowDecimal: false },
  { id: '2', name: 'Kilogram', shortName: 'Kg', allowDecimal: true },
  { id: '3', name: 'Liter', shortName: 'L', allowDecimal: true },
  { id: '4', name: 'Packets', shortName: 'pkt', allowDecimal: false },
  { id: '5', name: 'Box', shortName: 'Box', allowDecimal: false },
  { id: '6', name: 'Meter', shortName: 'm', allowDecimal: true },
];

export const Units: React.FC = () => {
  const [units, setUnits] = useState<Unit[]>(MOCK_UNITS);
  const [searchTerm, setSearchTerm] = useState('');
  const [showColMenu, setShowColMenu] = useState(false);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Unit>>({
    name: '',
    shortName: '',
    allowDecimal: false
  });

  // Column Visibility
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    shortName: true,
    allowDecimal: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter & Pagination
  const filteredUnits = units.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.shortName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUnits.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const currentItems = filteredUnits.slice(startIndex, startIndex + entriesPerPage);

  // CRUD Actions
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this unit?')) {
      setUnits(prev => prev.filter(u => u.id !== id));
    }
  };

  const openModal = (unit?: Unit) => {
    if (unit) {
      setEditingId(unit.id);
      setFormData(unit);
    } else {
      setEditingId(null);
      setFormData({ name: '', shortName: '', allowDecimal: false });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.shortName) return;

    if (editingId) {
      setUnits(prev => prev.map(u => u.id === editingId ? { ...u, ...formData } as Unit : u));
    } else {
      const newUnit: Unit = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name!,
        shortName: formData.shortName!,
        allowDecimal: formData.allowDecimal!
      };
      setUnits(prev => [...prev, newUnit]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 flex flex-col min-h-[calc(100vh-100px)] relative animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Units</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your units for products, purchases, and sales</p>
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
                placeholder="Search units..." 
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
                  {visibleColumns.name && <th className="p-4 border-b border-gray-200">Name</th>}
                  {visibleColumns.shortName && <th className="p-4 border-b border-gray-200">Short Name</th>}
                  {visibleColumns.allowDecimal && <th className="p-4 border-b border-gray-200">Allow Decimal</th>}
                  {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
                {currentItems.length > 0 ? (
                  currentItems.map((unit) => (
                    <tr key={unit.id} className="hover:bg-blue-50/50 transition">
                       {visibleColumns.name && <td className="p-4 font-bold text-gray-800">{unit.name}</td>}
                       {visibleColumns.shortName && (
                         <td className="p-4 text-gray-600">{unit.shortName}</td>
                       )}
                       {visibleColumns.allowDecimal && (
                         <td className="p-4">
                           <span className={`px-2 py-1 rounded text-xs font-bold border ${unit.allowDecimal ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                             {unit.allowDecimal ? 'Yes' : 'No'}
                           </span>
                         </td>
                       )}
                       {visibleColumns.action && (
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => openModal(unit)} className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition font-medium text-xs">
                                 <Edit size={14} /> Edit
                              </button>
                              <button onClick={() => handleDelete(unit.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition font-medium text-xs">
                                 <Trash2 size={14} /> Delete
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
                            <Ruler size={48} className="text-gray-200 mb-2" />
                            <p>No units found matching "{searchTerm}"</p>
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
            Showing <span className="font-medium text-gray-900">{filteredUnits.length > 0 ? startIndex + 1 : 0}</span> to{' '}
            <span className="font-medium text-gray-900">{Math.min(startIndex + entriesPerPage, filteredUnits.length)}</span> of{' '}
            <span className="font-medium text-gray-900">{filteredUnits.length}</span> entries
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
                    <Ruler size={20} className="text-blue-600" /> {editingId ? 'Edit Unit' : 'Add Unit'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"><X size={24} /></button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-6">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                      placeholder="e.g. Pieces, Kilogram" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Short Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                      placeholder="e.g. pcs, kg" 
                      value={formData.shortName}
                      onChange={(e) => setFormData({...formData, shortName: e.target.value})}
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Allow Decimal <span className="text-red-500">*</span></label>
                    <select 
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
                      value={formData.allowDecimal ? 'yes' : 'no'}
                      onChange={(e) => setFormData({...formData, allowDecimal: e.target.value === 'yes'})}
                    >
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-1">
                       {formData.allowDecimal 
                         ? 'Stock can be fractional (e.g. 1.5 Liters)' 
                         : 'Stock must be whole numbers (e.g. 1 Box)'}
                    </p>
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
