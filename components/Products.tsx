
import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Grid, List, MoreVertical, 
  Edit, Trash2, UploadCloud, Save, Download, Printer,
  Tags, Package, Layers, Award, Tag, Scale, DollarSign,
  FileText, Columns, FileSpreadsheet, Eye, Copy, Ban, BarChart2,
  Info, HelpCircle, Image as ImageIcon, File, CheckSquare, X, Calendar, Settings,
  ChevronLeft, ChevronRight, Shield
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';

type ProductsView = 
  | 'list' 
  | 'add' 
  | 'update_price' 
  | 'print_labels' 
  | 'variations' 
  | 'import_products' 
  | 'import_opening_stock' 
  | 'selling_price_group' 
  | 'units' 
  | 'categories' 
  | 'brands';

interface ProductsProps {
  view: ProductsView;
}

const IMPORT_COLUMNS = [
  { num: 1, name: 'Product Name', required: true, instr: 'Name of the product' },
  { num: 2, name: 'Brand', required: false, instr: 'Name of the brand' },
  { num: 3, name: 'Unit', required: true, instr: 'Unit of measure (e.g. pc, kg, l)' },
  { num: 4, name: 'Category', required: false, instr: 'Product Category' },
  { num: 5, name: 'Sub Category', required: false, instr: 'Product Sub Category' },
  { num: 6, name: 'SKU', required: false, instr: 'Unique product identifier. Leave blank to auto-generate.' },
  { num: 7, name: 'Barcode Type', required: false, instr: 'Type of barcode (C128, C39, EAN-13, EAN-8, UPC-A, UPC-E, ITF-14)' },
  { num: 8, name: 'Manage Stock?', required: false, instr: '1 = Yes, 0 = No' },
  { num: 9, name: 'Alert Quantity', required: false, instr: 'Low stock alert threshold' },
  { num: 10, name: 'Expires in', required: false, instr: 'Number of days/months for expiry' },
  { num: 11, name: 'Expiry Period Unit', required: false, instr: 'Days or Months' },
  { num: 12, name: 'Applicable Tax', required: false, instr: 'Name of the tax' },
  { num: 13, name: 'Selling Price Tax Type', required: true, instr: 'inclusive or exclusive' },
  { num: 14, name: 'Product Type', required: true, instr: 'single or variable' },
  { num: 15, name: 'Variation Name', required: false, instr: 'Required if product type is variable (e.g. Size, Color)' },
  { num: 16, name: 'Variation Values', required: false, instr: 'Required if product type is variable. Separated by | (e.g. Red|Blue|Green)' },
  { num: 17, name: 'Variation SKUs', required: false, instr: 'SKU for each variation separated by |' },
  { num: 18, name: 'Purchase Price (Inc. Tax)', required: false, instr: 'Purchase price including tax' },
  { num: 19, name: 'Purchase Price (Ex. Tax)', required: false, instr: 'Purchase price excluding tax' },
  { num: 20, name: 'Profit Margin %', required: false, instr: 'Profit Margin Percentage' },
  { num: 21, name: 'Selling Price', required: false, instr: 'Final selling price' },
  { num: 22, name: 'Opening Stock', required: false, instr: 'Initial stock quantity' },
  { num: 23, name: 'Opening Stock Location', required: false, instr: 'Business Location Name for opening stock' },
  { num: 24, name: 'Expiry Date', required: false, instr: 'Stock expiry date (Format: YYYY-MM-DD)' },
  { num: 25, name: 'Enable Description/IMEI', required: false, instr: '1 = Yes, 0 = No' },
  { num: 26, name: 'Weight', required: false, instr: 'Product weight' },
  { num: 27, name: 'Rack', required: false, instr: 'Rack details' },
  { num: 28, name: 'Row', required: false, instr: 'Row details' },
  { num: 29, name: 'Position', required: false, instr: 'Position details' },
  { num: 30, name: 'Image', required: false, instr: 'Image URL or File Name' },
  { num: 31, name: 'Product Description', required: false, instr: 'Description of the product' },
  { num: 32, name: 'Custom Field 1', required: false, instr: 'Value for Custom Field 1' },
  { num: 33, name: 'Custom Field 2', required: false, instr: 'Value for Custom Field 2' },
  { num: 34, name: 'Custom Field 3', required: false, instr: 'Value for Custom Field 3' },
  { num: 35, name: 'Custom Field 4', required: false, instr: 'Value for Custom Field 4' },
  { num: 36, name: 'Not for Selling', required: false, instr: '1 = Yes, 0 = No' },
  { num: 37, name: 'Product Locations', required: false, instr: 'Comma separated location names where product is available' },
];

