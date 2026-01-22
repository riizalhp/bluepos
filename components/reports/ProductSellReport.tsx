
import React, { useState } from 'react';
import { 
  Search, Filter, FileText, FileSpreadsheet, 
  Download, Printer, Columns, ChevronLeft, ChevronRight, 
  Calendar, MapPin, User, Package, ShoppingBag, 
  RefreshCcw, Info, Tag, CreditCard, Eye, ArrowRight,
  TrendingUp, BarChart3, LayoutGrid, X, CheckCircle2
} from 'lucide-react';

type ViewMode = 'detailed' | 'detailed_purchase' | 'grouped_date' | 'by_category' | 'by_brand';

const MOCK_SELL_DATA = [
  {
    id: '1',
    product: 'Premium Coffee Beans',
    sku: 'CB-001',
    category: 'Merch',
    brand: 'Nescafe',
    customer: 'Cafe Artisan',
    contactId: 'CO0045',
    phone: '+62 812-345-678',
    email: 'hello@artisan.com',
    invoiceNo: 'INV-2023-501',
    date: '2023-10-25 14:30',
    qty: 5,
    unitPrice: 150000,
    purchasePrice: 110000,
    discount: 5000,
    tax: 15000,
    total: 760000,
    method: 'Bank Transfer',
    location: 'Main Branch'
  },
  {
    id: '2',
    product: 'Blueberry-Ginger Mojito',
    sku: 'BV-001',
    category: 'Beverage',
    brand: 'Generic',
    customer: 'Walk-in Customer',
    contactId: 'CO0001',
    phone: '-',
    email: '-',
    invoiceNo: 'INV-2023-502',
    date: '2023-10-25 15:10',
    qty: 2,
    unitPrice: 45000,
    purchasePrice: 12000,
    discount: 0,
    tax: 9000,
    total: 99000,
    method: 'Cash',
    location: 'Store 1'
  },
  {
    id: '3',
    product: 'Chicken Doner Pita',
    sku: 'FD-022',
    category: 'Food',
    brand: 'Generic',
    customer: 'John Doe',
    contactId: 'CO0012',
    phone: '+62 819-000-111',
    email: 'john@gmail.com',
    invoiceNo: 'INV-2023-503',
    date: '2023-10-25 15:45',
    qty: 1,
    unitPrice: 55000,
    purchasePrice: 22000,
    discount: 0,
    tax: 5500,
    total: 60500,
    method: 'Card',
    location: 'Main Branch'
  },
  {
    id: '4',
    product: 'Premium Coffee Beans',
    sku: 'CB-001',
    category: 'Merch',
    brand: 'Nescafe',
    customer: 'Hotel Mulia',
    contactId: 'CO0088',
    phone: '+62 21-555-000',
    email: 'procurement@mulia.com',
    invoiceNo: 'INV-2023-508',
    date: '2023-10-26 09:00',
    qty: 20,
    unitPrice: 145000,
    purchasePrice: 110000,
    discount: 100000,
    tax: 280000,
    total: 3080000,
    method: 'Bank Transfer',
    location: 'Warehouse'
  }
];

