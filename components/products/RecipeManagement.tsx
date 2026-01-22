
import React, { useState } from 'react';
import { 
  FlaskConical, Search, Plus, Trash2, Edit, Save, 
  ArrowRight, Package, Info, ChevronRight, CheckCircle2, X 
} from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_INGREDIENTS } from '../../constants';
import { Product, RecipeItem } from '../../types';

export const RecipeManagement: React.FC = () => {
  const [localProducts, setLocalProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recipeItems, setRecipeItems] = useState<RecipeItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredProducts = localProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectProduct = (p: Product) => {
    setSelectedProduct(p);
    setRecipeItems(p.recipe ? [...p.recipe] : []);
  };

  const addIngredient = () => {
    setRecipeItems([...recipeItems, { ingredientId: '', ingredientName: '', quantity: 0, unit: '' }]);
  };

  const removeIngredient = (idx: number) => {
    setRecipeItems(recipeItems.filter((_, i) => i !== idx));
  };

  const updateRecipeItem = (index: number, field: keyof RecipeItem, value: any) => {
    const newItems = [...recipeItems];
    if (field === 'ingredientId') {
      const ing = MOCK_INGREDIENTS.find(i => i.id === value);
      if (ing) {
        newItems[index] = { 
          ...newItems[index], 
          ingredientId: ing.id, 
          ingredientName: ing.name, 
          unit: ing.unit 
        };
      }
    } else {
      // @ts-ignore
      newItems[index][field] = value;
    }
    setRecipeItems(newItems);
  };

  const handleSaveRecipe = () => {
    if (!selectedProduct) return;

    // Filter out invalid rows (empty ingredients)
    const validItems = recipeItems.filter(item => item.ingredientId !== '');
    
    const updatedProducts = localProducts.map(p => 
      p.id === selectedProduct.id ? { ...p, recipe: validItems } : p
    );

    setLocalProducts(updatedProducts);
    
    // Show feedback
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10 relative">
      
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-24 right-8 z-[60] bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up border border-emerald-500/20">
           <CheckCircle2 size={20} strokeWidth={3} />
           <p className="text-sm font-black uppercase tracking-widest">Recipe Saved Successfully!</p>
           <button onClick={() => setShowSuccess(false)} className="ml-4 opacity-50 hover:opacity-100 transition">
              <X size={18} />
           </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recipe Builder</h2>
           <p className="text-sm text-slate-500 font-medium">Define ingredient usage per product sale</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Left: Product List */}
         <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col h-[700px]">
               <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Package size={16} className="text-primary" /> Select Menu Item
               </h3>
               <div className="relative mb-4">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search menu..." 
                    className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
               <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-2">
                  {filteredProducts.map(p => (
                    <button 
                      key={p.id}
                      onClick={() => handleSelectProduct(p)}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group
                        ${selectedProduct?.id === p.id ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-slate-100 hover:border-primary/30 text-slate-700'}`}
                    >
                       <div className="flex items-center gap-3">
                          <img src={p.image} className="w-10 h-10 rounded-xl object-cover border border-black/5" />
                          <div className="text-left">
                             <p className="text-xs font-black leading-tight">{p.name}</p>
                             <div className="flex items-center gap-2 mt-0.5">
                                <p className={`text-[9px] ${selectedProduct?.id === p.id ? 'text-blue-100' : 'text-slate-400'} font-black uppercase`}>SKU: {p.sku}</p>
                                {p.recipe && p.recipe.length > 0 && (
                                   <span className={`w-1.5 h-1.5 rounded-full ${selectedProduct?.id === p.id ? 'bg-white' : 'bg-emerald-500'}`} title="Has Recipe"></span>
                                )}
                             </div>
                          </div>
                       </div>
                       <ChevronRight size={16} className={selectedProduct?.id === p.id ? 'text-white' : 'text-slate-300 group-hover:text-primary'} />
                    </button>
                  ))}
               </div>
            </div>
         </div>

         {/* Right: Recipe Editor */}
         <div className="lg:col-span-8">
            {selectedProduct ? (
               <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8 animate-slide-up h-full flex flex-col">
                  <div className="flex justify-between items-start border-b border-slate-50 pb-6">
                     <div className="flex items-center gap-4">
                        <div className="relative">
                           <img src={selectedProduct.image} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-lg" />
                           <div className="absolute -top-2 -right-2 p-1.5 bg-primary text-white rounded-lg shadow-lg">
                              <FlaskConical size={12} strokeWidth={3} />
                           </div>
                        </div>
                        <div>
                           <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedProduct.name}</h3>
                           <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] font-black text-primary bg-primary-50 px-2 py-0.5 rounded-lg border border-primary-100 uppercase tracking-tighter">SKU: {selectedProduct.sku}</span>
                              <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-100 uppercase tracking-tighter">{selectedProduct.category}</span>
                           </div>
                        </div>
                     </div>
                     <button 
                        onClick={addIngredient} 
                        className="bg-blue-50 text-blue-600 px-5 py-2.5 rounded-xl text-xs font-black hover:bg-blue-100 transition flex items-center gap-2 border border-blue-100 active:scale-95"
                     >
                        <Plus size={16} strokeWidth={3}/> Add Row
                     </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2 min-h-[300px]">
                     {recipeItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-24 text-slate-300">
                           <FlaskConical size={64} strokeWidth={1} className="opacity-10 mb-4" />
                           <p className="font-black uppercase tracking-widest text-sm">Empty Recipe</p>
                           <p className="text-xs font-medium mt-1">Start adding ingredients for this menu item</p>
                           <button onClick={addIngredient} className="mt-4 text-xs font-black text-primary hover:underline uppercase tracking-widest">Click to start</button>
                        </div>
                     ) : (
                        recipeItems.map((item, index) => (
                           <div key={index} className="grid grid-cols-12 gap-4 items-end bg-slate-50 p-5 rounded-[2rem] border border-slate-100 relative group/row hover:bg-white transition-all hover:shadow-md hover:border-primary/20">
                              <div className="col-span-12 md:col-span-6 space-y-1.5">
                                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bahan Baku (Ingredient)</label>
                                 <select 
                                   className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-3.5 text-xs font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/10 transition-all appearance-none"
                                   value={item.ingredientId}
                                   onChange={(e) => updateRecipeItem(index, 'ingredientId', e.target.value)}
                                 >
                                    <option value="">Search Ingredient...</option>
                                    {MOCK_INGREDIENTS.map(i => <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>)}
                                 </select>
                              </div>
                              <div className="col-span-8 md:col-span-4 space-y-1.5">
                                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Usage Amount</label>
                                 <div className="relative">
                                    <input 
                                       type="number" 
                                       className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-3.5 text-xs font-black text-slate-900 outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                                       value={item.quantity || ''}
                                       placeholder="0.00"
                                       onChange={(e) => updateRecipeItem(index, 'quantity', Number(e.target.value))}
                                    />
                                    <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase tracking-widest">{item.unit || '-'}</span>
                                 </div>
                              </div>
                              <div className="col-span-4 md:col-span-2 flex justify-end">
                                 <button onClick={() => removeIngredient(index)} className="p-4 bg-white text-red-500 rounded-2xl border border-red-50 hover:bg-red-50 transition shadow-sm hover:scale-110 active:scale-95">
                                    <Trash2 size={18} />
                                 </button>
                              </div>
                           </div>
                        ))
                     )}
                  </div>

                  <div className="pt-6 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                     <div className="flex items-start gap-3 text-slate-400 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <Info size={18} className="text-blue-500 shrink-0" />
                        <p className="text-[10px] font-bold leading-relaxed uppercase">
                           Automatic Deduction: These amounts will be subtracted from your Ingredient Inventory instantly when this menu is sold at the terminal.
                        </p>
                     </div>
                     <button 
                        onClick={handleSaveRecipe}
                        disabled={recipeItems.length === 0}
                        className="w-full sm:w-auto bg-primary text-white px-12 py-4 rounded-[1.5rem] font-black shadow-xl shadow-primary/30 hover:bg-primary-dark transition active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                     >
                        <Save size={20} /> Save Recipe Data
                     </button>
                  </div>
               </div>
            ) : (
               <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 text-slate-400 p-20 text-center">
                  <div className="w-24 h-24 bg-white rounded-[2rem] shadow-sm flex items-center justify-center mb-6">
                     <FlaskConical size={48} strokeWidth={1.5} className="text-primary opacity-30" />
                  </div>
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">No Menu Selected</h3>
                  <p className="text-sm font-medium mt-2 max-w-xs leading-relaxed">Please select a product from the left menu to define its ingredient composition.</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
};
