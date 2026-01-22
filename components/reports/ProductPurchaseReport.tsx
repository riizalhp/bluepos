
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, Package, Truck, 
  ClipboardCheck, DollarSign, Info, Eye, ArrowRight, RefreshCcw
} from 'lucide-react';

const MOCK_PURCHASE_ITEMS = [
  {
    id: '1',
    product: 'Premium Coffee Beans',
    sku: 'CB-001',
    supplier: 'Univer Suppliers',
    refNo: 'PO-2023-088',
    date: '2023-10-15',
    qty: 50,
    unit: 'Kg',
    adjustedQty: 0,
    unitPrice: 120000,
    subtotal: 6000000,
    location: 'Main Branch'
  },
  {
    id: '2',
    product: 'Ceramic Mug White',
    sku: 'MG-002',
    supplier: 'Ikea Business',
    refNo: 'PO-2023-095',
    date: '2023-10-18',
    qty: 120,
    unit: 'Pc(s)',
    adjustedQty: -2,
    unitPrice: 25000,
    subtotal: 3000000,
    location: 'Main Branch'
  },
  {
    id: '3',
    product: 'Oat Milk 1L',
    sku: 'OM-004',
    supplier: 'Oatside Official',
    refNo: 'PO-2023-101',
    date: '2023-10-22',
    qty: 24,
    unit: 'Pc(s)',
    adjustedQty: 0,
    unitPrice: 38000,
    subtotal: 912000,
    location: 'Store 1'
  },
  {
    id: '4',
    product: 'Paper Filters (100pcs)',
    sku: 'PF-005',
    supplier: 'Univer Suppliers',
    refNo: 'PO-2023-105',
    date: '2023-10-25',
    qty: 200,
    unit: 'Pkt',
    adjustedQty: 0,
    unitPrice: 18000,
    subtotal: 3600000,
    location: 'Warehouse'
  },
  {
    id: '5',
    product: 'Caramel Syrup',
    sku: 'CS-007',
    supplier: 'Fresh Produce Co',
    refNo: 'PO-2023-110',
    date: '2023-10-26',
    qty: 12,
    unit: 'Bottle',
    adjustedQty: 0,
    unitPrice: 95000,
    subtotal: 1140000,
    location: 'Main Branch'
  }
];

