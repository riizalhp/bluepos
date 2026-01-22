
import React, { useState, useEffect, useRef } from 'react';
import { NavSection, SystemUser } from '../types';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Truck, 
  Settings as SettingsIcon, 
  Menu, Bell, MapPin, ChevronDown, UserCog,
  Calendar, Utensils, Monitor, Box, FlaskConical,
  Calculator, Search, Plus, X, ChevronRight, Zap, Command,
  Globe, Smartphone, DollarSign, UserCircle, ShoppingBag
} from 'lucide-react';

interface LayoutProps {
  children: React.Node;
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  user: SystemUser;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, onNavigate, user }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['group-market', 'group-sell']);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const isAdmin = user.role === 'Admin';
  const isCashier = user.role === 'Kasir';

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 1024) setSidebarOpen(false); 
      else setSidebarOpen(true); 
    };
    window.addEventListener('resize', handleResize);
    handleResize(); 

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = [
    { id: NavSection.Dashboard, label: 'Dasbor Utama', icon: LayoutDashboard },
    { 
      id: 'group-market', 
      label: 'Integrasi Online', 
      icon: Globe,
      hidden: isCashier,
      children: [
        { id: NavSection.MarketplaceHub, label: 'Status Platform' },
        { id: NavSection.MarketplacePrices, label: 'Manajemen Harga' },
      ]
    },
    { 
      id: 'group-sell', 
      label: 'Penjualan (Kasir)', 
      icon: ShoppingCart,
      children: [
        { id: NavSection.POS, label: 'Kasir POS' },
        { id: NavSection.UserOrdering, label: 'Order Online', icon: ShoppingBag },
        { id: NavSection.AllSales, label: 'Semua Transaksi' },
        { id: NavSection.ListQuotations, label: 'Penawaran Harga', hidden: isCashier },
        { id: NavSection.Discounts, label: 'Diskon & Promo', hidden: isCashier },
      ]
    },
    { 
      id: 'group-products', 
      label: 'Produk & Stok', 
      icon: Package,
      children: [
        { id: NavSection.ListProducts, label: 'Daftar Menu' },
        { id: NavSection.InventoryList, label: 'Stok Bahan Baku', hidden: isCashier },
        { id: NavSection.RecipeManagement, label: 'Manajemen Resep', hidden: isCashier },
        { id: NavSection.Categories, label: 'Kategori', hidden: isCashier },
        { id: NavSection.Variations, label: 'Varian Produk', hidden: isCashier },
        { id: NavSection.Units, label: 'Satuan (Unit)', hidden: isCashier },
      ]
    },
    { 
      id: 'group-contacts', 
      label: 'Relasi Bisnis', 
      icon: Users,
      hidden: isCashier,
      children: [
        { id: NavSection.Suppliers, label: 'Pemasok (Vendor)' },
        { id: NavSection.Customers, label: 'Pelanggan' },
        { id: NavSection.CustomerGroups, label: 'Grup Pelanggan' },
      ]
    },
    { 
      id: 'group-purchases', 
      label: 'Pembelian Stok', 
      icon: Truck,
      hidden: isCashier,
      children: [
        { id: NavSection.ListPurchases, label: 'Riwayat Pembelian' },
        { id: NavSection.AddPurchase, label: 'Tambah Pembelian' },
      ]
    },
    { 
      id: 'group-accounting', 
      label: 'Keuangan & Akunting', 
      icon: Calculator,
      hidden: !isAdmin,
      children: [
        { id: NavSection.Acc_Dashboard, label: 'Dasbor Keuangan' },
        { id: NavSection.Acc_COA, label: 'Bagan Akun (COA)' },
        { id: NavSection.Acc_Journal, label: 'Jurnal Umum' },
      ]
    },
    { id: NavSection.Bookings, label: 'Reservasi Meja', icon: Calendar },
    { id: NavSection.Kitchen, label: 'Dapur (KDS)', icon: Utensils },
    { 
      id: 'group-users', 
      label: 'SDM & Akses', 
      icon: UserCog,
      hidden: !isAdmin,
      children: [
        { id: NavSection.Users, label: 'Pengguna Sistem' },
        { id: NavSection.Roles, label: 'Hak Akses (Role)' },
        { id: NavSection.HRIS_Attendance, label: 'Presensi Staf' },
        { id: NavSection.HRIS_Payroll, label: 'Penggajian (Payroll)' },
      ]
    },
    { id: NavSection.BS_Business, label: 'Pengaturan Bisnis', icon: SettingsIcon, hidden: !isAdmin },
  ].filter(item => !item.hidden);

  const toggleGroup = (id: string) => {
    if (!isSidebarOpen) {
      setSidebarOpen(true);
      setExpandedGroups([id]);
      return;
    }
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const renderNavItems = (items: any[], level = 0) => {
    return items.filter(i => !i.hidden).map((item) => {
      const isActive = activeSection === item.id;
      const isExpanded = expandedGroups.includes(item.id);
      const hasChildren = item.children && item.children.length > 0;

      if (hasChildren) {
        return (
          <div key={item.id} className="mb-1">
            <button
              onClick={() => toggleGroup(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200
                ${isExpanded && level === 0 ? 'text-primary bg-primary/5 font-black' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}
              `}
            >
              <div className="flex items-center gap-3">
                {item.icon && <item.icon size={20} strokeWidth={isActive || isExpanded ? 2.5 : 2} className={isActive || isExpanded ? 'text-primary' : ''} />}
                {isSidebarOpen && <span className="text-sm tracking-tight">{item.label}</span>}
              </div>
              {isSidebarOpen && (
                <ChevronDown size={14} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-primary' : 'text-slate-400'}`} />
              )}
            </button>
            {isSidebarOpen && (
              <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                <div className="ml-4 border-l-2 border-slate-100 pl-2 space-y-1">
                  {renderNavItems(item.children, level + 1)}
                </div>
              </div>
            )}
          </div>
        );
      }

      return (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id as NavSection)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-left relative group
            ${isActive 
              ? 'bg-primary text-white shadow-lg shadow-primary/20 font-black' 
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
            }
          `}
        >
          {item.icon && level === 0 ? (
            <item.icon size={isActive ? 20 : 18} strokeWidth={isActive ? 2.5 : 2} />
          ) : (
            isSidebarOpen && level > 0 && <div className={`w-1 h-1 rounded-full ml-1.5 mr-1 ${isActive ? 'bg-white' : 'bg-slate-400'}`}></div>
          )}
          {isSidebarOpen && <span className={`text-sm tracking-tight truncate ${level > 0 ? 'ml-0.5' : ''}`}>{item.label}</span>}
        </button>
      );
    });
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden font-sans">
      <aside 
        className={`${isSidebarOpen ? 'w-[280px]' : 'w-[88px]'} 
        bg-white border-r border-slate-100 transition-all duration-500 ease-in-out
        flex-col hidden md:flex z-20 shadow-2xl shrink-0 relative`}
      >
        <div className="h-[72px] flex items-center px-6 border-b border-slate-50 cursor-pointer bg-white group" onClick={() => onNavigate(NavSection.Dashboard)}>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary-gradient rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/30 group-hover:rotate-6 transition-transform">
               B
             </div>
             {isSidebarOpen && (
               <div className="animate-fade-in">
                  <span className="font-black text-xl tracking-tighter text-slate-900 block leading-none">Blue<span className="text-primary">POS</span></span>
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">Enterprise</span>
               </div>
             )}
          </div>
        </div>

        {isSidebarOpen && (
          <div className="px-4 mt-6">
            <button 
              onClick={() => onNavigate(NavSection.POS)}
              className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition active:scale-95"
            >
              <Zap size={16} className="text-yellow-400 fill-yellow-400" />
              Terminal Kasir
            </button>
          </div>
        )}
        
        <nav className="flex-1 py-6 overflow-y-auto custom-scrollbar px-4 space-y-1 mt-4">
            {renderNavItems(navItems)}
        </nav>
        
        <div className="p-4 border-t border-slate-50">
           <div 
             onClick={() => setSidebarOpen(!isSidebarOpen)}
             className={`flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer text-slate-400 hover:text-primary
               ${!isSidebarOpen && 'justify-center'}`}
           >
              <Menu size={20} />
              {isSidebarOpen && <span className="text-xs font-black uppercase tracking-widest">Sembunyikan Menu</span>}
           </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen bg-background-light">
        <header className="h-[72px] bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 shadow-sm shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2 bg-slate-50 py-2 px-4 rounded-2xl border border-slate-200 text-slate-600 transition hover:border-primary/30 cursor-pointer">
              <MapPin size={16} />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-tighter leading-none mb-0.5">{user.branch}</span>
                <span className="text-[9px] text-emerald-500 font-bold uppercase leading-none">Status: Terhubung</span>
              </div>
            </div>

            <button 
               onClick={() => setSearchOpen(true)}
               className="hidden md:flex items-center gap-3 bg-slate-100/50 border border-slate-200 px-4 py-2.5 rounded-2xl w-full max-w-md text-slate-400 hover:border-primary/40 transition group"
            >
               <Search size={18} className="group-hover:text-primary transition-colors" />
               <span className="text-sm font-medium flex-1 text-left">Cari data... (Ctrl+K)</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
               <button 
                 onClick={() => setShowQuickAdd(!showQuickAdd)}
                 className="p-2.5 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition active:scale-90"
               >
                 <Plus size={24} strokeWidth={3} />
               </button>
            </div>
            <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
            <button className="relative p-2.5 hover:bg-slate-50 rounded-2xl transition-colors text-slate-400">
               <Bell size={22}/>
            </button>
            <div 
              onClick={() => onNavigate(NavSection.Profile)}
              className="flex items-center gap-3 pl-4 border-l border-slate-100 cursor-pointer group"
            >
               <div className="text-right hidden sm:block">
                  <p className="text-xs font-black text-slate-900 group-hover:text-primary transition-colors leading-none">{user.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{user.role}</p>
               </div>
               <div className="w-10 h-10 rounded-2xl bg-slate-100 p-0.5 border border-slate-200 overflow-hidden ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
               </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto relative custom-scrollbar bg-[#f8f9fc]">
          <div className="container mx-auto max-w-[1600px] p-6 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
