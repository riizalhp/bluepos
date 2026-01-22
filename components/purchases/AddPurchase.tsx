import React, { useState } from 'react';
import { 
  Truck, Plus, Search, Trash2, Calendar, UploadCloud, Save, X, Info, CreditCard, ChevronDown,
  // Added DollarSign to fix "Cannot find name 'DollarSign'" error
  DollarSign
} from 'lucide-react';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput } from '../settings/Shared';

// Added SectionHeader component to fix "Cannot find name 'SectionHeader'" error
const SectionHeader = ({ title, icon: Icon, colorClass = "text-primary" }: any) => (
  <div className="flex items-center gap-3 border-b border-slate-100 pb-3 mb-6">
    <div className={`p-2 rounded-xl bg-slate-50 ${colorClass}`}>
       <Icon size={18} />
    </div>
    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">{title}</h3>
  </div>
);

export const AddPurchase: React.FC = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Coffee Beans', qty: 10, cost: 120000, discount: 0, tax: 0, margin: 25 },
  ]);

  const addProduct = () => {
    const newId = products.length + 1;
    setProducts([...products, { id: newId, name: '', qty: 1, cost: 0, discount: 0, tax: 0, margin: 0 }]);
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const calculateLineTotal = (item: any) => {
    const discountedCost = item.cost - (item.cost * (item.discount / 100));
    return discountedCost * item.qty;
  };

  const netTotal = products.reduce((sum, item) => sum + calculateLineTotal(item), 0);

  return (
    <div className="space-y-8 animate-fade-in pb-24 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Add Purchase</h2>
      </div>

      {/* 1. General Information */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
         <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 flex items-center gap-3 border-b border-slate-50 pb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Info size={18}/></div>
            General Information
         </h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <InputGroup label="Supplier" required>
               <div className="flex gap-2">
                  <SelectInput className="flex-1">
                     <option value="">Select Supplier</option>
                     <option value="1">Univer Suppliers</option>
                  </SelectInput>
                  <button className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition shadow-sm border border-blue-100"><Plus size={20}/></button>
               </div>
            </InputGroup>
            <InputGroup label="Reference No">
               <TextInput placeholder="Auto-generated if blank" />
            </InputGroup>
            <InputGroup label="Purchase Date" required>
               <div className="relative">
                  <TextInput type="datetime-local" className="pl-11" />
                  <Calendar className="absolute left-4 top-3.5 text-slate-400" size={18} />
               </div>
            </InputGroup>
            <InputGroup label="Purchase Status" required>
               <SelectInput>
                  <option value="received">Received</option>
                  <option value="pending">Pending</option>
               </SelectInput>
            </InputGroup>
            <InputGroup label="Business Location" required>
               <SelectInput>
                  <option value="1">Main Branch</option>
               </SelectInput>
            </InputGroup>
            <InputGroup label="Attach Document">
               <label className="flex items-center gap-4 w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl cursor-pointer hover:bg-white transition shadow-sm">
                  <UploadCloud size={18} className="text-slate-400" />
                  <span className="text-sm font-bold text-slate-400 truncate">Choose file...</span>
                  <input type="file" className="hidden" />
               </label>
            </InputGroup>
         </div>
      </div>

      {/* 2. Product Table */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
         <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
               <div className="p-2 bg-orange-50 text-orange-600 rounded-xl"><Truck size={18}/></div>
               Purchase Items
            </h3>
            <div className="relative w-full sm:w-96">
               <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
               <TextInput className="pl-11" placeholder="Search Product / SKU / Barcode" />
            </div>
         </div>

         <div className="overflow-x-auto border border-slate-100 rounded-[2rem] mb-6">
            <table className="w-full text-left border-collapse min-w-[1000px]">
               <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                  <tr>
                     <th className="p-5 w-10 text-center">#</th>
                     <th className="p-5 w-64">Product Name</th>
                     <th className="p-5 w-32 text-center">Qty</th>
                     <th className="p-5 w-40 text-right">Unit Cost (Exc)</th>
                     <th className="p-5 w-24 text-center">Disc. %</th>
                     <th className="p-5 w-40 text-right">Subtotal</th>
                     <th className="p-5 w-24 text-center">Margin %</th>
                     <th className="p-5 w-40 text-right">Selling Price</th>
                     <th className="p-5 text-center w-10"><Trash2 size={16}/></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {products.map((item, idx) => (
                     <tr key={item.id} className="hover:bg-slate-50/50 transition">
                        <td className="p-5 text-center font-bold text-slate-400">{idx + 1}</td>
                        <td className="p-5">
                           <span className="font-bold text-slate-800 block">{item.name || "Unknown Product"}</span>
                           <span className="text-[10px] text-slate-400 font-black uppercase">Stock: 45 Pc(s)</span>
                        </td>
                        <td className="p-5">
                           <NumberInput className="text-center h-10 px-3 py-1" value={item.qty} />
                        </td>
                        <td className="p-5">
                           <NumberInput className="text-right h-10 px-3 py-1" value={item.cost} />
                        </td>
                        <td className="p-5">
                           <NumberInput className="text-center h-10 px-3 py-1" value={item.discount} />
                        </td>
                        <td className="p-5 text-right font-black text-slate-900">
                           {calculateLineTotal(item).toLocaleString()}
                        </td>
                        <td className="p-5">
                           <NumberInput className="text-center h-10 px-3 py-1" value={item.margin} />
                        </td>
                        <td className="p-5 text-right font-black text-primary">
                           {(item.cost * (1 + item.margin/100)).toLocaleString()}
                        </td>
                        <td className="p-5 text-center">
                           <button onClick={() => removeProduct(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition"><X size={18}/></button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
         
         <div className="flex justify-between items-center px-4">
            <button onClick={addProduct} className="bg-primary/5 text-primary font-black text-xs uppercase tracking-widest px-6 py-3 rounded-2xl hover:bg-primary/10 transition flex items-center gap-2">
               <Plus size={16} strokeWidth={3} /> Add Row
            </button>
            <div className="text-right">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Total Amount</p>
               <p className="text-3xl font-black text-slate-900">{formatCurrency(netTotal)}</p>
            </div>
         </div>
      </div>

      {/* 3. Costs & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 border-b border-slate-50 pb-4">Adjustment & Notes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <InputGroup label="Discount Type">
                  <SelectInput><option value="none">None</option><option value="fixed">Fixed</option></SelectInput>
               </InputGroup>
               <InputGroup label="Discount Amount">
                  <NumberInput defaultValue={0} />
               </InputGroup>
               <InputGroup label="Purchase Tax">
                  <SelectInput><option value="0">None</option><option value="11">VAT (11%)</option></SelectInput>
               </InputGroup>
               <InputGroup label="Shipping Charges">
                  <NumberInput defaultValue={0} />
               </InputGroup>
               <div className="col-span-full">
                  <InputGroup label="Additional Notes">
                     <TextAreaInput rows={3} placeholder="Any specific details for this purchase..." />
                  </InputGroup>
               </div>
            </div>
         </div>

         <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-center">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-bl-full -mr-8 -mt-8"></div>
            <SectionHeader title="Purchase Summary" icon={DollarSign} colorClass="text-primary-light" />
            <div className="space-y-4">
               <div className="flex justify-between items-center text-sm">
                  <span className="text-blue-200 font-bold uppercase tracking-widest text-[10px]">Net Total</span>
                  <span className="font-bold">{formatCurrency(netTotal)}</span>
               </div>
               <div className="flex justify-between items-center text-sm border-b border-white/10 pb-4">
                  <span className="text-blue-200 font-bold uppercase tracking-widest text-[10px]">Tax & Shipping</span>
                  <span className="font-bold">{formatCurrency(0)}</span>
               </div>
               <div className="flex justify-between items-center pt-4">
                  <span className="text-blue-100 font-black uppercase tracking-widest text-xs">Total Purchase</span>
                  <span className="text-4xl font-black text-primary-light">{formatCurrency(netTotal)}</span>
               </div>
            </div>
         </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-[2.5rem] shadow-2xl border border-white/10 z-40 animate-slide-up">
         <div className="flex items-center gap-3 pr-6 border-r border-white/10">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Form Ready</span>
         </div>
         <button className="px-10 py-2 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-primary-dark transition active:scale-95 shadow-lg shadow-primary/30 flex items-center gap-2">
            <Save size={18} /> Save Purchase
         </button>
      </div>
    </div>
  );
};

const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;