export const ProductPurchaseReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [visibleColumns, setVisibleColumns] = useState({
    product: true,
    sku: true,
    supplier: true,
    refNo: true,
    date: true,
    qty: true,
    adjustedQty: true,
    unitPrice: true,
    subtotal: true,
    location: true,
    action: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredData = MOCK_PURCHASE_ITEMS.filter(item => 
    item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.refNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPurchaseValue = filteredData.reduce((acc, curr) => acc + curr.subtotal, 0);
  const totalQty = filteredData.reduce((acc, curr) => acc + curr.qty, 0);
  const totalAdjusted = filteredData.reduce((acc, curr) => acc + curr.adjustedQty, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Product Purchase Report</h2>
          <p className="text-sm text-slate-500 mt-1">Detailed log of product procurement and inventory costs</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
           <button 
             onClick={() => setShowFilters(!showFilters)}
             className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition border
               ${showFilters ? 'bg-primary-50 border-primary-200 text-primary' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
           >
             <Filter size={18} /> {showFilters ? 'Hide Filters' : 'Filters'}
           </button>
           <button className="flex-1 md:flex-none bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-dark transition shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
              <Printer size={18} /> <span>Print</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
               <Package size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Items Purchased</p>
               <h3 className="text-2xl font-black text-slate-900">{totalQty} Units</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
               <DollarSign size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Purchase Value</p>
               <h3 className="text-2xl font-black text-slate-900">{formatCurrency(totalPurchaseValue)}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
               <ClipboardCheck size={24} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stock Adjustments</p>
               <h3 className="text-2xl font-black text-slate-900">{totalAdjusted} Units</h3>
            </div>
         </div>
      </div>

      {showFilters && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 animate-slide-up">
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Calendar size={14} /> Date Range
              </label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
           </div>
           
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Package size={14} /> Search Product
              </label>
              <div className="relative">
                 <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="Name or SKU..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Truck size={14} /> Supplier
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Suppliers</option>
                 <option>Univer Suppliers</option>
                 <option>Fresh Produce Co</option>
                 <option>Ikea Business</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <MapPin size={14} /> Location
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
                 <option>Warehouse</option>
              </select>
           </div>

           <div className="flex items-end">
              <button 
                onClick={() => setSearchTerm('')}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition hover:bg-slate-50 rounded-xl border border-dashed border-slate-200"
              >
                 <RefreshCcw size={16} /> Reset
              </button>
           </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2.5 text-slate-500 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-success transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2.5 text-slate-500 hover:text-danger transition" title="Export PDF"><Download size={18} /></button>
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowColMenu(!showColMenu)}
                    className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition"
                  >
                     <Columns size={16} /> <span>Columns</span>
                  </button>
                  {showColMenu && (
                     <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl z-20 p-3 grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto animate-fade-in">
                        <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Visibility Settings</div>
                        {Object.keys(visibleColumns).map(col => (
                           <label key={col} className="flex items-center px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer group transition-colors">
                              <input 
                                 type="checkbox" 
                                 checked={visibleColumns[col as keyof typeof visibleColumns]} 
                                 onChange={() => toggleColumn(col as keyof typeof visibleColumns)}
                                 className="rounded border-slate-300 text-primary focus:ring-primary mr-3 w-4 h-4" 
                              />
                              <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
               <span className="text-slate-400">Rows:</span>
               <select className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-700">
                  <option>25</option>
                  <option>50</option>
                  <option>100</option>
               </select>
            </div>
         </div>

         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead>
                  <tr className="bg-slate-50/50">
                     {visibleColumns.product && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest sticky left-0 bg-slate-50 z-10">Product</th>}
                     {visibleColumns.sku && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">SKU</th>}
                     {visibleColumns.supplier && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">Supplier</th>}
                     {visibleColumns.refNo && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">Reference No</th>}
                     {visibleColumns.date && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">Date</th>}
                     {visibleColumns.qty && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-center">Quantity</th>}
                     {visibleColumns.adjustedQty && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-center">Adjusted</th>}
                     {visibleColumns.unitPrice && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-right">Unit Price</th>}
                     {visibleColumns.subtotal && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-right">Subtotal</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">Location</th>}
                     {visibleColumns.action && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-center sticky right-0 bg-slate-50 z-10">Action</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                     filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition group">
                           {visibleColumns.product && (
                              <td className="p-4 font-extrabold text-slate-900 sticky left-0 bg-white group-hover:bg-slate-50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                                 {item.product}
                              </td>
                           )}
                           {visibleColumns.sku && <td className="p-4 font-mono text-xs text-slate-400">{item.sku}</td>}
                           {visibleColumns.supplier && <td className="p-4 text-slate-600 font-medium">{item.supplier}</td>}
                           {visibleColumns.refNo && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-primary-50 text-primary rounded-md font-bold text-[10px] border border-primary-100 uppercase tracking-tighter">
                                    {item.refNo}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.date && <td className="p-4 text-slate-500">{item.date}</td>}
                           {visibleColumns.qty && (
                              <td className="p-4 text-center">
                                 <span className="font-black text-slate-900">{item.qty}</span>
                                 <span className="text-[10px] text-slate-400 ml-1 uppercase">{item.unit}</span>
                              </td>
                           )}
                           {visibleColumns.adjustedQty && (
                              <td className={`p-4 text-center font-bold ${item.adjustedQty < 0 ? 'text-red-500' : item.adjustedQty > 0 ? 'text-green-500' : 'text-slate-300'}`}>
                                 {item.adjustedQty !== 0 ? item.adjustedQty : '-'}
                              </td>
                           )}
                           {visibleColumns.unitPrice && <td className="p-4 text-right text-slate-600">{formatCurrency(item.unitPrice)}</td>}
                           {visibleColumns.subtotal && <td className="p-4 text-right font-black text-primary">{formatCurrency(item.subtotal)}</td>}
                           {visibleColumns.location && (
                              <td className="p-4">
                                 <div className="flex items-center gap-1.5 text-slate-500">
                                    <MapPin size={12} /> {item.location}
                                 </div>
                              </td>
                           )}
                           {visibleColumns.action && (
                              <td className="p-4 text-center sticky right-0 bg-white group-hover:bg-slate-50 z-10 border-l border-slate-100 shadow-[-2px_0_5px_rgba(0,0,0,0.02)]">
                                 <button className="p-1.5 text-primary hover:bg-primary-50 rounded-lg transition" title="View Detail">
                                    <Eye size={16} />
                                 </button>
                              </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={11} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <Package size={48} className="text-slate-100 mb-3" />
                              <p className="font-bold">No purchase data found</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td className="p-4 sticky left-0 bg-slate-900 z-10">TOTALS</td>
                     {visibleColumns.sku && <td></td>}
                     {visibleColumns.supplier && <td></td>}
                     {visibleColumns.refNo && <td></td>}
                     {visibleColumns.date && <td></td>}
                     {visibleColumns.qty && <td className="p-4 text-center">{totalQty} Units</td>}
                     {visibleColumns.adjustedQty && <td className="p-4 text-center">{totalAdjusted} Units</td>}
                     {visibleColumns.unitPrice && <td></td>}
                     {visibleColumns.subtotal && <td className="p-4 text-right text-lg text-primary-light tracking-tight">{formatCurrency(totalPurchaseValue)}</td>}
                     {visibleColumns.location && <td></td>}
                     {visibleColumns.action && <td className="sticky right-0 bg-slate-900 z-10"></td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-2xl">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               Showing <span className="text-slate-900">{filteredData.length}</span> entries
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={16} /></button>
               <button className="w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold bg-primary text-white">1</button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>
    </div>
  );
};
