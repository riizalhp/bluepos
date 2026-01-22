
import React, { useState } from 'react';
import { Box, Search, Plus, Trash2, Edit, AlertCircle, TrendingDown, Package, AlertTriangle } from 'lucide-react';
import { MOCK_INGREDIENTS } from '../../constants';
import { Ingredient } from '../../types';

export const InventoryList: React.FC = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(MOCK_INGREDIENTS);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = ingredients.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Ingredient Inventory</h2>
           <p className="text-sm text-slate-500 font-medium">Manage raw materials and stock levels</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-2xl text-sm font-black hover:bg-primary-dark transition shadow-lg shadow-primary/20 flex items-center gap-2">
          <Plus size={18} /> Add Ingredient
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Package size={24}/></div>
           <div><p className="text-[10px] font-black text-slate-400 uppercase">Total Items</p><h3 className="text-xl font-black">{ingredients.length} Items</h3></div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-red-50 text-red-600 rounded-xl"><TrendingDown size={24}/></div>
           <div><p className="text-[10px] font-black text-slate-400 uppercase">Low Stock</p><h3 className="text-xl font-black text-red-600">{ingredients.filter(i => i.stock <= i.minStock).length} Items</h3></div>
        </div>
        <div className="bg-amber-50 p-6 rounded-[2rem] shadow-sm border border-amber-100 flex items-center gap-4">
           <div className="p-3 bg-white text-amber-600 rounded-xl shadow-sm"><AlertTriangle size={24}/></div>
           <div><p className="text-[10px] font-black text-amber-600 uppercase">Butuh Kelengkapan</p><h3 className="text-xl font-black text-amber-700">{ingredients.filter(i => i.status === 'Pending').length} Items</h3></div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
           <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-3 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by ingredient name or SKU..." 
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
              <tr>
                <th className="p-5 pl-8">Ingredient Name</th>
                <th className="p-5">SKU</th>
                <th className="p-5 text-center">Current Stock</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-center pr-8">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {filtered.map((item) => (
                <tr key={item.id} className={`hover:bg-slate-50/80 transition duration-150 group ${item.status === 'Pending' ? 'bg-amber-50/20' : ''}`}>
                  <td className="p-5 pl-8">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400"><Box size={18}/></div>
                        <span className="font-black text-slate-900">{item.name}</span>
                     </div>
                  </td>
                  <td className="p-5 font-mono text-xs text-slate-400 font-bold">{item.sku}</td>
                  <td className="p-5 text-center">
                     <span className={`text-sm font-black ${item.stock <= item.minStock ? 'text-red-600' : 'text-slate-900'}`}>
                        {item.stock.toLocaleString()} {item.unit}
                     </span>
                  </td>
                  <td className="p-5">
                     <div className="flex flex-col gap-1">
                        {item.status === 'Pending' ? (
                           <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1 w-fit border border-amber-200">
                              <AlertTriangle size={10} /> Lengkapi Data
                           </span>
                        ) : item.stock <= item.minStock ? (
                           <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1 w-fit border border-red-100">
                              <AlertCircle size={10} /> Restock Soon
                           </span>
                        ) : (
                           <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1 w-fit border border-emerald-100">
                              Normal
                           </span>
                        )}
                     </div>
                  </td>
                  <td className="p-5 pr-8">
                     <div className="flex items-center justify-center gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 bg-white border border-slate-100 rounded-xl transition shadow-sm"><Edit size={16}/></button>
                        <button className="p-2 text-red-500 hover:bg-red-50 bg-white border border-slate-100 rounded-xl transition shadow-sm"><Trash2 size={16}/></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
