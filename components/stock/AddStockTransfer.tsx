
import React, { useState } from 'react';
import { 
  Save, Printer, MapPin, Calendar, FileText, 
  Search, Plus, Trash2, Truck, Info, Package, 
  ArrowRightLeft, AlertCircle, Coins, X
} from 'lucide-react';

export const AddStockTransfer: React.FC = () => {
  // --- State Management ---
  const [items, setItems] = useState([
    { id: 1, name: 'Premium Coffee Beans', sku: 'CB-001', qty: 10, unitCost: 120000, subtotal: 1200000 },
  ]);
  
  // Transfer Details State
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [locationFrom, setLocationFrom] = useState('');
  const [locationTo, setLocationTo] = useState('');
  const [shippingCharges, setShippingCharges] = useState(0);
  const [notes, setNotes] = useState('');

  // --- Calculations ---
  const subtotal = items.reduce((acc, item) => acc + item.subtotal, 0);
  const totalAmount = subtotal + Number(shippingCharges);

  // --- Handlers ---
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'New Product Item',
      sku: 'GEN-00' + (items.length + 1),
      qty: 1,
      unitCost: 0,
      subtotal: 0
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: number, field: string, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        // Recalculate subtotal
        const unitCost = Number(updatedItem.unitCost);
        const qty = Number(updatedItem.qty);
        updatedItem.subtotal = unitCost * qty;
        return updatedItem;
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-24 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Add Stock Transfer</h2>
          <p className="text-sm text-gray-500 mt-1">Transfer stock between business locations.</p>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        
        {/* 1. General Information */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
              <ArrowRightLeft size={18} className="text-blue-600" /> Transfer Details
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-1">Date <span className="text-red-500">*</span></label>
                 <div className="relative">
                    <input type="datetime-local" className="w-full border-gray-300 rounded-lg p-2.5 pl-9 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" value={date} onChange={e => setDate(e.target.value)} />
                    <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
                 </div>
              </div>

              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-1">Reference No</label>
                 <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" placeholder="Auto-generated" />
              </div>

              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
                 <select 
                    className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                 >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Sent">Sent</option>
                 </select>
                 {status === 'Completed' && (
                    <p className="text-xs text-orange-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> Stocks will be deducted from source and added to destination.
                    </p>
                 )}
              </div>

              <div className="md:col-span-1">
                 <label className="block text-sm font-semibold text-gray-700 mb-1">Location (From) <span className="text-red-500">*</span></label>
                 <div className="relative">
                    <select 
                        className="w-full border-gray-300 rounded-lg p-2.5 pl-9 border focus:ring-blue-500 focus:border-blue-500 shadow-sm appearance-none bg-white"
                        value={locationFrom}
                        onChange={(e) => setLocationFrom(e.target.value)}
                    >
                       <option value="">Select Location</option>
                       <option value="Gudang Pusat">Gudang Pusat</option>
                       <option value="Warehouse B">Warehouse B</option>
                       <option value="Outlet A">Outlet A</option>
                    </select>
                    <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
                 </div>
              </div>

              <div className="md:col-span-1 flex items-center justify-center pt-6">
                  <div className="p-2 bg-gray-100 rounded-full text-gray-500">
                      <ArrowRightLeft size={20} />
                  </div>
              </div>
              
              <div className="md:col-span-1">
                 <label className="block text-sm font-semibold text-gray-700 mb-1">Location (To) <span className="text-red-500">*</span></label>
                 <div className="relative">
                    <select 
                        className="w-full border-gray-300 rounded-lg p-2.5 pl-9 border focus:ring-blue-500 focus:border-blue-500 shadow-sm appearance-none bg-white"
                        value={locationTo}
                        onChange={(e) => setLocationTo(e.target.value)}
                    >
                       <option value="">Select Location</option>
                       <option value="Outlet A">Outlet A</option>
                       <option value="Awesome Restaurant">Awesome Restaurant</option>
                       <option value="Store 1">Store 1</option>
                    </select>
                    <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
                 </div>
              </div>
           </div>
        </div>

        {/* 2. Product Input */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                 <Package size={20} className="text-orange-600" /> Products
              </h3>
              <div className="relative w-full sm:w-96">
                 <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                 <input 
                   type="text" 
                   className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                   placeholder="Search product name / SKU / Scan bar code"
                   onKeyDown={(e) => e.key === 'Enter' && addItem()}
                 />
                 <div className="absolute right-2 top-2">
                    <button onClick={addItem} className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Plus size={18}/></button>
                 </div>
              </div>
           </div>

           <div className="overflow-x-auto border border-gray-200 rounded-lg mb-4">
              <table className="w-full text-left border-collapse min-w-[800px]">
                 <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                    <tr>
                       <th className="p-3 border-r border-gray-200 w-10 text-center">#</th>
                       <th className="p-3 border-r border-gray-200 w-64">Product</th>
                       <th className="p-3 border-r border-gray-200 w-32">Quantity</th>
                       <th className="p-3 border-r border-gray-200 w-40">Unit Cost</th>
                       <th className="p-3 border-r border-gray-200 w-40 text-right">Subtotal</th>
                       <th className="p-3 text-center w-12"><Trash2 size={14}/></th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 text-sm">
                    {items.map((item, idx) => (
                       <tr key={item.id} className="hover:bg-gray-50">
                          <td className="p-3 border-r border-gray-200 text-center">{idx + 1}</td>
                          <td className="p-3 border-r border-gray-200">
                             <input 
                                type="text" 
                                className="w-full bg-transparent border-none focus:ring-0 p-0 font-medium text-gray-800" 
                                value={item.name}
                                onChange={(e) => updateItem(item.id, 'name', e.target.value)} 
                             />
                             <span className="text-xs text-gray-500 block">Current Stock: 45 (Source) | SKU: {item.sku}</span>
                          </td>
                          <td className="p-3 border-r border-gray-200">
                             <div className="flex">
                                <input 
                                   type="number" 
                                   className="w-20 border border-gray-300 rounded-l p-1.5 text-center focus:ring-blue-500 focus:border-blue-500 text-sm" 
                                   value={item.qty} 
                                   onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                                />
                                <span className="bg-gray-100 border border-l-0 border-gray-300 rounded-r px-2 py-1.5 text-xs text-gray-600 flex items-center">Pc(s)</span>
                             </div>
                          </td>
                          <td className="p-3 border-r border-gray-200">
                             <input 
                                type="number" 
                                className="w-full border border-gray-300 rounded p-1.5 text-right focus:ring-blue-500 focus:border-blue-500 text-sm" 
                                value={item.unitCost} 
                                onChange={(e) => updateItem(item.id, 'unitCost', e.target.value)}
                             />
                          </td>
                          <td className="p-3 border-r border-gray-200 text-right font-bold text-gray-800">
                             {item.subtotal.toLocaleString('id-ID')}
                          </td>
                          <td className="p-3 text-center">
                             <button onClick={() => removeItem(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded transition"><X size={14}/></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           
           <div className="flex justify-end items-center text-base border-t border-gray-100 pt-4">
               <div className="text-gray-500 mr-4">Items: <span className="font-bold text-gray-800">{items.length}</span></div>
               <div className="font-bold text-lg text-gray-800">Net Total: Rp {subtotal.toLocaleString('id-ID')}</div>
           </div>
        </div>

        {/* 3. Additional Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-2">
                    <Truck size={18} className="text-purple-600" /> Additional Expenses
                 </h3>
                 
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Shipping Charges</label>
                    <input 
                       type="number" 
                       className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                       placeholder="0"
                       value={shippingCharges}
                       onChange={(e) => setShippingCharges(Number(e.target.value))}
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Additional Notes</label>
                    <textarea 
                       rows={3} 
                       className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm" 
                       placeholder="E.g., Mutasi gudang, Restock cabang..."
                       value={notes}
                       onChange={(e) => setNotes(e.target.value)}
                    ></textarea>
                 </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
                 <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                    <Coins size={18} className="text-gray-600" /> Transfer Summary
                 </h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                       <span>Net Total Amount:</span>
                       <span className="font-medium">Rp {subtotal.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                       <span>Shipping Charges:</span>
                       <span className="font-medium">(+) Rp {Number(shippingCharges).toLocaleString('id-ID')}</span>
                    </div>
                    
                    <div className="border-t border-gray-300 my-2 pt-3 flex justify-between text-lg font-bold text-gray-900">
                       <span>Total Amount:</span>
                       <span>Rp {totalAmount.toLocaleString('id-ID')}</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* 4. Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 md:left-20 lg:left-64 p-4 bg-white/95 backdrop-blur-sm border-t border-gray-200 z-10 flex justify-end gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
           <button className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200 transition">
              Cancel
           </button>
           <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-md flex items-center justify-center gap-2">
              <Save size={18} /> Save Transfer
           </button>
           <button className="px-6 py-2.5 bg-blue-800 text-white rounded-lg font-bold hover:bg-blue-900 transition shadow-md flex items-center justify-center gap-2">
              <Printer size={18} /> Save & Print
           </button>
        </div>

      </form>
    </div>
  );
};