export const ProductSellReport: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('detailed');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [showColMenu, setShowColMenu] = useState(false);
  
  const [visibleColumns, setVisibleColumns] = useState({
    product: true,
    sku: true,
    customer: true,
    contactId: false,
    phone: false,
    email: false,
    invoiceNo: true,
    date: true,
    qty: true,
    unitPrice: true,
    discount: true,
    tax: true,
    priceIncTax: true,
    total: true,
    method: true,
    purchasePrice: true, // Only for specific detailed view
    margin: true        // Only for specific detailed view
  });

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const filteredData = MOCK_SELL_DATA.filter(item => 
    item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalQty = filteredData.reduce((acc, curr) => acc + curr.qty, 0);
  const totalOmzet = filteredData.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Product Sell Report</h2>
          <p className="text-sm text-slate-500 mt-1">Real-time analysis of sales volume and revenue per item</p>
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

      {/* 2. Filter Controls */}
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
                 <Package size={14} /> Product / SKU
              </label>
              <div className="relative">
                 <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="Search menu..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <User size={14} /> Customer
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Customers</option>
                 <option>Walk-in Customer</option>
                 <option>Cafe Artisan</option>
              </select>
           </div>

           <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                 <CreditCard size={14} /> Payment Method
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none">
                 <option>All Methods</option>
                 <option>Cash</option>
                 <option>Debit Card</option>
                 <option>Bank Transfer</option>
              </select>
           </div>

           <div className="flex items-end">
              <button 
                onClick={() => {setSearchTerm('');}}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition hover:bg-slate-50 rounded-xl border border-dashed border-slate-200"
              >
                 <RefreshCcw size={16} /> Clear Filters
              </button>
           </div>
        </div>
      )}

      {/* 3. View Mode Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide bg-slate-100 p-1.5 rounded-2xl w-fit border border-slate-200/50">
          <button 
            onClick={() => setViewMode('detailed')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap
              ${viewMode === 'detailed' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <LayoutGrid size={16} /> Detailed
          </button>
          <button 
            onClick={() => setViewMode('detailed_purchase')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap
              ${viewMode === 'detailed_purchase' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <TrendingUp size={16} /> Detailed (With Purchase)
          </button>
          <button 
            onClick={() => setViewMode('grouped_date')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap
              ${viewMode === 'grouped_date' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Calendar size={16} /> Grouped (By Date)
          </button>
          <button 
            onClick={() => setViewMode('by_category')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap
              ${viewMode === 'by_category' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Tag size={16} /> By Category
          </button>
          <button 
            onClick={() => setViewMode('by_brand')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap
              ${viewMode === 'by_brand' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <CheckCircle2 size={16} /> By Brand
          </button>
      </div>

      {/* 4. Data Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
         {/* Toolbar */}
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
                     <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto animate-fade-in">
                        <div className="px-2 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Display Columns</div>
                        {Object.keys(visibleColumns).map(col => (
                           <label key={col} className="flex items-center px-3 py-2 hover:bg-slate-50 rounded-xl cursor-pointer group transition-colors">
                              <input 
                                 type="checkbox" 
                                 checked={visibleColumns[col as keyof typeof visibleColumns]} 
                                 onChange={() => toggleColumn(col as keyof typeof visibleColumns)}
                                 className="rounded-md border-slate-300 text-primary focus:ring-primary mr-3 w-4 h-4" 
                              />
                              <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 capitalize">{col.replace(/([A-Z])/g, ' $1').trim()}</span>
                           </label>
                        ))}
                     </div>
                  )}
               </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold">
               <span className="text-slate-400">Rows per page:</span>
               <select className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-slate-700 shadow-sm focus:ring-primary outline-none">
                  <option>25</option>
                  <option>50</option>
                  <option>100</option>
               </select>
            </div>
         </div>

         {/* Table Content */}
         <div className="overflow-x-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead>
                  <tr className="bg-slate-50/50">
                     {/* Identity Headers */}
                     <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest sticky left-0 bg-slate-50 z-10">Product</th>
                     {visibleColumns.sku && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest">SKU</th>}
                     
                     <th colSpan={visibleColumns.contactId || visibleColumns.phone || visibleColumns.email ? 4 : 1} className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest bg-slate-100/30 text-center border-x border-slate-200/50">
                        Customer Trace
                     </th>

                     <th colSpan={2} className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest text-center border-r border-slate-200/50">
                        Transaction
                     </th>

                     <th colSpan={viewMode === 'detailed_purchase' ? 7 : 5} className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest bg-blue-50/20 text-center">
                        Sales & Revenue
                     </th>

                     {visibleColumns.method && <th className="p-4 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400 tracking-widest text-center">Payment</th>}
                  </tr>
                  <tr className="bg-white text-slate-800">
                     {/* Identity Row 2 */}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold sticky left-0 bg-white z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">Name</th>
                     {visibleColumns.sku && <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-slate-400 tracking-tighter">Code</th>}

                     {/* Customer */}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold border-l border-slate-200/50">Customer</th>
                     {visibleColumns.contactId && <th className="p-4 border-b border-slate-100 text-xs font-extrabold">ID</th>}
                     {visibleColumns.phone && <th className="p-4 border-b border-slate-100 text-xs font-extrabold">Phone</th>}
                     {visibleColumns.email && <th className="p-4 border-b border-slate-100 text-xs font-extrabold border-r border-slate-200/50">Email</th>}

                     {/* Transaction */}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold border-l border-slate-200/50">Invoice</th>
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold border-r border-slate-200/50">Date</th>

                     {/* Sales */}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-center bg-blue-50/5">Qty</th>
                     {viewMode === 'detailed_purchase' && <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/5">Purchase</th>}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/5">Price (Exc)</th>
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/5">Disc.</th>
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/5">Tax</th>
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/5">Price (Inc)</th>
                     {viewMode === 'detailed_purchase' && <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-green-50 text-green-700">Margin</th>}
                     <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-right bg-blue-50/10">Total</th>

                     {/* Payment */}
                     {visibleColumns.method && <th className="p-4 border-b border-slate-100 text-xs font-extrabold text-center">Method</th>}
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredData.length > 0 ? (
                     filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition group">
                           {/* Identity Cells */}
                           <td className="p-4 font-black text-slate-900 sticky left-0 bg-white group-hover:bg-slate-50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                              {item.product}
                           </td>
                           {visibleColumns.sku && <td className="p-4 font-mono text-xs text-slate-400">{item.sku}</td>}

                           {/* Customer Cells */}
                           <td className="p-4 font-bold text-slate-700 border-l border-slate-100/50">{item.customer}</td>
                           {visibleColumns.contactId && <td className="p-4 text-slate-500 font-mono text-xs">{item.contactId}</td>}
                           {visibleColumns.phone && <td className="p-4 text-slate-500 text-xs">{item.phone}</td>}
                           {visibleColumns.email && <td className="p-4 text-slate-500 text-xs">{item.email}</td>}

                           {/* Transaction Cells */}
                           <td className="p-4">
                              <span className="px-2 py-1 bg-primary-50 text-primary rounded-md font-extrabold text-[10px] border border-primary-100 tracking-tighter">
                                 {item.invoiceNo}
                              </span>
                           </td>
                           <td className="p-4 text-slate-400 text-xs">{item.date}</td>

                           {/* Sales Cells */}
                           <td className="p-4 text-center">
                              <span className="font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">{item.qty}</span>
                           </td>
                           {viewMode === 'detailed_purchase' && <td className="p-4 text-right text-slate-400 italic">{formatCurrency(item.purchasePrice)}</td>}
                           <td className="p-4 text-right text-slate-600">{formatCurrency(item.unitPrice)}</td>
                           <td className="p-4 text-right text-red-500 font-medium">-{formatCurrency(item.discount)}</td>
                           <td className="p-4 text-right text-slate-500">{formatCurrency(item.tax)}</td>
                           <td className="p-4 text-right text-slate-900 font-medium">{formatCurrency(item.unitPrice - item.discount + item.tax)}</td>
                           {viewMode === 'detailed_purchase' && (
                             <td className="p-4 text-right font-black text-green-600 bg-green-50/30">
                                {formatCurrency((item.unitPrice - item.discount) - item.purchasePrice)}
                             </td>
                           )}
                           <td className="p-4 text-right font-black text-primary bg-blue-50/10">{formatCurrency(item.total)}</td>

                           {/* Payment Cell */}
                           {visibleColumns.method && (
                             <td className="p-4 text-center">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-full uppercase tracking-tighter">
                                   <CreditCard size={10} /> {item.method}
                                </span>
                             </td>
                           )}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td colSpan={18} className="p-20 text-center text-slate-400">
                           <div className="flex flex-col items-center justify-center">
                              <ShoppingBag size={48} className="text-slate-100 mb-3" />
                              <p className="font-extrabold text-lg text-slate-600">No Sales Data Found</p>
                              <p className="text-xs">Adjust your date range or filters to see results</p>
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
               
               {/* Summary Footer */}
               <tfoot className="bg-slate-900 text-white font-bold text-sm">
                  <tr>
                     <td className="p-5 sticky left-0 bg-slate-900 z-10 uppercase tracking-widest text-xs">Page Totals</td>
                     {visibleColumns.sku && <td></td>}
                     {/* Customer Trace Group */}
                     <td colSpan={visibleColumns.contactId || visibleColumns.phone || visibleColumns.email ? 4 : 1}></td>
                     {/* Transaction Trace Group */}
                     <td colSpan={2}></td>
                     {/* Values */}
                     <td className="p-4 text-center border-l border-white/10">{totalQty} Units</td>
                     {viewMode === 'detailed_purchase' && <td></td>}
                     <td></td>
                     <td></td>
                     <td></td>
                     <td></td>
                     {viewMode === 'detailed_purchase' && <td className="p-4 text-right text-green-300">{formatCurrency(filteredData.reduce((acc, curr) => acc + ((curr.unitPrice - curr.discount) - curr.purchasePrice) * curr.qty, 0))}</td>}
                     <td className="p-4 text-right text-xl text-primary-light tracking-tight">{formatCurrency(totalOmzet)}</td>
                     {visibleColumns.method && <td></td>}
                  </tr>
               </tfoot>
            </table>
         </div>

         {/* Pagination */}
         <div className="p-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-b-3xl shadow-inner">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Reporting <span className="text-slate-900">{filteredData.length}</span> individual line items
            </div>
            <div className="flex items-center gap-2">
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronLeft size={20} /></button>
               <button className="w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black bg-primary text-white shadow-xl shadow-primary/25 transform scale-110">1</button>
               <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition bg-white text-slate-400"><ChevronRight size={20} /></button>
            </div>
         </div>
      </div>

      {/* Audit & Insights Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-primary-gradient p-6 rounded-3xl text-white shadow-xl shadow-primary/10">
            <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-100 mb-4 flex items-center gap-2">
               <TrendingUp size={16} /> Volume Analytics
            </h4>
            <p className="text-sm text-blue-50 leading-relaxed mb-4">
               Monitoring sales at a product level helps identify <strong>inventory velocity</strong>. High volume items with low margins should be checked against <strong>operational efficiency</strong>.
            </p>
            <button className="text-xs font-bold bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-xl backdrop-blur-md border border-white/10 flex items-center gap-2">
               View Trending Products <ArrowRight size={14} />
            </button>
         </div>

         <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
               <Info size={18} className="text-primary" /> Report Logic
            </h4>
            <div className="space-y-3">
               <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500"><strong>Price Inc. Tax</strong> calculation: (Unit Price - Discount) + Tax.</p>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-500"><strong>Margin</strong> is estimated using the cost recorded at the time of purchase vs. actual selling price after item discounts.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
