
import React, { useState, useEffect } from 'react';
import { 
  Search, Grid, CreditCard, Banknote, 
  Trash2, Plus, Minus, User, 
  RotateCcw, Save, Clock, MapPin, 
  ArrowLeft, ArrowRight, Archive, AlertCircle, 
  FileText, PauseCircle, Calculator,
  ShoppingBag, Truck, Tag, RefreshCw, X, Coins, LogOut, Store, History, Info, ChevronRight, Menu, FlaskConical, CheckCircle2, Smartphone, Landmark, Wallet,
  Globe
} from 'lucide-react';
import { Product, CartItem, Ingredient, SelectedVariation, OrderSource } from '../types';
/* Fixed: Imported missing InputGroup component from Shared.tsx */
import { RupiahInput, InputGroup } from './settings/Shared';
import { dbOperations, STORES } from '../db';

interface POSProps {
  onExit: () => void;
}

const POS: React.FC<POSProps> = ({ onExit }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [dateTime, setDateTime] = useState(new Date());
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [openingBalance, setOpeningBalance] = useState<string>('');
  const [selectedChannel, setSelectedChannel] = useState<OrderSource>('Dine-in');
  const [markups, setMarkups] = useState<Record<string, number>>({ gofood: 20, grabfood: 25, shopeefood: 20 });
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [inventory, setInventory] = useState<Ingredient[]>([]);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  useEffect(() => {
    const loadPOSData = async () => {
      const p = await dbOperations.getAll(STORES.PRODUCTS);
      const ing = await dbOperations.getAll(STORES.INGREDIENTS);
      const marketplaceSettings = await dbOperations.getById(STORES.SETTINGS, 'marketplace_markups');
      setProducts(p);
      setInventory(ing);
      if (marketplaceSettings) setMarkups(marketplaceSettings);
    };
    loadPOSData();
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getProductPrice = (product: Product) => {
    const markup = selectedChannel === 'GoFood' ? (markups.gofood || 20) / 100 :
                   selectedChannel === 'GrabFood' ? (markups.grabfood || 25) / 100 :
                   selectedChannel === 'ShopeeFood' ? (markups.shopeefood || 20) / 100 : 0;
    return Math.round(product.price * (1 + markup));
  };

  const addToCart = (product: Product) => {
    const finalPrice = getProductPrice(product);
    const uniqueId = `${product.id}-${selectedChannel}`;
    setCart(prev => {
      const exists = prev.find(item => item.uniqueId === uniqueId);
      if (exists) return prev.map(item => item.uniqueId === uniqueId ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, price: finalPrice, qty: 1, uniqueId }];
    });
  };

  const finalizePayment = async () => {
    if (!selectedPaymentMethod) return;

    // 1. Create Sale Record
    const saleRecord = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      items: cart,
      total: totalPayable,
      paymentMethod: selectedPaymentMethod,
      channel: selectedChannel,
      status: 'Completed'
    };
    await dbOperations.put(STORES.SALES, saleRecord);

    // 2. Deduct Inventory (Main Recipe + Add-on Recipes)
    const updatedInventory = [...inventory];
    
    cart.forEach(cartItem => {
      // Potong stok resep utama produk
      if (cartItem.recipe) {
        cartItem.recipe.forEach(r => {
          const ingIdx = updatedInventory.findIndex(i => i.id === r.ingredientId);
          if (ingIdx !== -1) updatedInventory[ingIdx].stock -= (r.quantity * cartItem.qty);
        });
      }

      // Potong stok resep dari Add-ons yang dipilih
      if (cartItem.selectedVariations && cartItem.addOnGroups) {
        cartItem.selectedVariations.forEach(selected => {
          // Cari grup dan opsi yang sesuai di master data produk
          const group = cartItem.addOnGroups?.find(g => g.id === selected.groupId);
          const option = group?.options.find(o => o.id === selected.optionId);
          
          if (option && option.recipe) {
            option.recipe.forEach(r => {
              const ingIdx = updatedInventory.findIndex(i => i.id === r.ingredientId);
              if (ingIdx !== -1) updatedInventory[ingIdx].stock -= (r.quantity * cartItem.qty);
            });
          }
        });
      }
    });

    for (const ing of updatedInventory) {
      await dbOperations.put(STORES.INGREDIENTS, ing);
    }

    setInventory(updatedInventory);
    setPaymentModalOpen(false);
    setShowSuccessOverlay(true);
    setCart([]);
    setTimeout(() => setShowSuccessOverlay(false), 2000);
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const totalPayable = subtotal * 1.11;

  const filteredProducts = products.filter(p => 
    (selectedCategory === 'Semua' || p.category === selectedCategory) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (!isRegisterOpen) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 p-6 animate-fade-in">
        <div className="w-full max-w-lg bg-slate-900 rounded-[3.5rem] border border-white/10 shadow-2xl p-10 space-y-10">
           <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6"><Store size={40} /></div>
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase">BUKA KASIR</h2>
           </div>
           <form onSubmit={(e) => { e.preventDefault(); setIsRegisterOpen(true); }} className="space-y-8">
              <InputGroup label="Saldo Awal Tunai *"><div className="relative">
                <RupiahInput required className="w-full bg-slate-800 border-white/10 text-white pl-14 pr-6 py-5 text-2xl font-black rounded-[2rem] outline-none" placeholder="0" value={openingBalance} onChange={setOpeningBalance} />
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black text-xl">Rp</span>
              </div></InputGroup>
              <button type="submit" className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase text-base tracking-[0.2em] shadow-2xl active:scale-95">MULAI SESI</button>
           </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col h-screen w-screen bg-slate-950 overflow-hidden text-slate-100">
      {isPaymentModalOpen && (
        <div className="absolute inset-0 z-[80] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-slate-900 w-full max-w-3xl rounded-[3.5rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col">
              <div className="p-10 border-b border-white/5 flex justify-between items-center">
                 <h3 className="text-3xl font-black tracking-tighter uppercase">Pembayaran</h3>
                 <button onClick={() => setPaymentModalOpen(false)} className="p-3 bg-white/5 rounded-2xl text-slate-400"><X size={24}/></button>
              </div>
              <div className="p-10 space-y-8">
                 <div className="grid grid-cols-2 gap-6">
                    {[{ id: 'cash', label: 'TUNAI', icon: Banknote }, { id: 'qris', label: 'QRIS', icon: Smartphone }].map((method) => (
                      <button key={method.id} onClick={() => setSelectedPaymentMethod(method.id)} className={`p-8 rounded-[2.5rem] border-2 transition-all flex flex-col items-center justify-center gap-4 ${selectedPaymentMethod === method.id ? 'bg-primary/20 border-primary scale-105' : 'bg-white/5 border-white/5'}`}>
                         <method.icon size={40} /><span className="text-sm font-black tracking-widest uppercase">{method.label}</span>
                      </button>
                    ))}
                 </div>
                 <div className="pt-10 border-t border-white/5 flex items-center justify-between">
                    <div><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Tagihan</p><p className="text-4xl font-black text-white">Rp {totalPayable.toLocaleString()}</p></div>
                    <button onClick={finalizePayment} disabled={!selectedPaymentMethod} className="px-12 py-5 bg-primary text-white rounded-[2rem] font-black uppercase tracking-widest disabled:opacity-30">PROSES</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {showSuccessOverlay && (
        <div className="absolute inset-0 z-[90] bg-slate-950/80 backdrop-blur-md flex items-center justify-center animate-fade-in">
            <div className="text-center animate-scale-up">
                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={60} className="text-white" /></div>
                <h3 className="text-4xl font-black tracking-tighter uppercase">BERHASIL</h3>
            </div>
        </div>
      )}

      <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between shrink-0 h-[70px]">
        <button onClick={onExit} className="flex items-center gap-2 text-slate-400"><ArrowLeft size={24} /><span className="font-black text-xs uppercase tracking-widest">Selesai Sesi</span></button>
        <div className="text-primary font-black text-lg italic uppercase tracking-tighter">BLUEPOS</div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-xl border border-slate-700 text-[10px] font-black uppercase text-slate-500"><Clock size={14} className="text-primary" /> {dateTime.toLocaleTimeString()}</div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[450px] bg-slate-900 flex flex-col border-r border-slate-800">
           <div className="p-4 border-b border-slate-800 space-y-4">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Channel</p>
              <div className="grid grid-cols-2 gap-2">
                 {['Dine-in', 'GoFood', 'GrabFood', 'ShopeeFood'].map(ch => (
                   <button key={ch} onClick={() => setSelectedChannel(ch as OrderSource)} className={`p-3 rounded-xl border text-[10px] font-black uppercase transition-all ${selectedChannel === ch ? 'bg-primary border-primary text-white' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>{ch}</button>
                 ))}
              </div>
           </div>
           <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-950/30">
              {cart.map((item) => (
                 <div key={item.uniqueId} className="p-4 hover:bg-white/5 transition-all">
                    <div className="flex justify-between items-start">
                       <div className="flex-1 pr-4">
                          <h4 className="font-bold text-white text-sm leading-tight">{item.name}</h4>
                          <p className="text-[10px] font-black text-primary mt-1">Rp {item.price.toLocaleString()}</p>
                       </div>
                       <div className="font-black text-sm text-white">Rp {(item.price * item.qty).toLocaleString()}</div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                       <div className="flex items-center bg-slate-800 rounded-xl p-1 border border-slate-700">
                          <button onClick={() => setCart(prev => prev.map(i => i.uniqueId === item.uniqueId ? {...i, qty: Math.max(0, i.qty - 1)} : i).filter(i => i.qty > 0))} className="w-8 h-8 flex items-center justify-center text-slate-400"><Minus size={14}/></button>
                          <span className="w-10 text-center font-black text-sm">{item.qty}</span>
                          <button onClick={() => setCart(prev => prev.map(i => i.uniqueId === item.uniqueId ? {...i, qty: i.qty + 1} : i))} className="w-8 h-8 flex items-center justify-center text-primary"><Plus size={14}/></button>
                       </div>
                       <button onClick={() => setCart(cart.filter(i => i.uniqueId !== item.uniqueId))} className="p-2 text-red-500/50 hover:text-red-500"><Trash2 size={16}/></button>
                    </div>
                 </div>
              ))}
           </div>
           <div className="bg-slate-900 border-t border-slate-800 p-6 space-y-6">
              <div className="flex justify-between items-center"><span className="text-lg font-black text-white uppercase tracking-tighter">Total</span><span className="text-3xl font-black text-primary">Rp {totalPayable.toLocaleString()}</span></div>
              <button onClick={() => setPaymentModalOpen(true)} disabled={cart.length === 0} className="w-full py-4 bg-primary text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl active:scale-95 disabled:opacity-50">BAYAR</button>
           </div>
        </div>

        <div className="flex-1 bg-slate-950 flex flex-col min-w-0">
           <div className="bg-slate-900 p-4 border-b border-slate-800 space-y-4">
              <div className="relative"><Search className="absolute left-4 top-3.5 text-slate-500" size={20} /><input type="text" placeholder="Cari menu..." className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-primary/20" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
              <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-hide">
                 {['Semua', 'Minuman', 'Makanan', 'Merchandise'].map(cat => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase transition-all border ${selectedCategory === cat ? 'bg-primary border-primary text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>{cat}</button>
                 ))}
              </div>
           </div>
           <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                 {filteredProducts.map(product => (
                    <div key={product.id} onClick={() => addToCart(product)} className="bg-slate-900 rounded-[2rem] border border-slate-800 hover:border-primary/50 transition-all cursor-pointer group active:scale-95 flex flex-col overflow-hidden">
                       <div className="relative aspect-square bg-slate-800"><img src={product.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" /><div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5"><span className="text-xs font-black text-white">Rp {getProductPrice(product).toLocaleString()}</span></div></div>
                       <div className="p-5"><h4 className="font-bold text-slate-200 text-sm leading-tight line-clamp-2">{product.name}</h4><span className="text-[10px] font-black text-slate-500 uppercase mt-2 block">SKU: {product.sku}</span></div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
export default POS;
