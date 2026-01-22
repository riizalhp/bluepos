
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, Package, ArrowRight,
  RefreshCcw, Info, Tag, Truck, ShoppingCart, X
} from 'lucide-react';

const MOCK_ITEMS_DATA = [
  {
    id: '1',
    product: 'Premium Coffee Beans',
    sku: 'CB-001',
    description: 'Arabica Medium Roast',
    purchaseDate: '2023-10-15',
    purchaseRef: 'PO-2023-088',
    supplier: 'Univer Suppliers',
    purchasePrice: 120000,
    sellDate: '2023-10-25',
    saleRef: 'INV-2023-501',
    customer: 'Cafe Artisan',
    location: 'Main Branch',
    qty: 5,
    sellingPrice: 150000,
    subtotal: 750000
  },
  {
    id: '2',
    product: 'Blueberry-Ginger Mojito',
    sku: 'BV-001',
    description: 'Signature Summer Drink',
    purchaseDate: '2023-10-18',
    purchaseRef: 'PO-2023-092',
    supplier: 'Fresh Produce Co',
    purchasePrice: 15000,
    sellDate: '2023-10-25',
    saleRef: 'INV-2023-502',
    customer: 'Walk-in Customer',
    location: 'Store 1',
    qty: 2,
    sellingPrice: 45000,
    subtotal: 90000
  },
  {
    id: '3',
    product: 'Chicken Doner Pita',
    sku: 'FD-022',
    description: 'Standard Portion',
    purchaseDate: '2023-10-20',
    purchaseRef: 'PO-2023-101',
    supplier: 'Meat Town',
    purchasePrice: 25000,
    sellDate: '2023-10-25',
    saleRef: 'INV-2023-503',
    customer: 'John Doe',
    location: 'Main Branch',
    qty: 1,
    sellingPrice: 55000,
    subtotal: 55000
  },
  {
    id: '4',
    product: 'Premium Coffee Beans',
    sku: 'CB-001',
    description: 'Arabica Medium Roast',
    purchaseDate: '2023-10-15',
    purchaseRef: 'PO-2023-088',
    supplier: 'Univer Suppliers',
    purchasePrice: 120000,
    sellDate: '2023-10-26',
    saleRef: 'INV-2023-508',
    customer: 'Hotel Mulia',
    location: 'Warehouse',
    qty: 20,
    sellingPrice: 145000,
    subtotal: 2900000
  }
];

