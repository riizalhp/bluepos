import React, { useState } from 'react';
import { 
  Package, UploadCloud, Info, Save, Plus, 
  Trash2, FlaskConical, DollarSign, Image as ImageIcon,
  PlusCircle, X, CheckCircle2, Layers, ChevronDown,
  RefreshCw, MapPin, Store, Box, ListChecks, Settings2
} from 'lucide-react';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput, RupiahInput, ToggleSwitch } from '../settings/Shared';
import { MOCK_INGREDIENTS } from '../../constants';
import { RecipeItem, AddOnGroup, AddOnOption, Ingredient, Product } from '../../types';
import { dbOperations, STORES } from '../../db';

interface AddProductProps {
  onCancel: () => void;
}

const SectionHeader = ({ title, icon: Icon, colorClass = "text-primary" }: any) => (
  <div className="flex items-center gap-3 border-b border-slate-50 pb-4 mb-8">
    <div className={`p-2.5 rounded-2xl bg-slate-50 ${colorClass} shadow-sm border border-slate-100`}>
       <Icon size={20} />
    </div>
    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">{title}</h3>
  </div>
);

export const AddProduct: React.FC<AddProductProps> = ({ onCancel }) => {
  // Feature Data
  const [categories] = useState(['Minuman', 'Makanan', 'Dessert', 'Merchandise']);
  const [brands] = useState(['Nescafe', 'Indomilk', 'Oatside', 'Generic', 'Oatman']);
  const [locations] = useState(['Main Branch', 'Store 1', 'Warehouse']);
  const [localIngredients] = useState<Ingredient[]>(MOCK_INGREDIENTS);
  // Fix: Added missing units state to avoid "Cannot find name 'units'" error on line 198
  const [units] = useState(['Pc(s)', 'Kg', 'L', 'Pkt', 'Box', 'm']);

  // Form Basic State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('Minuman');
  const [brand, setBrand] = useState('Generic');
  const [businessLocation, setBusinessLocation] = useState('Main Branch');
  const [productType, setProductType] = useState<'Single' | 'Variable'>('Single');
  const [unit, setUnit] = useState('Pc(s)');
  const [description, setDescription] = useState('');
  const [purchaseExcTax, setPurchaseExcTax] = useState<string>('0');
  const [taxRate, setTaxRate] = useState<number>(11); 
  const [margin, setMargin] = useState<number>(25);

  // Recipe & Add-ons State
  const [recipeItems, setRecipeItems] = useState<RecipeItem[]>([]);
  const [addOnGroups, setAddOnGroups] = useState<AddOnGroup[]>([]);

  // UI State
  const [isSaving, setIsSaving] = useState(false);

  // Pricing Logic
  const sellingExcTax = (Number(purchaseExcTax) || 0) * (1 + margin / 100);
  const sellingIncTax = sellingExcTax * (1 + taxRate / 100);

  // Handlers
  const addRecipeRow = () => {
    setRecipeItems([...recipeItems, { ingredientId: '', ingredientName: '', quantity: 0, unit: '' }]);
  };

  const addAddOnGroup = () => {
    setAddOnGroups([...addOnGroups, { 
      id: `group-${Date.now()}`, 
      name: '', 
      allowMultiple: true, 
      isRequired: false, 
      options: [] 
    }]);
  };

  const removeAddOnGroup = (groupId: string) => {
    setAddOnGroups(addOnGroups.filter(g => g.id !== groupId));
  };

  const updateAddOnGroup = (groupId: string, field: keyof AddOnGroup, value: any) => {
    setAddOnGroups(addOnGroups.map(g => g.id === groupId ? { ...g, [field]: value } : g));
  };

  const addOptionToAddOn = (groupId: string) => {
    setAddOnGroups(addOnGroups.map(g => g.id === groupId ? {
      ...g,
      options: [...g.options, { id: `opt-${Date.now()}-${Math.random()}`, name: '', price: 0 }]
    } : g));
  };

  const updateAddOnOption = (groupId: string, optionId: string, field: keyof AddOnOption, value: any) => {
    setAddOnGroups(addOnGroups.map(g => {
      if (g.id === groupId) {
        return {
          ...g,
          options: g.options.map(o => o.id === optionId ? { ...o, [field]: value } : o)
        };
      }
      return g;
    }));
  };

  const removeAddOnOption = (groupId: string, optionId: string) => {
    setAddOnGroups(addOnGroups.map(g => {
      if (g.id === groupId) {
        return { ...g, options: g.options.filter(o => o.id !== optionId) };
      }
      return g;
    }));
  };

  const handleSave = async () => {
    if (!name) {
      alert("Nama produk wajib diisi!");
      return;
    }

    setIsSaving(true);
    try {
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name,
        sku: sku || `AUTO-${Date.now().toString().slice(-6)}`,
        category,
        brand,
        businessLocation,
        productType,
        price: Math.round(sellingIncTax),
        purchasePrice: Number(purchaseExcTax),
        taxAmount: Math.round(sellingIncTax - sellingExcTax),
        taxName: taxRate > 0 ? `PPN ${taxRate}%` : 'No Tax',
        stock: 0, // Stock is managed via inventory
        image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=200&h=200&auto=format&fit=crop',
        recipe: recipeItems.filter(i => i.ingredientId),
        addOnGroups: addOnGroups.filter(g => g.name && g.options.length > 0)
      };

      await dbOperations.put(STORES.PRODUCTS, newProduct);
      alert("Produk berhasil disimpan!");
      onCancel(); 
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan produk.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in relative pb-32 max-w-[1400px] mx-auto">
      
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Buat Menu Baru</h2>
          <p className="text-sm text-slate-500 font-medium">Lengkapi detail identitas, harga, dan manajemen resep menu.</p>
        </div>
      </div>

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        
        {/* 1. Informasi Dasar & Identitas */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <SectionHeader title="1. Identitas Produk" icon={Package} />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                 <InputGroup label="Nama Produk" required>
                    <TextInput value={name} onChange={(e:any) => setName(e.target.value)} placeholder="e.g. Signature Iced Latte" />
                 </InputGroup>
              </div>
              <InputGroup label="SKU / Kode Unik" helpText="Kosongkan untuk auto-generate">
                <TextInput value={sku} onChange={(e:any) => setSku(e.target.value)} className="font-mono" placeholder="LAT-001" />
              </InputGroup>

              <InputGroup label="Jenis Produk" required>
                 <SelectInput value={productType} onChange={(e:any) => setProductType(e.target.value)}>
                    <option value="Single">Produk Tunggal (Single)</option>
                    <option value="Variable">Produk Bervarian (Variable)</option>
                 </SelectInput>
              </InputGroup>

              <InputGroup label="Kategori" required>
                 <SelectInput value={category} onChange={(e:any) => setCategory(e.target.value)}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                 </SelectInput>
              </InputGroup>

              <InputGroup label="Brand / Merek">
                 <SelectInput value={brand} onChange={(e:any) => setBrand(e.target.value)}>
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                 </SelectInput>
              </InputGroup>

              <InputGroup label="Business Location (Outlet)" required>
                 <SelectInput value={businessLocation} onChange={(e:any) => setBusinessLocation(e.target.value)}>
                    {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                 </SelectInput>
              </InputGroup>

              <InputGroup label="Satuan (Unit)" required>
                 <SelectInput value={unit} onChange={(e:any) => setUnit(e.target.value)}>
                    {units.map(u => <option key={u} value={u}>{u}</option>)}
                 </SelectInput>
              </InputGroup>

              <div className="md:col-span-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-3">
                 <Info size={16} className="text-blue-500 mt-0.5 shrink-0" />
                 <p className="text-[10px] font-bold text-blue-700 uppercase leading-relaxed">
                   Stok awal dihilangkan. Persediaan akan dihitung secara otomatis berdasarkan resep bahan baku yang Anda masukkan di bagian bawah.
                 </p>
              </div>
           </div>
        </div>

        {/* 2. Resep & Bahan Baku */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <div className="flex justify-between items-center border-b border-slate-50 pb-4 mb-8">
              <div className="flex items-center gap-3">
                 <div className="p-2.5 rounded-2xl bg-purple-50 text-purple-600 shadow-sm"><FlaskConical size={20} /></div>
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">2. Resep & Bahan Baku</h3>
              </div>
              <button type="button" onClick={addRecipeRow} className="bg-purple-50 text-purple-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-purple-100 transition flex items-center gap-2 border border-purple-100">
                 <PlusCircle size={16} /> Tambah Bahan
              </button>
           </div>
           <div className="space-y-4">
              {recipeItems.map((item, index) => (
                 <div key={index} className="grid grid-cols-12 gap-4 items-end bg-slate-50 p-5 rounded-[2rem] border border-slate-100 animate-slide-up">
                    <div className="col-span-12 md:col-span-6">
                       <InputGroup label="Bahan Baku">
                          <SelectInput value={item.ingredientId} onChange={(e:any) => {
                             const ing = localIngredients.find(i => i.id === e.target.value);
                             if (ing) {
                               const newItems = [...recipeItems];
                               newItems[index] = { ...item, ingredientId: ing.id, ingredientName: ing.name, unit: ing.unit };
                               setRecipeItems(newItems);
                             }
                          }}>
                             <option value="">Pilih Bahan...</option>
                             {localIngredients.map(ing => <option key={ing.id} value={ing.id}>{ing.name}</option>)}
                          </SelectInput>
                       </InputGroup>
                    </div>
                    <div className="col-span-8 md:col-span-4">
                       <InputGroup label="Jumlah Pakai">
                          <div className="relative">
                             <NumberInput value={item.quantity} onChange={(e:any) => {
                                const newItems = [...recipeItems];
                                newItems[index].quantity = Number(e.target.value);
                                setRecipeItems(newItems);
                             }} />
                             <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase tracking-widest">{item.unit || '-'}</span>
                          </div>
                       </InputGroup>
                    </div>
                    <div className="col-span-4 md:col-span-2 flex justify-end">
                       <button type="button" onClick={() => setRecipeItems(recipeItems.filter((_, i) => i !== index))} className="p-3.5 bg-white text-red-500 border border-red-50 rounded-2xl hover:bg-red-50 transition shadow-sm"><Trash2 size={18} /></button>
                    </div>
                 </div>
              ))}
              {recipeItems.length === 0 && <p className="text-center py-8 text-slate-400 text-xs italic">Belum ada bahan baku (Inventory otomatis tidak aktif untuk menu ini).</p>}
           </div>
        </div>

        {/* 3. Modifiers & Add-ons */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <div className="flex justify-between items-center border-b border-slate-50 pb-4 mb-8">
              <div className="flex items-center gap-3">
                 <div className="p-2.5 rounded-2xl bg-orange-50 text-orange-600 shadow-sm"><ListChecks size={20} /></div>
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">3. Modifiers & Add-ons</h3>
              </div>
              <button type="button" onClick={addAddOnGroup} className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-orange-100 transition flex items-center gap-2 border border-orange-100 active:scale-95">
                 <PlusCircle size={16} /> Tambah Grup Add-on
              </button>
           </div>

           <div className="space-y-8">
              {addOnGroups.map((group) => (
                 <div key={group.id} className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-200 relative group animate-slide-up">
                    <button 
                      onClick={() => removeAddOnGroup(group.id)} 
                      className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-xl shadow-lg hover:scale-110 transition active:scale-95"
                    >
                       <X size={16} />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                       <div className="md:col-span-5">
                          <InputGroup label="Nama Grup Add-on" required>
                             <TextInput 
                               value={group.name} 
                               onChange={(e:any) => updateAddOnGroup(group.id, 'name', e.target.value)} 
                               placeholder="e.g. Ekstra Topping" 
                               className="bg-white"
                             />
                          </InputGroup>
                       </div>
                       <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                             <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase">Pilihan Ganda</p>
                                <p className="text-xs font-bold text-slate-600">Bisa pilih &gt; 1</p>
                             </div>
                             <div 
                                onClick={() => updateAddOnGroup(group.id, 'allowMultiple', !group.allowMultiple)}
                                className={`w-12 h-6.5 rounded-full transition-all cursor-pointer relative ${group.allowMultiple ? 'bg-primary' : 'bg-slate-200'}`}
                             >
                                <div className={`absolute top-[3px] h-5.5 w-5.5 rounded-full bg-white transition-all ${group.allowMultiple ? 'left-[23px]' : 'left-[3px]'}`}></div>
                             </div>
                          </div>
                          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                             <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase">Wajib Diisi</p>
                                <p className="text-xs font-bold text-slate-600">Must select option</p>
                             </div>
                             <div 
                                onClick={() => updateAddOnGroup(group.id, 'isRequired', !group.isRequired)}
                                className={`w-12 h-6.5 rounded-full transition-all cursor-pointer relative ${group.isRequired ? 'bg-orange-500' : 'bg-slate-200'}`}
                             >
                                <div className={`absolute top-[3px] h-5.5 w-5.5 rounded-full bg-white transition-all ${group.isRequired ? 'left-[23px]' : 'left-[3px]'}`}></div>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pilihan Menu (Options)</p>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {group.options.map((opt) => (
                             <div key={opt.id} className="flex gap-2 items-center animate-slide-up group/opt">
                                <TextInput 
                                  className="flex-1 bg-white" 
                                  placeholder="Nama Opsi (e.g. Ekstra Keju)" 
                                  value={opt.name}
                                  onChange={(e:any) => updateAddOnOption(group.id, opt.id, 'name', e.target.value)}
                                />
                                <div className="relative w-32 shrink-0">
                                   <TextInput 
                                     type="number" 
                                     className="bg-white pl-8 text-center" 
                                     placeholder="Harga" 
                                     value={opt.price || ''}
                                     onChange={(e:any) => updateAddOnOption(group.id, opt.id, 'price', Number(e.target.value))}
                                   />
                                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase">Rp</span>
                                </div>
                                <button 
                                  onClick={() => removeAddOnOption(group.id, opt.id)} 
                                  className="p-3.5 bg-white text-red-500 rounded-2xl border border-red-50 hover:bg-red-50 transition opacity-0 group-opt-hover:opacity-100"
                                >
                                   <Trash2 size={16} />
                                </button>
                             </div>
                          ))}
                          <button 
                             onClick={() => addOptionToAddOn(group.id)}
                             className="flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 hover:border-primary/40 hover:text-primary transition-all text-xs font-bold"
                          >
                             <Plus size={16} /> Tambah Opsi
                          </button>
                       </div>
                    </div>
                 </div>
              ))}
              {addOnGroups.length === 0 && (
                <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-[2.5rem] opacity-40">
                   <Settings2 size={48} strokeWidth={1} className="text-slate-300 mb-2" />
                   <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Belum ada Add-on</p>
                </div>
              )}
           </div>
        </div>

        {/* 4. Harga & Pajak */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <SectionHeader title="4. Harga Jual & Pajak" icon={DollarSign} colorClass="text-emerald-600" />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <InputGroup label="Harga Modal (Purchase Price)" helpText="Modal per porsi/item">
                 <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs uppercase">Rp</span>
                    <RupiahInput 
                      className="pl-11 font-black" 
                      placeholder="0"
                      value={purchaseExcTax}
                      onChange={(val: string) => setPurchaseExcTax(val)}
                    />
                 </div>
              </InputGroup>
              <InputGroup label="Target Margin (%)">
                <div className="relative">
                   <NumberInput 
                     className="pr-12 text-center text-lg font-black"
                     value={margin}
                     onChange={(e:any) => setMargin(Number(e.target.value))}
                   />
                   <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 font-black">%</span>
                </div>
              </InputGroup>
              <InputGroup label="Pajak (Tax Rate)">
                 <SelectInput value={taxRate} onChange={(e:any) => setTaxRate(Number(e.target.value))}>
                    <option value="0">Tanpa Pajak</option>
                    <option value="11">PPN (11%)</option>
                    <option value="10">Pajak Resto (10%)</option>
                 </SelectInput>
              </InputGroup>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden flex flex-col justify-center border border-white/5 shadow-2xl">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300 mb-6">Proyeksi Harga Jual</h4>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Harga Sebelum Pajak</span>
                       <span className="font-bold text-lg">{formatCurrency(sellingExcTax)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm py-4 border-y border-white/5">
                       <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Nilai Pajak</span>
                       <span className="font-bold text-lg text-orange-400">+{formatCurrency(sellingIncTax - sellingExcTax)}</span>
                    </div>
                    <div className="pt-2 flex justify-between items-center">
                       <span className="text-xs font-black uppercase tracking-widest text-primary-light">Harga Akhir Ke Pelanggan</span>
                       <span className="text-4xl font-black text-white">{formatCurrency(sellingIncTax)}</span>
                    </div>
                 </div>
              </div>
              <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center text-xs text-blue-700 leading-relaxed font-medium">
                 <p className="flex items-center gap-2 mb-2 font-black uppercase text-blue-800"><Info size={16}/> Pricing Strategy</p>
                 Sistem akan menghitung harga jual secara otomatis berdasarkan target margin yang Anda tentukan. Anda tetap bisa mengubah margin untuk menyesuaikan harga pasar.
              </div>
           </div>
        </div>

        {/* 5. Deskripsi & Media */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <SectionHeader title="5. Deskripsi & Media" icon={ImageIcon} colorClass="text-slate-500" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Catatan Menu / Deskripsi">
                 <TextAreaInput value={description} onChange={(e:any) => setDescription(e.target.value)} rows={4} placeholder="Informasi mengenai rasa, porsi, atau kandungan..." />
              </InputGroup>
              <InputGroup label="Unggah Foto Menu">
                 <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer group shadow-inner">
                    <UploadCloud className="text-slate-300 group-hover:text-primary mb-2 transition-colors" size={32} />
                    <span className="text-[10px] font-black text-slate-400 uppercase">Klik untuk pilih gambar</span>
                    <input type="file" className="hidden" />
                 </label>
              </InputGroup>
           </div>
        </div>

        {/* Floating Bottom Navigation */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-slate-900 text-white px-10 py-5 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 z-[50] animate-slide-up ring-8 ring-slate-900/10">
           <button 
             type="button" 
             onClick={onCancel}
             className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition active:scale-95"
           >
              Batal
           </button>
           <button 
             type="button" 
             onClick={handleSave}
             disabled={isSaving}
             className="px-12 py-3.5 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-dark transition-all active:scale-95 shadow-xl shadow-primary/40 flex items-center gap-3 disabled:opacity-50"
           >
              {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <CheckCircle2 size={18} />} 
              {isSaving ? 'Menyimpan...' : 'Simpan & Publish Menu'}
           </button>
        </div>

      </form>
    </div>
  );
};

const formatCurrency = (val: number) => `Rp ${Math.round(val).toLocaleString('id-ID')}`;