
import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingBag, Plus, Minus, X, CheckCircle2, 
  MapPin, Clock, Star, ChevronRight, ArrowRight,
  Info, Tag, Utensils, Coffee, Pizza, Sparkles, Filter, 
  Smartphone, CreditCard, ChevronLeft, RefreshCw, ShieldCheck,
  LayoutGrid, ArrowLeft, Heart, User, LogOut
} from 'lucide-react';
import { Product, CartItem } from '../types';
import { dbOperations, STORES } from '../db';

interface UserOrderingProps {
  onExit?: () => void;
}

const UserOrdering: React.FC<UserOrderingProps> = ({ onExit }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  // Mock Table Data
  const tables = [
    { id: '1', name: 'Meja 1', status: 'Kosong' },
    { id: '2', name: 'Meja 2', status: 'Terisi' },
    { id: '3', name: 'Meja 3', status: 'Kosong' },
    { id: '4', name: 'Meja 4', status: 'Kosong' },
    { id: '5', name: 'Meja 5', status: 'Terisi' },
    { id: 'VIP', name: 'VIP 01', status: 'Kosong' },
  ];

  useEffect(() => {
    const loadProducts = async () => {
      const data = await dbOperations.getAll(STORES.PRODUCTS);
      setProducts(data);
    };
    loadProducts();
  }, []);

  const categories = ['Semua', 'Minuman', 'Makanan', 'Merchandise', 'Dessert'];

  const filteredProducts = products.filter(p => 
    (activeCategory === 'Semua' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const addToCart = (product: Product) => {
    const uniqueId = `${product.id}-web`;
    setCart(prev => {
      const existing = prev.find(item => item.uniqueId === uniqueId);
      if (existing) {
        return prev.map(item => item.uniqueId === uniqueId ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1, uniqueId }];
    });
  };

  const updateQty = (uniqueId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.uniqueId === uniqueId) {
        return { ...item, qty: Math.max(0, item.qty + delta) };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    if (!selectedTable) {
       alert("Silakan pilih meja terlebih dahulu!");
       return;
    }
    setIsCheckingOut(true);
    // Simulate API Call
    setTimeout(() => {
      setIsCheckingOut(false);
      setShowOrderSuccess(true);
      setCart([]);
      setTimeout(() => setShowOrderSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] animate-fade-in flex flex-col font-sans">
      
      {/* 1. Global Header (Non-Admin) */}
      <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 md:px-12 sticky top-0 z-[100] shadow-sm">
         <div className="flex items-center gap-6">
            {onExit && (
               <button onClick={onExit} className="p-2.5 hover:bg-slate-50 rounded-2xl text-slate-400 transition flex items-center gap-2 font-bold text-sm">
                  <ArrowLeft size={20} /> <span className="hidden sm:inline">Kembali ke Login</span>
               </button>
            )}
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-primary-gradient rounded-2xl flex items-center justify-center text-white font-black shadow-lg">B</div>
               <span className="font-black text-xl tracking-tighter text-slate-900">Blue<span className="text-primary">POS</span></span>
            </div>
         </div>

         <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-500 rounded-xl font-bold text-xs">
               <MapPin size={14} /> Cabang Sudirman
            </button>
            <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
               <User size={20} />
            </div>
         </div>
      </header>

      <main className="flex-1 max-w-[1600px] mx-auto w-full p-6 md:p-12 space-y-12">
        
        {/* 2. Hero & Search */}
        <section className="relative h-[300px] rounded-[3.5rem] overflow-hidden shadow-2xl group flex items-end p-8 md:p-14">
           <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt="Hero" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
           
           <div className="relative z-10 w-full max-w-2xl space-y-6">
              <div className="space-y-2">
                 <div className="flex items-center gap-3">
                    <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Open Now</span>
                    <div className="flex items-center gap-1 text-yellow-400 bg-black/30 backdrop-blur-md px-2 py-1 rounded-lg">
                       <Star size={12} fill="currentColor" />
                       <span className="text-xs font-bold text-white">4.9</span>
                    </div>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none">Apa yang ingin kamu makan hari ini?</h2>
              </div>

              <div className="relative group max-w-xl">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={24} />
                 <input 
                    type="text" 
                    placeholder="Cari kopi, pasta, atau dessert favoritmu..." 
                    className="w-full pl-16 pr-6 py-5 bg-white border-none rounded-[2rem] text-sm font-bold text-slate-700 outline-none focus:ring-8 focus:ring-primary/10 transition-all shadow-2xl"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>
        </section>

        {/* 3. Table Status Tracker (NEW) */}
        <section className="space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                 <LayoutGrid className="text-primary" size={24} /> Info Meja Tersedia
              </h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Update 1 Menit Lalu</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {tables.map((table) => (
                 <button 
                    key={table.id}
                    disabled={table.status === 'Terisi'}
                    onClick={() => setSelectedTable(table.id)}
                    className={`p-5 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 text-center
                       ${table.status === 'Terisi' 
                          ? 'bg-slate-100 border-slate-200 opacity-50 grayscale cursor-not-allowed' 
                          : selectedTable === table.id 
                             ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-105' 
                             : 'bg-white border-slate-100 hover:border-primary/40 group'}
                    `}
                 >
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black transition-colors
                       ${table.status === 'Terisi' ? 'bg-slate-200 text-slate-400' : selectedTable === table.id ? 'bg-white/20 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                       {table.id.charAt(0)}
                    </div>
                    <div>
                       <p className="font-black text-sm">{table.name}</p>
                       <p className={`text-[10px] font-bold uppercase tracking-tighter ${selectedTable === table.id ? 'text-white/70' : table.status === 'Kosong' ? 'text-emerald-500' : 'text-slate-400'}`}>
                          {table.status}
                       </p>
                    </div>
                 </button>
              ))}
           </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
           {/* 4. Menu Selection */}
           <div className="lg:col-span-8 space-y-8">
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
                 {categories.map(cat => (
                    <button 
                       key={cat}
                       onClick={() => setActiveCategory(cat)}
                       className={`px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border
                         ${activeCategory === cat ? 'bg-slate-900 border-slate-900 text-white shadow-xl' : 'bg-white border-slate-200 text-slate-400 hover:border-primary/40'}`}
                    >
                       {cat}
                    </button>
                 ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                 {filteredProducts.map((p) => (
                    <div key={p.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm group hover:shadow-2xl transition-all duration-500 flex flex-col">
                       <div className="relative aspect-[4/3] overflow-hidden">
                          <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={p.name} />
                          <div className="absolute top-4 left-4">
                             <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black uppercase text-primary border border-primary/10 shadow-sm">{p.category}</span>
                          </div>
                          <button className="absolute top-4 right-4 p-2.5 bg-white/20 backdrop-blur-md text-white rounded-xl hover:bg-red-500 transition-colors">
                             <Heart size={18} />
                          </button>
                       </div>
                       <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                             <h4 className="font-black text-slate-900 text-lg leading-tight line-clamp-1">{p.name}</h4>
                             <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Estimasi 15 Menit</p>
                          </div>
                          <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                             <span className="text-xl font-black text-slate-900 tracking-tighter">Rp {p.price.toLocaleString()}</span>
                             <button 
                                onClick={() => addToCart(p)}
                                className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 active:scale-90 transition-all hover:rotate-3"
                             >
                                <Plus size={24} strokeWidth={3} />
                             </button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* 5. Frictionless Checkout Sidebar */}
           <div className="lg:col-span-4 sticky top-[100px]">
              <div className="bg-slate-900 rounded-[3.5rem] text-white shadow-2xl overflow-hidden flex flex-col border border-white/5 min-h-[500px]">
                 <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <div className="flex items-center gap-4">
                       <div className="p-3 bg-primary rounded-2xl shadow-lg">
                          <ShoppingBag size={24} />
                       </div>
                       <div>
                          <h3 className="text-sm font-black uppercase tracking-widest">Pesananmu</h3>
                          <p className="text-[9px] text-blue-200/50 font-bold uppercase">{cart.length} Item terpilih</p>
                       </div>
                    </div>
                    {selectedTable && (
                       <div className="px-3 py-1.5 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-emerald-500/20">
                          {tables.find(t => t.id === selectedTable)?.name}
                       </div>
                    )}
                 </div>

                 <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                    {cart.length > 0 ? (
                      cart.map((item) => (
                        <div key={item.uniqueId} className="bg-white/5 p-5 rounded-[2rem] border border-white/10 group animate-slide-up">
                           <div className="flex justify-between items-start mb-4">
                              <div className="flex-1 pr-4">
                                 <h5 className="font-bold text-sm leading-tight text-white">{item.name}</h5>
                                 <p className="text-[10px] font-black text-primary-light mt-1 uppercase">Rp {item.price.toLocaleString()}</p>
                              </div>
                              <p className="font-black text-sm text-white">Rp {(item.price * item.qty).toLocaleString()}</p>
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center bg-white/10 rounded-xl p-1 border border-white/10">
                                 <button onClick={() => updateQty(item.uniqueId, -1)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition"><Minus size={14}/></button>
                                 <span className="w-10 text-center font-black text-sm text-white">{item.qty}</span>
                                 <button onClick={() => updateQty(item.uniqueId, 1)} className="w-8 h-8 flex items-center justify-center text-primary-light hover:scale-110 transition"><Plus size={14}/></button>
                              </div>
                              <button onClick={() => updateQty(item.uniqueId, -item.qty)} className="p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-all"><X size={16}/></button>
                           </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-blue-200/10">
                         <Utensils size={80} strokeWidth={1} />
                         <p className="text-xs font-black uppercase tracking-widest mt-4">Belum ada pesanan</p>
                      </div>
                    )}
                 </div>

                 <div className="p-8 space-y-6">
                    <div className="space-y-3 pt-6 border-t border-white/10">
                       <div className="flex justify-between items-center">
                          <span className="text-xs font-black uppercase tracking-[0.2em] text-primary-light">Grand Total</span>
                          <span className="text-3xl font-black text-white tracking-tighter">Rp {total.toLocaleString()}</span>
                       </div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Sudah termasuk pajak 11%</p>
                    </div>
                    
                    <button 
                      onClick={handlePlaceOrder}
                      disabled={cart.length === 0 || isCheckingOut}
                      className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all active:scale-95 disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-3 group"
                    >
                       {isCheckingOut ? <RefreshCw size={20} className="animate-spin" /> : <>Pesan Sekarang <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
                    </button>

                    <div className="flex items-center justify-center gap-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                       <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-emerald-500" /> Secure Order</span>
                       <span className="w-1 h-1 rounded-full bg-white/10"></span>
                       <span className="flex items-center gap-1.5"><CreditCard size={12} className="text-blue-400" /> Pay via QRIS</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </main>

      {/* Floating Bottom Cart (Mobile Only) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 lg:hidden z-50 animate-slide-up">
         {cart.length > 0 && (
           <button 
             className="w-full bg-slate-900 text-white p-4 rounded-3xl shadow-2xl flex items-center justify-between border border-white/10"
           >
              <div className="flex items-center gap-3">
                 <div className="relative">
                    <ShoppingBag size={24} />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white rounded-full text-[10px] flex items-center justify-center font-black">{cart.reduce((a,c) => a + c.qty, 0)}</span>
                 </div>
                 <div className="text-left">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Total Pesanan</p>
                    <p className="text-sm font-black">Rp {total.toLocaleString()}</p>
                 </div>
              </div>
              <ChevronRight size={24} className="text-primary-light" />
           </button>
         )}
      </div>

      {/* Success Modal */}
      {showOrderSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
           <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"></div>
           <div className="bg-white rounded-[4rem] p-12 max-w-sm w-full text-center relative z-10 animate-scale-up shadow-2xl">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                 <CheckCircle2 size={60} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase mb-4 leading-tight">Order Berhasil!</h3>
              <p className="text-sm font-medium text-slate-500 leading-relaxed mb-10">
                Silakan duduk manis, pesanan Anda sedang kami siapkan di dapur. Anda bisa membayar nanti di kasir atau via QRIS.
              </p>
              <button 
                onClick={() => setShowOrderSuccess(false)}
                className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:bg-primary-dark transition active:scale-95"
              >
                Pesan Lagi
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default UserOrdering;