export const ItemsReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [visibleColumns, setVisibleColumns] = useState({
    product: true,
    sku: true,
    description: false,
    purchaseDate: true,
    purchaseRef: true,
    supplier: true,
    purchasePrice: true,
    sellDate: true,
    saleRef: true,
    customer: true,
    location: true,
    qty: true,
    sellingPrice: true,
    subtotal: true
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredData = MOCK_ITEMS_DATA.filter(item => 
    item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.purchaseRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.saleRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPurchaseValue = filteredData.reduce((acc, curr) => acc + (curr.purchasePrice * curr.qty), 0);
  const totalSaleValue = filteredData.reduce((acc, curr) => acc + curr.subtotal, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Items Report</h2>
          <p className="text-sm text-slate-500 mt-1">Audit-level trace from Purchase to Sale</p>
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
              <Printer size={18} /> Print
           </button>
        </div>
      </div>

      {/* Filter Section */}
      {showFilters && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 animate-slide-up">
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Calendar size={14} /> Date Range
              </label>
              <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
           </div>
           
           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Package size={14} /> Product / SKU
              </label>
              <div className="relative">
                 <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="Search item..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <Truck size={14} /> Supplier
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Suppliers</option>
                 <option>Univer Suppliers</option>
                 <option>Fresh Produce Co</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <User size={14} /> Customer
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Customers</option>
                 <option>Walk-in Customer</option>
                 <option>Cafe Artisan</option>
              </select>
           </div>

           <div className="flex items-end">
              <button 
                onClick={() => {setSearchTerm('');}}
                className="w-full flex items-center justify-center gap-2 py-2 text-sm font-bold text-slate-400 hover:text-slate-600 transition hover:bg-slate-50 rounded-xl"
              >
                 <RefreshCcw size={16} /> Reset
              </button>
           </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
         {/* Table Toolbar */}
         <div className="p-4 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
            <div className="flex flex-wrap items-center gap-2">
               <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="p-2 text-slate-500 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-success transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-danger transition" title="Export PDF"><Download size={18} /></button>
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowColMenu(!showColMenu)}
                    className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm"
                  >
                     <Columns size={16} /> <span>Columns</span>
                  </button>
                  {showColMenu && (
                     <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto animate-fade-in">
                        <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Visibility Settings</div>
                        {Object.keys(visibleColumns).map(col => (
                           <label key={col} className="flex items-center px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer group transition-colors">
                              <input 
                                 type="checkbox" 
                                 checked={visibleColumns[col as keyof typeof visibleColumns]} 
                                 onChange={() => toggleColumn(col as keyof typeof visibleColumns)}
                                 className="rounded border-slate-300 text-primary focus:ring-primary mr-3" 
                              />
                              <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
               <span className="text-slate-400">Showing</span>
               <select className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-700">
                  <option>25</option>
                  <option>50</option>
                  <option>100</option>
               </select>
               <span className="text-slate-400">entries</span>
            </div>
         </div>

         {/* Table Content */}
         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead>
                  <tr className="bg-slate-50/50">
                     {/* Identity Headers */}
                     <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest sticky left-0 bg-slate-50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">Product Information</th>
                     {visibleColumns.sku && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">SKU</th>}
                     {visibleColumns.description && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-extrabold text-slate-400 tracking-widest">Description</th>}
                     
                     {/* Purchase Headers */}
                     <th colSpan={4} className="p-4 border-b border-slate-100 text-center bg-purple-50/30 text-[10px] uppercase font-black text-purple-400 tracking-tighter border-x border-purple-100/50">
                        Purchase Trace (Source)
                     </th>

                     {/* Sale Headers */}
                     <th colSpan={7} className="p-4 border-b border-slate-100 text-center bg-blue-50/30 text-[10px] uppercase font-black text-blue-400 tracking-tighter">
                        Sale Trace (Destination)
                     </th>
                  </tr>
                  <tr className="bg-white">
                     {/* Identity */}
                     <th className="p-4 border-b border-slate-100 text-xs font-bold text-slate-700 sticky left-0 bg-white z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">Product</th>
                     {visibleColumns.sku && <th className="p-4 border-b border-slate-100 text-xs font-bold text-slate-700"></th>}
                     {visibleColumns.description && <th className="p-4 border-b border-slate-100 text-xs font-bold text-slate-700"></th>}

                     {/* Purchase */}
                     {visibleColumns.purchaseDate && <th className="p-4 border-b border-slate-100 text-xs font-bold text-purple-700 bg-purple-50/10 border-l border-purple-100/50">Date</th>}
                     {visibleColumns.purchaseRef && <th className="p-4 border-b border-slate-100 text-xs font-bold text-purple-700 bg-purple-50/10">Reference</th>}
                     {visibleColumns.supplier && <th className="p-4 border-b border-slate-100 text-xs font-bold text-purple-700 bg-purple-50/10">Supplier</th>}
                     {visibleColumns.purchasePrice && <th className="p-4 border-b border-slate-100 text-xs font-bold text-purple-700 bg-purple-50/10 text-right border-r border-purple-100/50">Unit Cost</th>}

                     {/* Sale */}
                     {visibleColumns.sellDate && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10">Date</th>}
                     {visibleColumns.saleRef && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10">Invoice</th>}
                     {visibleColumns.customer && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10">Customer</th>}
                     {visibleColumns.location && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10">Location</th>}
                     {visibleColumns.qty && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10 text-center">Qty Sold</th>}
                     {visibleColumns.sellingPrice && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10 text-right">Unit Price</th>}
                     {visibleColumns.subtotal && <th className="p-4 border-b border-slate-100 text-xs font-bold text-blue-700 bg-blue-50/10 text-right">Total Sale</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                     filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition group">
                           {/* Identity */}
                           <td className="p-4 font-extrabold text-slate-900 sticky left-0 bg-white group-hover:bg-slate-50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                              {item.product}
                           </td>
                           {visibleColumns.sku && <td className="p-4 font-mono text-xs text-slate-400">{item.sku}</td>}
                           {visibleColumns.description && <td className="p-4 text-slate-500 max-w-xs truncate">{item.description}</td>}

                           {/* Purchase */}
                           {visibleColumns.purchaseDate && <td className="p-4 text-slate-500 border-l border-purple-100/30 italic">{item.purchaseDate}</td>}
                           {visibleColumns.purchaseRef && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-md font-bold text-[10px] border border-purple-100 uppercase tracking-tighter">
                                    {item.purchaseRef}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.supplier && <td className="p-4 text-slate-600 font-medium">{item.supplier}</td>}
                           {visibleColumns.purchasePrice && <td className="p-4 text-right text-slate-500 border-r border-purple-100/30">{formatCurrency(item.purchasePrice)}</td>}

                           {/* Sale */}
                           {visibleColumns.sellDate && <td className="p-4 text-slate-500 italic">{item.sellDate}</td>}
                           {visibleColumns.saleRef && (
                              <td className="p-4">
                                 <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md font-bold text-[10px] border border-blue-100 uppercase tracking-tighter">
                                    {item.saleRef}
                                 </span>
                              </td>
                           )}
                           {visibleColumns.customer && <td className="p-4 text-slate-600 font-medium">{item.customer}</td>}
                           {visibleColumns.location && (
                             <td className="p-4">
                                <div className="flex items-center gap-1.5 text-slate-500">
                                   <MapPin size={12} /> {item.location}
                                </div>
                             </td>
                           )}
                           {visibleColumns.qty && (
                             <td className="p-4 text-center">
                                <span className="font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">{item.qty}</span>
                             </td>
                           )}
                           {visibleColumns.sellingPrice && <td className="p-4 text-right text-slate-600">{formatCurrency(item.sellingPrice)}</td>}
                           {visibleColumns.subtotal && <td className="p-4 text-right font-black text-primary">{formatCurrency(item.subtotal)}</td>}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={14} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <Package size={48} className="text-slate-100 mb-3" />
                              <p className="font-bold">No items found matching your search</p>
                              <p className="text-xs">Try adjusting your filters or search keywords</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer */}
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td className="p-4 sticky left-0 bg-slate-900 z-10">TOTAL REPORT VALUE</td>
                     {visibleColumns.sku && <td></td>}
                     {visibleColumns.description && <td></td>}
                     {visibleColumns.purchaseDate && <td className="border-l border-white/10"></td>}
                     {visibleColumns.purchaseRef && <td></td>}
                     {visibleColumns.supplier && <td></td>}
                     {visibleColumns.purchasePrice && <td className="p-4 text-right border-r border-white/10">{formatCurrency(totalPurchaseValue)}</td>}
                     {visibleColumns.sellDate && <td></td>}
                     {visibleColumns.saleRef && <td></td>}
                     {visibleColumns.customer && <td></td>}
                     {visibleColumns.location && <td></td>}
                     {visibleColumns.qty && <td className="p-4 text-center">{filteredData.reduce((acc, curr) => acc + curr.qty, 0)} Units</td>}
                     {visibleColumns.sellingPrice && <td></td>}
                     {visibleColumns.subtotal && <td className="p-4 text-right text-lg text-primary-light tracking-tight">{formatCurrency(totalSaleValue)}</td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-2xl">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               Showing <span className="text-slate-900">{filteredData.length}</span> entries
            </div>
            <div className="flex items-center gap-1">
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={16} /></button>
               <button className="w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold bg-primary text-white shadow-md shadow-primary/20">1</button>
               <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={16} /></button>
            </div>
         </div>
      </div>

      {/* Helpful Legend */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
         <h4 className="font-extrabold text-slate-800 flex items-center gap-2 mb-4">
            <Info size={18} className="text-primary" /> How to use this report
         </h4>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide">
                  <RefreshCcw size={14} className="text-primary" /> Stock Audit
               </div>
               <p className="text-xs text-slate-500 leading-relaxed">Check if total quantity purchased matches total quantity sold plus current warehouse stock.</p>
            </div>
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide">
                  <Tag size={14} className="text-success" /> Margin Check
               </div>
               <p className="text-xs text-slate-500 leading-relaxed">Compare <strong>Unit Cost</strong> vs <strong>Unit Price</strong> on specific transactions to monitor profitability drift.</p>
            </div>
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide">
                  <MapPin size={14} className="text-danger" /> Tracing
               </div>
               <p className="text-xs text-slate-500 leading-relaxed">Perfect for food safety tracing. See exactly which supplier provided the batch for a specific customer invoice.</p>
            </div>
         </div>
      </div>

    </div>
  );
};
