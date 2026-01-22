
import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Filter, MoreVertical, 
  Edit, Trash2, Eye, Copy, BarChart2,
  FileText, FileSpreadsheet, Download, Printer, Columns,
  // Added missing icon imports to fix reference errors
  Package, ChevronDown, MapPin, RefreshCw, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Product } from '../../types';
import { dbOperations, STORES } from '../../db';

interface ProductListProps {
  onNavigateToAdd: () => void;
}

export const ProductList: React.FC<ProductListProps> = ({ onNavigateToAdd }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

  useEffect(() => {
    const loadProducts = async () => {
      const data = await dbOperations.getAll(STORES.PRODUCTS);
      setProducts(data);
      setIsLoading(false);
    };
    loadProducts();
  }, []);

  const toggleColumn = (key: keyof typeof columnVisibility) => {
    setColumnVisibility(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.brand && p.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = async (id: string) => {
     if(window.confirm('Hapus produk ini?')) {
        await dbOperations.delete(STORES.PRODUCTS, id);
        setProducts(products.filter(p => p.id !== id));
     }
  };

  return (
    <div className="space-y-6 h-full flex flex-col animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Daftar Menu & Stok</h2>
            <p className="text-sm text-slate-500 mt-1">Manajemen inventory, harga jual, dan status ketersediaan menu.</p>
          </div>
          <button 
            onClick={onNavigateToAdd}
            className="bg-primary text-white px-6 py-2.5 rounded-2xl text-sm font-black hover:bg-primary-dark transition flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            <Plus size={18} strokeWidth={3} /> Buat Menu Baru
          </button>
      </div>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 transition-all duration-300">
        <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setShowFilters(!showFilters)}>
            <h3 className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2">
              <Filter size={18} /> Filter Lanjutan
            </h3>
            <span className="text-[10px] text-primary font-black uppercase hover:underline">{showFilters ? 'Tutup Filter' : 'Buka Filter'}</span>
        </div>
        
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up border-t border-slate-50 pt-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Location</label>
                <select className="w-full border-slate-200 bg-slate-50 rounded-xl p-2.5 text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-none">
                    <option value="">Semua Lokasi</option>
                    <option value="Main Branch">Main Branch</option>
                    <option value="Store 1">Store 1</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kategori</label>
                <select className="w-full border-slate-200 bg-slate-50 rounded-xl p-2.5 text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-none">
                    <option value="">Semua Kategori</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Makanan">Makanan</option>
                </select>
              </div>
              <div className="col-span-full flex justify-end gap-2 mt-2 pt-4 border-t border-slate-50">
                  <button className="px-5 py-2 bg-slate-100 text-slate-500 rounded-xl text-xs font-black uppercase">Reset</button>
                  <button className="px-5 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase shadow-lg shadow-primary/10">Terapkan Filter</button>
              </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-visible flex-1 flex flex-col">
        <div className="p-4 border-b border-slate-50 flex flex-col xl:flex-row gap-4 justify-between items-center bg-slate-50/30 rounded-t-[2rem]">
            <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2 text-slate-400 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2 text-slate-400 hover:text-success transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-slate-400 hover:text-danger transition" title="Export PDF"><Download size={18} /></button>
                  <button className="p-2 text-slate-400 hover:text-slate-900 transition" title="Print"><Printer size={18} /></button>
              </div>

              <div className="relative">
                <button 
                  onClick={() => setShowColMenu(!showColMenu)}
                  className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm"
                >
                  <Columns size={16} />
                  <span>Kolom</span>
                </button>
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 mb-2">Visibilitas Kolom</p>
                      {Object.keys(columnVisibility).map((key) => (
                        <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded-xl cursor-pointer group transition-colors">
                            <input 
                              type="checkbox" 
                              checked={columnVisibility[key as keyof typeof columnVisibility]}
                              onChange={() => toggleColumn(key as keyof typeof columnVisibility)}
                              className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4"
                            />
                            <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key.replace(/_/g, ' ')}</span>
                        </label>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto justify-between xl:justify-end">
              <div className="relative w-full sm:w-80">
                  <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Cari menu, SKU, atau brand..." 
                    className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-xs font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <select 
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-700 shadow-sm focus:ring-primary outline-none"
                    value={entriesPerPage}
                    onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
              </div>
            </div>
        </div>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                <tr>
                    <th className="p-5 pl-8 w-10 text-center"><input type="checkbox" className="rounded-md text-primary border-slate-300" /></th>
                    {columnVisibility.image && <th className="p-5 w-20">Gambar</th>}
                    {columnVisibility.action && <th className="p-5">Aksi</th>}
                    {columnVisibility.name && <th className="p-5">Product Name</th>}
                    {columnVisibility.location && <th className="p-5">Business Location</th>}
                    {columnVisibility.purchase_price && <th className="p-5 text-right">Unit Purchase Price</th>}
                    {columnVisibility.selling_price && <th className="p-5 text-right">Selling Price</th>}
                    {columnVisibility.stock && <th className="p-5 text-center">Current Stock</th>}
                    {columnVisibility.type && <th className="p-5">Product Type</th>}
                    {columnVisibility.category && <th className="p-5">Category</th>}
                    {columnVisibility.brand && <th className="p-5">Brand</th>}
                    {columnVisibility.tax && <th className="p-5">Tax</th>}
                    {columnVisibility.sku && <th className="p-5 pr-8">SKU</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {!isLoading ? (
                  filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-slate-50/80 transition duration-150 group">
                          <td className="p-5 pl-8 text-center"><input type="checkbox" className="rounded-md text-primary border-slate-300" /></td>
                          {columnVisibility.image && (
                            <td className="p-5">
                                <img src={product.image} alt="" className="w-12 h-12 rounded-2xl object-cover bg-slate-100 border border-slate-200 shadow-sm" />
                            </td>
                          )}
                          {columnVisibility.action && (
                            <td className="p-5">
                                <div className="relative group/actions">
                                  <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-xl text-[10px] font-black uppercase hover:bg-primary-dark transition shadow-lg shadow-primary/20">
                                      Actions <ChevronDown size={12} />
                                  </button>
                                  <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 hidden group-hover/actions:block animate-fade-in p-1.5 border-slate-100">
                                      <button className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center gap-2 text-slate-700 text-xs font-bold rounded-xl transition-colors">
                                        <Eye size={14} /> Lihat Detail
                                      </button>
                                      <button className="w-full text-left px-4 py-2.5 hover:bg-blue-50 flex items-center gap-2 text-primary text-xs font-bold rounded-xl transition-colors">
                                        <Edit size={14} /> Edit Menu
                                      </button>
                                      <button className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center gap-2 text-slate-700 text-xs font-bold rounded-xl transition-colors">
                                        <BarChart2 size={14} /> Riwayat Stok
                                      </button>
                                      <div className="border-t border-slate-100 my-1"></div>
                                      <button onClick={() => handleDelete(product.id)} className="w-full text-left px-4 py-2.5 hover:bg-red-50 flex items-center gap-2 text-red-600 text-xs font-bold rounded-xl transition-colors">
                                        <Trash2 size={14} /> Hapus Produk
                                      </button>
                                  </div>
                                </div>
                            </td>
                          )}
                          {columnVisibility.name && (
                            <td className="p-5 font-black text-slate-900 tracking-tight">
                                {product.name}
                            </td>
                          )}
                          {columnVisibility.location && (
                            <td className="p-5">
                               <div className="flex items-center gap-1.5 text-slate-500 font-bold text-xs">
                                  <MapPin size={12} className="text-primary" /> {product.businessLocation || 'Not Assigned'}
                               </div>
                            </td>
                          )}
                          {columnVisibility.purchase_price && (
                            <td className="p-5 text-right font-bold text-slate-500">
                                Rp {(product.purchasePrice || 0).toLocaleString('id-ID')}
                            </td>
                          )}
                          {columnVisibility.selling_price && (
                            <td className="p-5 text-right font-black text-primary text-base">
                                Rp {product.price.toLocaleString('id-ID')}
                            </td>
                          )}
                          {columnVisibility.stock && (
                            <td className="p-5 text-center">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border tracking-tighter ${product.stock < 10 ? 'bg-red-50 text-red-700 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                                  {product.stock.toLocaleString()} Pc(s)
                                </span>
                            </td>
                          )}
                          {columnVisibility.type && (
                            <td className="p-5">
                                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-200">{product.productType}</span>
                            </td>
                          )}
                          {columnVisibility.category && (
                            <td className="p-5 text-slate-600 font-bold">
                                {product.category}
                            </td>
                          )}
                          {columnVisibility.brand && (
                            <td className="p-5 text-slate-600 font-medium italic">
                                {product.brand || '-'}
                            </td>
                          )}
                          {columnVisibility.tax && (
                            <td className="p-5 text-slate-400 font-black text-[10px] uppercase">
                                {product.taxName || 'No Tax'}
                            </td>
                          )}
                          {columnVisibility.sku && (
                            <td className="p-5 pr-8 text-slate-400 font-mono text-xs font-bold">
                                {product.sku}
                            </td>
                          )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={13} className="p-24 text-center">
                          <div className="flex flex-col items-center justify-center opacity-30">
                            <Package size={80} className="text-slate-300 mb-4" strokeWidth={1} />
                            <p className="font-black uppercase tracking-widest text-slate-400">Data Menu Kosong</p>
                            <p className="text-xs font-medium mt-1">Silakan tambah menu baru untuk memulai.</p>
                          </div>
                      </td>
                    </tr>
                  )
                ) : (
                   <tr>
                      <td colSpan={13} className="p-24 text-center">
                         <div className="flex flex-col items-center gap-3">
                            <RefreshCw size={32} className="animate-spin text-primary opacity-50" />
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Memuat Data...</p>
                         </div>
                      </td>
                   </tr>
                )}
              </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2rem]">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Menampilkan <span className="text-slate-900">{filteredProducts.length}</span> menu dalam sistem.
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm">
                  <ChevronLeft size={18} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25">1</button>
              <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm">
                  <ChevronRight size={18} />
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};
