
import React, { useState } from 'react';
import { 
  LogIn, Shield, User, Lock, AlertCircle, RefreshCw, 
  ChevronRight, LayoutDashboard, Utensils, ShoppingCart, 
  UserCog, Store, ArrowRight, Info, Eye, EyeOff, Smartphone,
  QrCode
} from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { SystemUser } from '../types';

interface LoginProps {
  onLogin: (user: SystemUser) => void;
  onEnterCustomerMode: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onEnterCustomerMode }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.username === username);
      if (user) {
        onLogin(user);
      } else {
        setError('Kredensial tidak valid. Silakan pilih akun demo di samping.');
        setIsLoading(false);
      }
    }, 1200);
  };

  const selectDemoAccount = (u: string) => {
    setUsername(u);
    setPassword('demo123'); // Preset password for demo
    setError('');
  };

  const roleShortcuts = [
    { 
      role: 'Owner / CEO', 
      user: 'admin_demo', 
      icon: Store, 
      color: 'bg-indigo-500', 
      desc: 'Full Control & Global Analytics' 
    },
    { 
      role: 'Branch Manager', 
      user: 'manager_sudirman', 
      icon: UserCog, 
      color: 'bg-blue-500', 
      desc: 'Outlet Ops & Staff Management' 
    },
    { 
      role: 'Cashier / Front', 
      user: 'kasir_sudirman', 
      icon: ShoppingCart, 
      color: 'bg-emerald-500', 
      desc: 'POS Terminal & Daily Sales' 
    },
    { 
      role: 'Kitchen Staff', 
      user: 'chef_sudirman', 
      icon: Utensils, 
      color: 'bg-rose-500', 
      desc: 'KDS & Order Fulfillment' 
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-6xl p-6 relative z-10 flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side: Brand & Login Form */}
        <div className="flex-1 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl p-10 md:p-14 flex flex-col justify-center animate-scale-up">
           <div className="mb-10 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row items-center gap-4 mb-6">
                 <div className="w-16 h-16 bg-primary-gradient rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary/40 rotate-3 shrink-0">
                    <Shield size={36} strokeWidth={2.5} />
                 </div>
                 <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">Blue<span className="text-primary">POS</span></h1>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Enterprise Suite</p>
                 </div>
              </div>
              <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Selamat datang kembali</h2>
              <p className="text-slate-400 text-sm mt-2 font-medium">Silakan masuk untuk mengelola operasional bisnis Anda.</p>
           </div>

           {/* CUSTOMER MODE QUICK ACCESS */}
           <button 
              onClick={onEnterCustomerMode}
              className="mb-8 w-full p-6 bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl flex items-center justify-between group hover:scale-[1.02] transition-all shadow-xl shadow-orange-500/20 border border-white/10"
           >
              <div className="flex items-center gap-4 text-left">
                 <div className="p-3 bg-white/20 rounded-2xl text-white">
                    <QrCode size={32} />
                 </div>
                 <div>
                    <p className="text-white font-black uppercase text-sm tracking-widest">Self-Service Order</p>
                    <p className="text-orange-100 text-xs font-medium">Masuk sebagai tamu & pesan langsung</p>
                 </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                 <ArrowRight size={24} />
              </div>
           </button>

           <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest"><span className="bg-slate-950 px-4 text-slate-500">Atau Login Staf</span></div>
           </div>

           {error && (
             <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-start gap-3 mb-8 animate-slide-up">
                <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs font-bold text-red-200 leading-relaxed">{error}</p>
             </div>
           )}

           <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2.5">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Username Karyawan</label>
                 <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-all duration-300 pointer-events-none">
                       <User size={20} strokeWidth={2.5} />
                    </div>
                    <input 
                      type="text" 
                      required
                      autoComplete="username"
                      placeholder="Masukkan username..."
                      className="w-full bg-white/5 border border-white/10 rounded-[1.75rem] pl-14 pr-6 py-5 text-white font-bold placeholder:text-slate-600 outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary/50 focus:bg-white/10 transition-all duration-300 text-sm"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                 </div>
              </div>

              <div className="space-y-2.5">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Kata Sandi Sistem</label>
                 <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-all duration-300 pointer-events-none">
                       <Lock size={20} strokeWidth={2.5} />
                    </div>
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-[1.75rem] pl-14 pr-16 py-5 text-white font-bold placeholder:text-slate-600 outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary/50 focus:bg-white/10 transition-all duration-300 text-sm"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors focus:outline-none p-1"
                    >
                       {showPassword ? <EyeOff size={20} strokeWidth={2} /> : <Eye size={20} strokeWidth={2} />}
                    </button>
                 </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-primary/30 hover:bg-primary-dark transition active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 mt-4 group"
              >
                {isLoading ? <RefreshCw size={20} className="animate-spin" /> : <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />}
                {isLoading ? 'Memproses...' : 'Masuk Ke Sistem'}
              </button>
           </form>

           <div className="mt-12 pt-10 border-t border-white/5 flex justify-between items-center text-[9px] font-black text-slate-600 uppercase tracking-widest">
              <span>Enterprise Ver 6.1e</span>
              <span className="flex items-center gap-2">System Secure <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div></span>
           </div>
        </div>

        {/* Right Side: Demo Accounts Discovery */}
        <div className="lg:w-[420px] flex flex-col gap-6 animate-fade-in delay-100">
           <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 p-8 flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                    <LayoutDashboard size={16} /> Akses Demo Role
                 </h3>
                 <span className="px-2 py-1 bg-white/5 rounded-lg text-[8px] font-bold text-slate-500 uppercase tracking-tighter border border-white/5">Auto-Fill</span>
              </div>
              
              <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2 flex-1">
                 {roleShortcuts.map((item) => (
                    <button 
                      key={item.user}
                      onClick={() => selectDemoAccount(item.user)}
                      className={`w-full text-left p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:border-primary/40 hover:bg-primary/5 transition-all group relative overflow-hidden
                        ${username === item.user ? 'border-primary/60 bg-primary/10 ring-4 ring-primary/5' : ''}`}
                    >
                       <div className="flex items-center gap-5 relative z-10">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/20 shrink-0 ${item.color} group-hover:scale-110 transition-transform`}>
                             <item.icon size={24} />
                          </div>
                          <div className="flex-1">
                             <div className="flex items-center justify-between mb-0.5">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider group-hover:text-primary transition-colors">{item.role}</p>
                                <ChevronRight size={14} className="text-slate-600 group-hover:text-primary transition-all group-hover:translate-x-1" />
                             </div>
                             <p className="text-sm font-bold text-white mb-1">@{item.user}</p>
                             <p className="text-[10px] text-slate-500 font-medium leading-tight">{item.desc}</p>
                          </div>
                       </div>
                       {username === item.user && (
                         <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                            <Shield size={80} className="text-primary" />
                         </div>
                       )}
                    </button>
                 ))}
              </div>

              <div className="mt-8 p-5 bg-primary/10 rounded-[2rem] border border-primary/20">
                 <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/20 rounded-xl text-primary shrink-0">
                       <Info size={18} />
                    </div>
                    <p className="text-[10px] text-blue-100/80 font-bold leading-relaxed">
                       Pilih role di atas untuk memuat kredensial otomatis. Akun demo ini telah dikonfigurasi dengan izin akses yang berbeda-beda sesuai jabatan.
                    </p>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
