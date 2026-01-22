
import React, { useState, useEffect } from 'react';
import { 
  Save, Printer, User, MapPin, Calendar, FileText, 
  Search, Plus, Trash2, X, ChevronDown, Package, Info, 
  Tag, Percent, DollarSign, ArrowRight, CheckCircle2, ShoppingCart
} from 'lucide-react';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput, RupiahInput } from '../settings/Shared';
import { MOCK_CUSTOMERS, MOCK_PRODUCTS } from '../../constants';

interface AddQuotationProps {
  onCancel?: () => void;
}

export const AddQuotation: React.FC<AddQuotationProps> = ({ onCancel }) => {
  const [items, setItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [validityDate, setValidityDate] = useState('');
  const [taxRate, setTaxRate] = useState(11); // Standard 11%

  // Calculations
  const subtotal = items.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const grandTotal = subtotal + taxAmount;

  const handleProductSelect = (product: any) => {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
       setItems(items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
       setItems([...items, { ...product, qty: 1 }]);
    }
    setSearchTerm('');
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    setItems(items.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  };

  const searchResults = searchTerm.length > 1 
    ? MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];

  return (
    <div className="space-y-8 animate-fade-in pb-32 max-w-[1400px] mx-auto">
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
             <h2 className="text-3xl font-black text-slate-900 tracking-tight">Create Quotation</h2>
             <p className="text-sm text-slate-500 font-medium">Issue a non-binding price estimate to your potential client</p>
          </div>
          <div className="flex gap-3">
             <button onClick={onCancel} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition shadow-sm active:scale-95">Discard</button>
             <button className="px-8 py-2.5 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition flex items-center gap-2 active:scale-95">
                <Save size={18} /> Save Quotation
             </button>
          </div>
       </div>

       <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Main Form Area */}
          <div className="xl:col-span-8 space-y-8">
             
             {/* Section 1: Parties & Dates */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 border-b border-slate-50 pb-4 mb-8">
                   <div className="p-2.5 rounded-2xl bg-blue-50 text-primary shadow-sm border border-blue-100">
                      <User size={20} />
                   </div>
                   <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Client & Terms</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <InputGroup label="Select Customer" required helpText="Recipient of the quotation">
                      <div className="flex gap-2">
                         <div className="relative flex-1 group">
                            <SelectInput 
                               className="pl-11" 
                               value={selectedCustomer}
                               onChange={(e: any) => setSelectedCustomer(e.target.value)}
                            >
                               <option value="">Search Customer...</option>
                               {MOCK_CUSTOMERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </SelectInput>
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                         </div>
                         <button className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition border border-blue-100 shadow-sm"><Plus size={20}/></button>
                      </div>
                   </InputGroup>
                   <InputGroup label="Validity Date" required helpText="Expiry date of this price offer">
                      <div className="relative group">
                         <TextInput 
                            type="date" 
                            className="pl-11"
                            value={validityDate}
                            onChange={(e: any) => setValidityDate(e.target.value)}
                         />
                         <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                      </div>
                   </InputGroup>
                   <div className="md:col-span-2">
                      <InputGroup label="Business Location">
                         <div className="relative group">
                            <SelectInput className="pl-11">
                               <option>Main HQ (Sudirman Branch)</option>
                               <option>Warehouse A</option>
                            </SelectInput>
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                         </div>
                      </InputGroup>
                   </div>
                </div>
             </div>

             {/* Section 2: Items Selection */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-4">
                   <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-orange-50 text-orange-600 shadow-sm border border-orange-100">
                         <ShoppingCart size={20} />
                      </div>
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Offered Items</h3>
                   </div>
                   
                   <div className="relative w-full max-w-xs group">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search menu or scan..." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      {/* Search Results Dropdown */}
                      {searchResults.length > 0 && (
                         <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 z-30 max-h-60 overflow-y-auto overflow-x-hidden p-1.5 custom-scrollbar">
                            {searchResults.map(p => (
                               <button 
                                 key={p.id} 
                                 onClick={() => handleProductSelect(p)}
                                 className="w-full flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl transition-all group"
                               >
                                  <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                                  <div className="text-left flex-1">
                                     <p className="text-xs font-black text-slate-800 leading-tight">{p.name}</p>
                                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">SKU: {p.sku}</p>
                                  </div>
                                  <span className="text-[10px] font-black text-primary">Rp {p.price.toLocaleString()}</span>
                               </button>
                            ))}
                         </div>
                      )}
                   </div>
                </div>

                <div className="space-y-4">
                   {items.length === 0 ? (
                      <div className="py-20 flex flex-col items-center justify-center text-slate-300 opacity-40">
                         <div className="p-8 bg-slate-100 rounded-full mb-6">
                            <Package size={80} strokeWidth={1} />
                         </div>
                         <p className="text-sm font-black uppercase tracking-[0.2em]">No Items Selected</p>
                         <p className="text-[10px] font-bold mt-2">Use the search box above to add products</p>
                      </div>
                   ) : (
                      <div className="overflow-x-auto border border-slate-100 rounded-[2rem] overflow-hidden">
                         <table className="w-full text-left border-collapse whitespace-nowrap">
                            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                               <tr>
                                  <th className="p-5 pl-8">#</th>
                                  <th className="p-5">Product Name</th>
                                  <th className="p-5 text-center">Qty</th>
                                  <th className="p-5 text-right">Unit Price</th>
                                  <th className="p-5 text-right">Subtotal</th>
                                  <th className="p-5 text-center pr-8"></th>
                               </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-sm font-bold text-slate-700">
                               {items.map((item, idx) => (
                                  <tr key={item.id} className="hover:bg-slate-50/50 transition">
                                     <td className="p-5 pl-8 text-slate-300">{idx + 1}</td>
                                     <td className="p-5">
                                        <div className="flex items-center gap-3">
                                           <img src={item.image} className="w-10 h-10 rounded-xl object-cover" />
                                           <div>
                                              <p className="text-slate-900 leading-tight">{item.name}</p>
                                              <p className="text-[9px] text-slate-400 uppercase tracking-tighter">SKU: {item.sku}</p>
                                           </div>
                                        </div>
                                     </td>
                                     <td className="p-5">
                                        <div className="flex items-center justify-center">
                                           <input 
                                             type="number" 
                                             className="w-16 bg-white border border-slate-200 rounded-xl px-2 py-2 text-center text-sm font-black focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                                             value={item.qty}
                                             onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                                           />
                                        </div>
                                     </td>
                                     <td className="p-5 text-right">Rp {item.price.toLocaleString()}</td>
                                     <td className="p-5 text-right font-black text-slate-900 tracking-tight">Rp {(item.price * item.qty).toLocaleString()}</td>
                                     <td className="p-5 text-center pr-8">
                                        <button onClick={() => removeItem(item.id)} className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition active:scale-90"><Trash2 size={18}/></button>
                                     </td>
                                  </tr>
                               ))}
                            </tbody>
                         </table>
                      </div>
                   )}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-50">
                   <InputGroup label="Terms & Conditions (Optional)">
                      <TextAreaInput rows={4} placeholder="E.g. Price is inclusive of VAT, delivery within 3 days after payment..." />
                   </InputGroup>
                </div>
             </div>
          </div>

          {/* Right Sidebar Summary */}
          <div className="xl:col-span-4">
             <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden flex flex-col h-full min-h-[500px] sticky top-24 border border-white/5">
                <div className="absolute right-0 top-0 w-40 h-40 bg-primary/20 rounded-bl-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                <div className="relative z-10 flex flex-col h-full">
                   <div className="flex items-center gap-3 border-b border-white/10 pb-6 mb-10">
                      <div className="p-3 bg-white/10 rounded-2xl shadow-inner border border-white/5">
                         <FileText size={22} className="text-primary-light" />
                      </div>
                      <div>
                         <h3 className="text-sm font-black uppercase tracking-widest text-white">Summary</h3>
                         <p className="text-[9px] text-blue-200/50 font-bold uppercase tracking-widest">Quotation Totals</p>
                      </div>
                   </div>

                   <div className="space-y-6 flex-1">
                      <div className="space-y-4">
                         <div className="flex justify-between items-center">
                            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Net Subtotal</span>
                            <span className="font-bold text-lg">Rp {subtotal.toLocaleString()}</span>
                         </div>
                         <div className="flex justify-between items-center py-4 border-y border-white/5">
                            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Tax (PPN 11%)</span>
                            <span className="font-bold text-lg">Rp {taxAmount.toLocaleString()}</span>
                         </div>
                      </div>

                      <div className="pt-6">
                         <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em] mb-2">Grand Total Offer</p>
                         <p className="text-5xl font-black text-white tracking-tighter">Rp {grandTotal.toLocaleString()}</p>
                         <p className="text-[10px] text-blue-200/40 font-bold mt-2 uppercase">Amount to be invoiced upon acceptance</p>
                      </div>
                   </div>

                   <div className="pt-10 space-y-4">
                      <button className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/40 hover:bg-primary-dark transition-all active:scale-95 flex items-center justify-center gap-3 group">
                         <Save size={20} /> Commit Changes
                         <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button className="w-full py-5 bg-white/10 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all flex items-center justify-center gap-3 active:scale-95">
                         <Printer size={20} /> Save & Print Preview
                      </button>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};