const IMPORT_OPENING_STOCK_COLUMNS = [
  { num: 1, name: 'SKU', required: true, instr: 'Product SKU' },
  { num: 2, name: 'Location', required: false, instr: 'Name of the business location. If blank, first business location will be used.' },
  { num: 3, name: 'Quantity', required: true, instr: 'Opening stock quantity' },
  { num: 4, name: 'Unit Cost (Before Tax)', required: true, instr: 'Unit cost before tax' },
  { num: 5, name: 'Lot Number', required: false, instr: 'Lot number' },
  { num: 6, name: 'Expiry Date', required: false, instr: 'Stock expiry date (Format: mm/dd/yyyy)' },
];

const GenericCrudTable = ({ 
  title, 
  columns, 
  data, 
  onAdd, 
  onEdit, 
  onDelete,
  emptyMessage 
}: {
  title: string;
  columns: string[];
  data: any[];
  onAdd: () => void;
  onEdit: (item: any) => void;
  onDelete: (item: any) => void;
  emptyMessage: string;
}) => {
  const [search, setSearch] = useState('');
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <button onClick={onAdd} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
          <Plus size={18} /> Add New
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-xl">
           <div className="w-full max-w-md relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder={`Search ${title.toLowerCase()}...`}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
              <tr>
                {columns.map((col, i) => (
                  <th key={i} className="p-4 border-b border-gray-200">{col}</th>
                ))}
                <th className="p-4 border-b border-gray-200 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {data.length > 0 ? (
                data.map((item, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/50 transition">
                    {Object.values(item).map((val: any, i) => (
                      <td key={i} className="p-4 text-gray-700">{val}</td>
                    ))}
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => onEdit(item)} className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition"><Edit size={14} /></button>
                        <button onClick={() => onDelete(item)} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={columns.length + 1} className="p-8 text-center text-gray-500">
                      {emptyMessage}
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CategoriesView = () => {
  const [categories, setCategories] = useState([
    { id: '1', name: 'Car Services', code: 'CS', description: 'Services related to car maintenance' },
    { id: '2', name: 'Hair Styling', code: 'HS', description: 'Hair cuts and styling services' },
    { id: '3', name: 'Plumbing', code: 'PLB', description: 'Plumbing repairs and installation' },
    { id: '4', name: 'Bodycare', code: 'BC', description: 'Body lotions, scrubs, etc.' },
    { id: '5', name: 'Spa', code: 'SPA', description: 'Spa and wellness treatments' },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState({ name: true, code: true, description: true, action: true });
  const [showColMenu, setShowColMenu] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '', description: '' });

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredCategories.slice(startIndex, startIndex + itemsPerPage);

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleEdit = (item: any) => {
    setEditingCategory(item);
    setFormData({ name: item.name, code: item.code, description: item.description });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, ...formData } : c));
    } else {
      const newCategory = { id: Math.random().toString(36).substr(2, 9), ...formData };
      setCategories(prev => [...prev, newCategory]);
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({ name: '', code: '', description: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Categories</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your categories</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
          <Plus size={18} /> Add
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
           <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                 <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition"><FileText size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition"><FileSpreadsheet size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition"><Download size={18} /></button>
                 <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition"><Printer size={18} /></button>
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
                        <span className="text-sm capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
           </div>
           <div className="w-full lg:w-64 relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
             <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                <tr>
                   {visibleColumns.name && <th className="p-4 border-b border-gray-200">Category</th>}
                   {visibleColumns.code && <th className="p-4 border-b border-gray-200">Category Code</th>}
                   {visibleColumns.description && <th className="p-4 border-b border-gray-200">Description</th>}
                   {visibleColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
                {currentItems.length > 0 ? (
                   currentItems.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/50 transition group">
                         {visibleColumns.name && <td className="p-4 font-bold text-gray-800">{item.name}</td>}
                         {visibleColumns.code && <td className="p-4 text-gray-600 font-mono text-xs">{item.code || '-'}</td>}
                         {visibleColumns.description && <td className="p-4 text-gray-600">{item.description}</td>}
                         {visibleColumns.action && (
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button onClick={() => handleEdit(item)} className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition"><Edit size={16} /></button>
                                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition"><Trash2 size={16} /></button>
                              </div>
                            </td>
                         )}
                      </tr>
                   ))
                ) : (
                   <tr><td colSpan={4} className="p-12 text-center text-gray-500">No categories found matching "{searchTerm}"</td></tr>
                )}
             </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
           <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{filteredCategories.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-medium text-gray-900">{Math.min(startIndex + itemsPerPage, filteredCategories.length)}</span> of <span className="font-medium text-gray-900">{filteredCategories.length}</span> entries
           </div>
           <div className="flex items-center gap-1">
             <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronLeft size={16} /></button>
             <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 transition bg-white text-gray-600"><ChevronRight size={16} /></button>
           </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-md animate-scale-up">
              <div className="flex justify-between items-center p-4 border-b border-gray-100">
                 <h3 className="text-lg font-bold text-gray-800">{editingCategory ? 'Edit Category' : 'Add Category'}</h3>
                 <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit}>
                 <div className="p-6 space-y-4">
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Category Name <span className="text-red-500">*</span></label>
                       <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Category Code</label>
                       <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                       <textarea className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" rows={3} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                    </div>
                 </div>
                 <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-xl">
                    <button type="button" onClick={closeModal} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-sm flex items-center gap-2"><Save size={18} /> Save</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

const BrandsView = () => {
    const [brands] = useState([
        { id: '1', name: 'Nescafe', description: 'Coffee products' },
        { id: '2', name: 'Indomilk', description: 'Dairy products' },
        { id: '3', name: 'Generic', description: 'Unbranded items' },
    ]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showColMenu, setShowColMenu] = useState(false);
    const [visibleColumns, setVisibleColumns] = useState({
        name: true,
        description: true,
        action: true
    });

    const toggleColumn = (key: keyof typeof visibleColumns) => {
        setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const filteredBrands = brands.filter(b => 
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Brands</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage product brands</p>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
                    <Plus size={18} /> Add
                </button>
             </div>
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
                      <input type="text" placeholder="Search brands..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                   </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                            <tr>
                                {visibleColumns.name && <th className="p-4 border-b">Brand Name</th>}
                                {visibleColumns.description && <th className="p-4 border-b">Description</th>}
                                {visibleColumns.action && <th className="p-4 border-b text-center">Action</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {filteredBrands.length > 0 ? (
                                filteredBrands.map(brand => (
                                    <tr key={brand.id} className="hover:bg-blue-50/50 transition">
                                        {visibleColumns.name && <td className="p-4 font-bold text-gray-800">{brand.name}</td>}
                                        {visibleColumns.description && <td className="p-4 text-gray-600">{brand.description}</td>}
                                        {visibleColumns.action && (
                                            <td className="p-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"><Edit size={16}/></button>
                                                    <button className="text-red-600 hover:bg-red-50 p-1.5 rounded"><Trash2 size={16}/></button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={3} className="p-8 text-center text-gray-500">No brands found matching "{searchTerm}"</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
             </div>
        </div>
    );
};

const UnitsView = () => {
    const [units] = useState([
        { id: '1', name: 'Pieces', short: 'Pc(s)', decimal: 'No' },
        { id: '2', name: 'Kilogram', short: 'Kg', decimal: 'Yes' },
    ]);
    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Units</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2">
                    <Plus size={18} /> Add
                </button>
             </div>
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4 border-b">Name</th>
                            <th className="p-4 border-b">Short Name</th>
                            <th className="p-4 border-b">Allow Decimal</th>
                            <th className="p-4 border-b text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {units.map(u => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-800">{u.name}</td>
                                <td className="p-4 text-gray-600">{u.short}</td>
                                <td className="p-4 text-gray-600">{u.decimal}</td>
                                <td className="p-4 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"><Edit size={16}/></button>
                                        <button className="text-red-600 hover:bg-red-50 p-1.5 rounded"><Trash2 size={16}/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    );
};

const SellingPriceGroupView = () => {
    const [groups] = useState([
        { id: '1', name: 'Retail', description: 'Standard selling price' },
        { id: '2', name: 'Wholesale', description: 'Price for bulk buyers' },
    ]);
    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Selling Price Groups</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2">
                    <Plus size={18} /> Add
                </button>
             </div>
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4 border-b">Name</th>
                            <th className="p-4 border-b">Description</th>
                            <th className="p-4 border-b text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {groups.map(g => (
                            <tr key={g.id} className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-800">{g.name}</td>
                                <td className="p-4 text-gray-600">{g.description}</td>
                                <td className="p-4 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"><Edit size={16}/></button>
                                        <button className="text-red-600 hover:bg-red-50 p-1.5 rounded"><Trash2 size={16}/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    );
};

const VariationsView = () => {
    const [variations] = useState([
        { id: '1', name: 'Size', values: ['Small', 'Medium', 'Large'] },
        { id: '2', name: 'Color', values: ['Red', 'Blue', 'Green'] },
    ]);
    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Variations</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2">
                    <Plus size={18} /> Add
                </button>
             </div>
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="p-4 border-b">Variation Name</th>
                            <th className="p-4 border-b">Values</th>
                            <th className="p-4 border-b text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {variations.map(v => (
                            <tr key={v.id} className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-800">{v.name}</td>
                                <td className="p-4 text-gray-600">{v.values.join(', ')}</td>
                                <td className="p-4 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"><Edit size={16}/></button>
                                        <button className="text-red-600 hover:bg-red-50 p-1.5 rounded"><Trash2 size={16}/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    );
};

const PrintLabelsView = () => {
  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-gray-800">Print Labels</h2>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex gap-4 mb-4">
               <input type="text" placeholder="Search products to add..." className="flex-1 border rounded-lg px-4 py-2" />
               <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">Add</button>
           </div>
           <div className="p-12 text-center text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
               No products selected for label printing
           </div>
       </div>
    </div>
  )
};

const Products: React.FC<ProductsProps> = ({ view }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'stock'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showColMenu, setShowColMenu] = useState(false);
  const [entriesPerPage, setEntriesPerPage] = useState(25);
  const [columnVisibility, setColumnVisibility] = useState({
    image: true,
    action: true,
    name: true,
    location: true,
    purchase_price: true,
    selling_price: true,
    stock: true,
    type: true,
    category: true,
    brand: true,
    tax: true,
    sku: true
  });

  const toggleColumn = (key: keyof typeof columnVisibility) => {
    setColumnVisibility(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const displayProducts = MOCK_PRODUCTS.map(p => ({
    ...p,
    location: ['Main Branch', 'Store 1', 'Warehouse'][Math.floor(Math.random() * 3)],
    purchasePrice: p.price * 0.7,
    type: Math.random() > 0.3 ? 'Single' : 'Variable',
    brand: ['Nescafe', 'Indomilk', 'Generic', 'Oatside'][Math.floor(Math.random() * 4)],
    tax: 'VAT 10%'
  })).filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (view === 'list') {
    return (
      <div className="space-y-6 h-full flex flex-col">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
           <div>
             <h2 className="text-2xl font-bold text-gray-800">List Products</h2>
             <p className="text-sm text-gray-500 mt-1">Manage your products inventory</p>
           </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 transition-all duration-300">
          <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setShowFilters(!showFilters)}>
             <h3 className="font-bold text-blue-600 flex items-center gap-2">
                <Filter size={18} /> Filters
             </h3>
             <span className="text-xs text-blue-500 font-medium hover:underline">{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </div>
          
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Business Location</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All Locations</option>
                      <option value="1">Main Branch</option>
                      <option value="2">Store 1</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Category</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All Categories</option>
                      <option value="bev">Beverage</option>
                      <option value="food">Food</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Brand</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All Brands</option>
                      <option value="nescafe">Nescafe</option>
                      <option value="generic">Generic</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Product Type</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All Types</option>
                      <option value="single">Single</option>
                      <option value="variable">Variable</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Status</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600">Current Stock</label>
                  <select className="w-full border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                      <option value="">All</option>
                      <option value="low">Low Stock</option>
                      <option value="out">Out of Stock</option>
                  </select>
                </div>
                <div className="col-span-full flex justify-end gap-2 mt-2 pt-2 border-t border-gray-100">
                   <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200">Reset</button>
                   <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Apply Filters</button>
                </div>
            </div>
          )}
        </div>

        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'all' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              All Products
            </button>
            <button 
              onClick={() => setActiveTab('stock')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'stock' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Stock Report
            </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-100 flex flex-col xl:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
             <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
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
                    <span>Columns</span>
                  </button>
                  {showColMenu && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                       {Object.keys(columnVisibility).map((key) => (
                          <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                             <input 
                                type="checkbox" 
                                checked={columnVisibility[key as keyof typeof columnVisibility]}
                                onChange={() => toggleColumn(key as keyof typeof columnVisibility)}
                                className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2"
                             />
                             <span className="text-sm capitalize text-gray-700">{key.replace(/_/g, ' ')}</span>
                          </label>
                       ))}
                    </div>
                  )}
                </div>

                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
                  <Plus size={18} /> Add
                </button>
             </div>

             <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto justify-between xl:justify-end">
                <div className="relative w-full sm:w-64">
                   <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                   <input 
                     type="text" 
                     placeholder="Search products..." 
                     className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                   <select 
                     className="border border-gray-300 rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                     value={entriesPerPage}
                     onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                   >
                      <option value={10}>10</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                   </select>
                </div>
             </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     <th className="p-4 border-b border-gray-200 w-10 text-center"><input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 border-gray-300" /></th>
                     {columnVisibility.image && <th className="p-4 border-b border-gray-200 w-20">Image</th>}
                     {columnVisibility.action && <th className="p-4 border-b border-gray-200">Action</th>}
                     {columnVisibility.name && <th className="p-4 border-b border-gray-200">Product Name</th>}
                     {columnVisibility.location && <th className="p-4 border-b border-gray-200">Business Location</th>}
                     {columnVisibility.purchase_price && <th className="p-4 border-b border-gray-200">Unit Purchase Price</th>}
                     {columnVisibility.selling_price && <th className="p-4 border-b border-gray-200">Selling Price</th>}
                     {columnVisibility.stock && <th className="p-4 border-b border-gray-200">Current Stock</th>}
                     {columnVisibility.type && <th className="p-4 border-b border-gray-200">Product Type</th>}
                     {columnVisibility.category && <th className="p-4 border-b border-gray-200">Category</th>}
                     {columnVisibility.brand && <th className="p-4 border-b border-gray-200">Brand</th>}
                     {columnVisibility.tax && <th className="p-4 border-b border-gray-200">Tax</th>}
                     {columnVisibility.sku && <th className="p-4 border-b border-gray-200">SKU</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {displayProducts.length > 0 ? (
                     displayProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-blue-50/30 transition group">
                           <td className="p-4 text-center"><input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 border-gray-300" /></td>
                           {columnVisibility.image && (
                              <td className="p-4">
                                 <img src={product.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-gray-100 border border-gray-200" />
                              </td>
                           )}
                           {columnVisibility.action && (
                              <td className="p-4">
                                 <div className="relative">
                                    <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition">
                                       Actions <MoreVertical size={12} />
                                    </button>
                                    <div className="absolute left-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-xl z-10 hidden group-hover:block">
                                       <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 text-xs font-medium">
                                          <Eye size={14} /> View
                                       </button>
                                       <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-blue-600 text-xs font-medium">
                                          <Edit size={14} /> Edit
                                       </button>
                                       <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-600 text-xs font-medium">
                                          <Copy size={14} /> Duplicate
                                       </button>
                                       <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-600 text-xs font-medium">
                                          <BarChart2 size={14} /> Stock Details
                                       </button>
                                       <div className="border-t border-gray-100 my-1"></div>
                                       <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-red-600 text-xs font-medium">
                                          <Trash2 size={14} /> Delete
                                       </button>
                                    </div>
                                 </div>
                              </td>
                           )}
                           {columnVisibility.name && (
                              <td className="p-4 font-bold text-gray-800">
                                 {product.name}
                              </td>
                           )}
                           {columnVisibility.location && (
                              <td className="p-4 text-gray-600">
                                 {product.location}
                              </td>
                           )}
                           {columnVisibility.purchase_price && (
                              <td className="p-4 font-medium text-gray-600">
                                 Rp {product.purchasePrice.toLocaleString('id-ID')}
                              </td>
                           )}
                           {columnVisibility.selling_price && (
                              <td className="p-4 font-bold text-blue-600">
                                 Rp {product.price.toLocaleString('id-ID')}
                              </td>
                           )}
                           {columnVisibility.stock && (
                              <td className="p-4">
                                 <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock < 10 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                    {product.stock.toFixed(2)} Pc(s)
                                 </span>
                              </td>
                           )}
                           {columnVisibility.type && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">{product.type}</span>
                              </td>
                           )}
                           {columnVisibility.category && (
                              <td className="p-4 text-gray-600">
                                 {product.category}
                              </td>
                           )}
                           {columnVisibility.brand && (
                              <td className="p-4 text-gray-600">
                                 {product.brand}
                              </td>
                           )}
                           {columnVisibility.tax && (
                              <td className="p-4 text-gray-600 text-xs">
                                 {product.tax}
                              </td>
                           )}
                           {columnVisibility.sku && (
                              <td className="p-4 text-gray-500 font-mono text-xs">
                                 {product.sku}
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={13} className="p-12 text-center text-gray-500">
                           <div className="flex flex-col items-center justify-center">
                              <Search size={48} className="text-gray-200 mb-2" />
                              <p>No products found matching "{searchTerm}"</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
             <div className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-900">{displayProducts.length > 0 ? 1 : 0}</span> to <span className="font-medium text-gray-900">{displayProducts.length}</span> of <span className="font-medium text-gray-900">{displayProducts.length}</span> entries
             </div>
             <div className="flex items-center gap-1">
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600">
                   Previous
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium bg-blue-600 text-white shadow-sm">1</button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600">
                   Next
                </button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'add') {
    return (
      <div className="space-y-8 animate-fade-in relative">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Add New Product</h2>
            <p className="text-sm text-gray-500 mt-1">Create a new product card</p>
          </div>
        </div>

        <form className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
               <Package size={20} className="text-blue-600"/> 
               Product Information
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                   <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name <span className="text-red-500">*</span></label>
                   <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="e.g. Arabica Coffee Beans" required />
                </div>
             </div>
          </div>
        </form>
      </div>
    );
  }

  if (view === 'update_price') {
     return (
        <div className="space-y-6">
           <h2 className="text-2xl font-bold text-gray-800">Update Product Price</h2>
        </div>
     );
  }

  if (view === 'print_labels') return <PrintLabelsView />;
  if (view === 'variations') return <VariationsView />;

  if (view === 'import_products') {
     return (
        <div className="space-y-6 animate-fade-in">
           <h2 className="text-2xl font-bold text-gray-800">Import Products</h2>
        </div>
     );
  }

  if (view === 'import_opening_stock') {
     return (
        <div className="space-y-6 animate-fade-in">
           <h2 className="text-2xl font-bold text-gray-800">Import Opening Stock</h2>
        </div>
     );
  }

  if (view === 'selling_price_group') return <SellingPriceGroupView />;
  if (view === 'units') return <UnitsView />;
  if (view === 'categories') return <CategoriesView />;
  if (view === 'brands') return <BrandsView />;

  return <div>Unknown View</div>;
};

export default Products;
