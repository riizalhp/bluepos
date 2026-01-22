import React, { useState } from 'react';
import { 
  Save, Printer, User, MapPin, Calendar, FileText, 
  Search, Plus, Trash2, Percent, Truck, Coins, 
  Info, Calculator, Utensils, Users, UploadCloud, LayoutGrid, X, ChevronDown
} from 'lucide-react';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput } from '../settings/Shared';

export const AddDraft: React.FC = () => {
  // --- State Management ---
  const [items, setItems] = useState([
    { id: 1, name: 'Premium Coffee Beans', sku: 'CB-001', qty: 1, price: 150000, discount: 0, subtotal: 150000 },
  ]);
  
  const [expenses, setExpenses] = useState<{name: string, amount: number}[]>([]);
  
  // Transaction State
  const [discountType, setDiscountType] = useState('percentage');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [orderTaxRate, setOrderTaxRate] = useState(0);
  const [shippingCharges, setShippingCharges] = useState(0);

  // --- Calculations ---
  const subtotal = items.reduce((acc, item) => acc + item.subtotal, 0);
  
  const calculateTotalDiscount = () => {
    if (discountType === 'fixed') return discountAmount;
    return subtotal * (discountAmount / 100);
  };

  const calculateOrderTax = () => {
    const taxable = subtotal - calculateTotalDiscount();
    return taxable * (orderTaxRate / 100);
  };

  const totalExpenses = expenses.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  
  const totalPayable = subtotal - calculateTotalDiscount() + calculateOrderTax() + Number(shippingCharges) + totalExpenses;

  // --- Handlers ---
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'New Product Item',
      sku: 'GEN-00' + (items.length + 1),
      qty: 1,
      price: 0,
      discount: 0,
      subtotal: 0
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: number, field: string, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        const price = Number(updatedItem.price);
        const qty = Number(updatedItem.qty);
        const discount = Number(updatedItem.discount); 
        updatedItem.subtotal = (price * qty) - discount;
        return updatedItem;
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-8 animate-fade-in pb-24 max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Add Draft</h2>
          <p className="text-sm text-slate-500 font-medium">Create a provisional sales record. Stock is not deducted.</p>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
        
        {/* 1. General Information */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 border-b border-slate-50 pb-4 flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Info size={18}/></div>
              General Information
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8">
              <InputGroup label="Business Location" required>
                 <div className="relative">
                    <SelectInput className="pl-11">
                       <option>Main Branch</option>
                    </SelectInput>
                    <MapPin className="absolute left-4 top-3.5 text-slate-400" size={16} />
                 </div>
              </InputGroup>

              <InputGroup label="Type of Service">
                 <SelectInput>
                    <option value="dine_in">Dine-in</option>
                    <option value="take_away">Take Away</option>
                 </SelectInput>
              </InputGroup>
              
              <InputGroup label="Customer" required>
                 <div className="flex gap-2">
                    <div className="relative flex-1">
                       <SelectInput className="pl-11">
                          <option>Walk-in Customer</option>
                       </SelectInput>
                       <User className="absolute left-4 top-3.5 text-slate-400" size={16} />
                    </div>
                    <button className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition border border-blue-100">
                       <Plus size={20} strokeWidth={3} />
                    </button>
                 </div>
              </InputGroup>

              <InputGroup label="Draft Date" required>
                 <div className="relative">
                    <TextInput type="datetime-local" className="pl-11" />
                    <Calendar className="absolute left-4 top-3.5 text-slate-400" size={16} />
                 </div>
              </InputGroup>
           </div>
        </div>

        {/* 2. Restaurant & Service */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 border-b border-slate-50 pb-4 flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-xl"><Utensils size={18}/></div>
              Restaurant & Service
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Select Table">
                 <div className="relative">
                    <SelectInput className="pl-11">
                       <option value="">None (Take Away)</option>
                       <option value="1">Table 1</option>
                    </SelectInput>
                    <LayoutGrid className="absolute left-4 top-3.5 text-slate-400" size={16} />
                 </div>
              </InputGroup>
              <InputGroup label="Service Staff">
                 <div className="relative">
                    <SelectInput className="pl-11">
                       <option value="">None</option>
                       <option value="john">John Waiter</option>
                    </SelectInput>
                    <Users className="absolute left-4 top-3.5 text-slate-400" size={18} />
                 </div>
              </InputGroup>
           </div>
        </div>

        {/* 3. Product Input */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
                 <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Search size={20}/></div>
                 Product Selection
              </h3>
              <div className="relative w-full sm:w-96">
                 <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                 <TextInput className="pl-11" placeholder="Search menu..." onKeyDown={(e:any) => e.key === 'Enter' && addItem()} />
              </div>
           </div>

           <div className="overflow-x-auto border border-slate-100 rounded-[2rem] mb-6">
              <table className="w-full text-left border-collapse min-w-[900px]">
                 <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                    <tr>
                       <th className="p-5 w-10 text-center">#</th>
                       <th className="p-5 w-64">Product</th>
                       <th className="p-5 w-32 text-center">Qty</th>
                       <th className="p-5 w-32 text-right">Unit Price</th>
                       <th className="p-5 w-32 text-center">Disc.</th>
                       <th className="p-5 w-40 text-right">Subtotal</th>
                       <th className="p-5 text-center w-12"><Trash2 size={16}/></th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50 text-sm">
                    {items.map((item, idx) => (
                       <tr key={item.id} className="hover:bg-slate-50/50 transition">
                          <td className="p-5 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-5">
                             <span className="font-bold text-slate-800 block">{item.name}</span>
                             <span className="text-[10px] text-slate-400 font-black uppercase">SKU: {item.sku}</span>
                          </td>
                          <td className="p-5">
                             <NumberInput className="text-center h-10 px-3 py-1" value={item.qty} onChange={(e:any) => updateItem(item.id, 'qty', e.target.value)} />
                          </td>
                          <td className="p-5">
                             <NumberInput className="text-right h-10 px-3 py-1" value={item.price} onChange={(e:any) => updateItem(item.id, 'price', e.target.value)} />
                          </td>
                          <td className="p-5">
                             <NumberInput className="text-center h-10 px-3 py-1" value={item.discount} onChange={(e:any) => updateItem(item.id, 'discount', e.target.value)} />
                          </td>
                          <td className="p-5 text-right font-black text-slate-900">
                             {item.subtotal.toLocaleString()}
                          </td>
                          <td className="p-5 text-center">
                             <button onClick={() => removeItem(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition"><X size={18}/></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           
           <div className="flex justify-end">
               <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Draft Value</p>
                  <p className="text-3xl font-black text-slate-900">{formatCurrency(subtotal)}</p>
               </div>
           </div>
        </div>

        {/* Action Buttons */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-[2.5rem] shadow-2xl border border-white/10 z-40 animate-slide-up">
           <button type="submit" className="px-10 py-2 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-primary-dark transition active:scale-95 shadow-lg shadow-primary/30 flex items-center gap-2">
              <Save size={18} /> Save as Draft
           </button>
        </div>

      </form>
    </div>
  );
};

const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;