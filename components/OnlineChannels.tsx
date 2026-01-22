
import React, { useState, useEffect } from 'react';
import { 
  Globe, ShieldCheck, Power, Settings, ExternalLink, 
  RefreshCw, Smartphone, TrendingUp, AlertCircle, 
  CheckCircle2, Info, ChevronRight, Store, DollarSign,
  Percent, Save, Search, Filter, ArrowUpRight, Edit3,
  RotateCcw, Lock, Unlock, Zap, ChevronLeft
} from 'lucide-react';
import { ToggleSwitch, TextInput, NumberInput, SelectInput } from './settings/Shared';
import { dbOperations, STORES } from '../db';
import { Product } from '../types';

const MarketplaceCard = ({ platform, logo, color, status, ordersToday, revenueToday }: any) => (
  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group hover:border-primary/20 transition-all flex flex-col">
    <div className={`h-2 w-full ${color}`}></div>
    <div className="p-8 space-y-6 flex-1">
       <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
             <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:rotate-3 transition-transform ${color}`}>
                {logo}
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">{platform}</h3>
                <span className={`text-[10px] font-black uppercase flex items-center gap-1.5 ${status === 'Online' ? 'text-emerald-500' : 'text-slate-400'}`}>
                   <div className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
                   Status: {status}
                </span>
             </div>
          </div>
          <button className="p-2 text-slate-300 hover:text-primary transition-colors">
             <Settings size={20} />
          </button>
       </div>

       <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Pesanan (Hari Ini)</p>
             <p className="text-xl font-black text-slate-900">{ordersToday}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Omzet</p>
             <p className="text-xl font-black text-slate-900">Rp {revenueToday.toLocaleString()}</p>
          </div>
       </div>

       <div className="pt-2">
          <ToggleSwitch 
            label="Terima Pesanan Otomatis" 
            description="Kirim langsung ke dapur tanpa konfirmasi" 
            defaultChecked={true} 
          />
       </div>
    </div>
    <div className="p-4 bg-slate-50/50 border-t border-slate-50 flex gap-2">
       <button className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 
         ${status === 'Online' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}>
          <Power size={14} /> {status === 'Online' ? 'Matikan Toko' : 'Aktifkan Toko'}
       </button>
       <button className="px-4 py-3 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-primary transition shadow-sm">
          <ExternalLink size={14} />
       </button>
    </div>
  </div>
);

export const PriceSettingsView = () => {
  const [globalMarkups, setGlobalMarkups] = useState({
    gofood: 20,
    grabfood: 25,
    shopeefood: 20
  });

  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadMarketplaceData = async () => {
      const p = await dbOperations.getAll(STORES.PRODUCTS);
      const markups = await dbOperations.getById(STORES.SETTINGS, 'marketplace_markups');
      const ovr = await dbOperations.getById(STORES.SETTINGS, 'price_overrides');
      
      setProducts(p);
      if (markups) setGlobalMarkups({ gofood: markups.gofood, grabfood: markups.grabfood, shopeefood: markups.shopeefood });
      if (ovr) setOverrides(ovr.data);
    };
    loadMarketplaceData();
  }, []);

  const calculateAutoPrice = (base: number, platform: string) => {
    const markup = globalMarkups[platform as keyof typeof globalMarkups] || 0;
    return Math.round(base * (1 + markup / 100));
  };

  const handlePriceChange = (productId: string, platform: string, value: string) => {
    const numValue = parseInt(value.replace(/\D/g, '')) || 0;
    setOverrides(prev => ({
      ...prev,
      [`${productId}-${platform}`]: numValue
    }));
  };

  const resetOverride = (productId: string, platform: string) => {
    const key = `${productId}-${platform}`;
    const newOverrides = { ...overrides };
    delete newOverrides[key];
    setOverrides(newOverrides);
  };

  const handlePublish = async () => {
    setIsSaving(true);
    await dbOperations.put(STORES.SETTINGS, { id: 'marketplace_markups', ...globalMarkups });
    await dbOperations.put(STORES.SETTINGS, { id: 'price_overrides', data: overrides });
    setTimeout(() => setIsSaving(false), 800);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleSearch = (val: string) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
             <DollarSign className="text-primary" size={28} /> Manajemen Harga Online
           </h2>
           <p className="text-sm text-slate-500 font-medium mt-1">Data tersimpan otomatis di cloud database (PostgreSQL Supabase).</p>
        </div>
        <button 
          onClick={handlePublish}
          disabled={isSaving}
          className="bg-primary text-white px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary-dark transition shadow-xl shadow-primary/30 flex items-center gap-2 group active:scale-95 disabled:opacity-50"
        >
           {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} className="group-hover:animate-pulse" />} 
           {isSaving ? 'Saving...' : 'Publish Ke Seluruh Platform'}
        </button>
      </div>

      {/* 1. Global Markup Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { id: 'gofood', label: 'Markup GoFood', color: 'text-emerald-600', iconColor: 'bg-emerald-500' },
          { id: 'grabfood', label: 'Markup GrabFood', color: 'text-green-700', iconColor: 'bg-green-600' },
          { id: 'shopeefood', label: 'Markup ShopeeFood', color: 'text-orange-600', iconColor: 'bg-orange-500' }
        ].map((platform) => (
          <div key={platform.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${platform.iconColor}`}></div>
            <div className="flex items-center gap-3">
               <div className={`w-8 h-8 rounded-lg ${platform.iconColor} flex items-center justify-center text-white font-black text-xs`}>
                  {platform.id.charAt(0).toUpperCase()}
               </div>
               <p className={`text-[10px] font-black uppercase tracking-widest ${platform.color}`}>{platform.label}</p>
            </div>
            <div className="relative">
              <input 
                type="number" 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-xl font-black text-slate-900 focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all outline-none"
                value={globalMarkups[platform.id as keyof typeof globalMarkups]}
                onChange={(e) => setGlobalMarkups({...globalMarkups, [platform.id]: parseInt(e.target.value) || 0})}
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-slate-300">%</span>
            </div>
            <p className="text-[9px] text-slate-400 font-bold leading-relaxed uppercase">Berlaku otomatis jika harga per menu tidak di-override.</p>
          </div>
        ))}
      </div>

      {/* 2. Product Pricing Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50/30">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/5 rounded-2xl text-primary border border-primary/10">
               <Edit3 size={24} />
            </div>
            <div>
               <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter">Daftar Menu & Harga Platform</h3>
               <p className="text-xs text-slate-400 font-medium">Klik pada kolom harga untuk melakukan override manual.</p>
            </div>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari nama menu atau SKU..." 
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-none"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <tr>
                <th className="p-6 pl-8 w-1/4">Menu (Harga Toko)</th>
                <th className="p-6 border-l border-slate-100/50 bg-emerald-50/10">GoFood</th>
                <th className="p-6 border-l border-slate-100/50 bg-green-50/10">GrabFood</th>
                <th className="p-6 border-l border-slate-100/50 bg-orange-50/10">ShopeeFood</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {currentItems.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition duration-150">
                  <td className="p-6 pl-8">
                    <div className="flex items-center gap-4">
                      <img src={product.image} className="w-14 h-14 rounded-2xl object-cover shadow-sm border border-slate-100" alt="" />
                      <div>
                        <p className="font-black text-slate-900 leading-tight">{product.name}</p>
                        <span className="text-[10px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10 tracking-tighter">
                          Rp {product.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </td>

                  {['gofood', 'grabfood', 'shopeefood'].map(plat => {
                    const overrideValue = overrides[`${product.id}-${plat}`];
                    const isOverridden = overrideValue !== undefined;
                    const displayPrice = isOverridden ? overrideValue : calculateAutoPrice(product.price, plat);

                    return (
                      <td key={plat} className={`p-6 border-l border-slate-50/50 group/cell ${isOverridden ? 'bg-amber-50/20' : ''}`}>
                         <div className="space-y-3">
                            <div className="relative">
                               <input 
                                 type="text"
                                 className={`w-full bg-transparent border-b-2 font-black text-lg p-1 outline-none transition-all
                                   ${isOverridden 
                                      ? 'border-amber-400 text-amber-600 focus:border-amber-600' 
                                      : 'border-transparent text-slate-700 hover:border-slate-200 focus:border-primary focus:bg-white focus:rounded-xl focus:px-3'
                                   }`}
                                 value={`Rp ${displayPrice.toLocaleString()}`}
                                 onChange={(e) => handlePriceChange(product.id, plat, e.target.value)}
                               />
                               {isOverridden && (
                                  <button 
                                    onClick={() => resetOverride(product.id, plat)}
                                    className="absolute -right-2 -top-2 p-1 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition opacity-0 group-hover/cell:opacity-100"
                                  >
                                     <RotateCcw size={10} />
                                  </button>
                               )}
                            </div>
                            <span className="text-[9px] font-black text-slate-400 uppercase flex items-center gap-1">
                               {isOverridden ? <Lock size={10} className="text-amber-500" /> : <Unlock size={10} className="opacity-30" />}
                               {isOverridden ? 'Manual Override' : 'Auto Calculate'}
                            </span>
                         </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-6 bg-slate-50/20">
             <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
                >
                   <ChevronLeft size={18} />
                </button>
                <div className="flex gap-1.5">
                   {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button 
                        key={page} 
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 flex items-center justify-center rounded-xl text-[10px] font-black transition-all
                          ${currentPage === page ? 'bg-primary text-white' : 'bg-white text-slate-600'}`}
                      >
                         {page}
                      </button>
                   ))}
                </div>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
                >
                   <ChevronRight size={18} />
                </button>
             </div>
          </div>
      </div>
    </div>
  );
};

export const MarketplaceHubView = () => (
  <div className="space-y-8 animate-fade-in pb-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
             <Globe className="text-primary" size={28} /> Integrasi Marketplace
           </h2>
           <p className="text-sm text-slate-500 font-medium mt-1">Sinkronisasi stok & status operasional ke semua platform online.</p>
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition shadow-sm flex items-center gap-2 active:scale-95">
           <RefreshCw size={16} /> Sinkronisasi Status Stok
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <MarketplaceCard platform="GoFood" logo="G" color="bg-emerald-500" status="Online" ordersToday={12} revenueToday={1250000} />
          <MarketplaceCard platform="GrabFood" logo="G" color="bg-green-600" status="Online" ordersToday={8} revenueToday={980000} />
          <MarketplaceCard platform="ShopeeFood" logo="S" color="bg-orange-500" status="Offline" ordersToday={0} revenueToday={0} />
      </div>
  </div>
);

const OnlineChannels: React.FC<{ view?: 'overview' | 'pricing' }> = ({ view = 'overview' }) => {
  return view === 'overview' ? <MarketplaceHubView /> : <PriceSettingsView />;
};

export default OnlineChannels;
