
import React from 'react';
import { 
  User, Shield, MapPin, Mail, Key, 
  LogOut, Star, Award, TrendingUp,
  History, Settings, Smartphone, Bell,
  Briefcase, CheckCircle2, ChevronRight
} from 'lucide-react';
import { SystemUser } from '../types';

interface ProfileProps {
  user: SystemUser;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const isAdmin = user.role === 'Admin';
  const isCashier = user.role === 'Kasir';

  return (
    <div className="space-y-8 animate-fade-in pb-16 max-w-[1400px] mx-auto">
      {/* 1. Profile Hero Section */}
      <div className="bg-primary-gradient rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
         <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-[80px] -mr-40 -mt-40"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white p-1 shadow-2xl relative group">
               <img src={user.avatar} className="w-full h-full object-cover rounded-[2.2rem]" alt={user.name} />
               <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl shadow-lg border-4 border-primary ring-2 ring-emerald-500/20">
                  <CheckCircle2 size={20} />
               </div>
            </div>
            
            <div className="text-center md:text-left space-y-2">
               <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
                  <h2 className="text-4xl font-black tracking-tighter leading-tight">{user.name}</h2>
                  <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 backdrop-blur-md">
                     {user.role}
                  </span>
               </div>
               <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-blue-100 font-bold text-xs uppercase tracking-widest opacity-80">
                  <span className="flex items-center gap-2"><MapPin size={14} className="text-blue-200" /> {user.branch}</span>
                  <span className="flex items-center gap-2"><Mail size={14} className="text-blue-200" /> {user.email}</span>
                  <span className="flex items-center gap-2"><Briefcase size={14} className="text-blue-200" /> ID: 00{user.id}X</span>
               </div>
            </div>

            <div className="md:ml-auto">
               <button 
                 onClick={onLogout}
                 className="bg-white/10 hover:bg-white/20 border border-white/20 px-8 py-4 rounded-[1.5rem] text-sm font-black uppercase tracking-widest transition-all flex items-center gap-3"
               >
                  <LogOut size={20} /> Logout
               </button>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
         {/* 2. Left Column: Stats & Performance */}
         <div className="xl:col-span-8 space-y-8">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8">
               <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                  <Star size={18} className="text-yellow-500" /> Performa Kerja
               </h3>
               
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {isAdmin ? (
                    <>
                       <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                          <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Users Managed</p>
                          <h4 className="text-2xl font-black text-blue-700">142 Accounts</h4>
                       </div>
                       <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                          <p className="text-[10px] font-black text-emerald-400 uppercase mb-1">System Health</p>
                          <h4 className="text-2xl font-black text-emerald-700">99.9% Online</h4>
                       </div>
                       <div className="p-6 bg-purple-50 rounded-3xl border border-purple-100">
                          <p className="text-[10px] font-black text-purple-400 uppercase mb-1">Security Audit</p>
                          <h4 className="text-2xl font-black text-purple-700">All Clear</h4>
                       </div>
                    </>
                  ) : (
                    <>
                       <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                          <p className="text-[10px] font-black text-emerald-400 uppercase mb-1">Total Sales Today</p>
                          <h4 className="text-2xl font-black text-emerald-700">Rp 4,520,000</h4>
                       </div>
                       <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                          <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Transactions</p>
                          <h4 className="text-2xl font-black text-blue-700">28 Orders</h4>
                       </div>
                       <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100">
                          <p className="text-[10px] font-black text-amber-400 uppercase mb-1">Shift Status</p>
                          <h4 className="text-2xl font-black text-amber-700">Active (4h)</h4>
                       </div>
                    </>
                  )}
               </div>

               <div className="mt-8 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <div className="flex justify-between items-center mb-4">
                     <p className="text-xs font-black text-slate-800 uppercase tracking-widest">Riwayat Aktivitas Terakhir</p>
                     <button className="text-[10px] font-black text-primary uppercase">Lihat Log Lengkap</button>
                  </div>
                  <div className="space-y-4">
                     {[
                        { action: 'Login ke sistem', time: '2 menit yang lalu' },
                        { action: 'Finalisasi transaksi #INV-0988', time: '1 jam yang lalu' },
                        { action: 'Update stok bahan baku', time: '3 jam yang lalu' },
                     ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-slate-200/50 last:border-0">
                           <span className="text-sm font-bold text-slate-600">{log.action}</span>
                           <span className="text-[10px] font-bold text-slate-400 uppercase">{log.time}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>

         {/* 3. Right Column: Security & Settings */}
         <div className="xl:col-span-4 space-y-8">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 flex flex-col h-full">
               <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                  <Settings size={18} className="text-primary" /> Keamanan Akun
               </h3>
               
               <div className="space-y-4 flex-1">
                  <button className="w-full p-5 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 rounded-[1.75rem] transition-all flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-primary transition-colors">
                           <Key size={18} />
                        </div>
                        <div className="text-left">
                           <p className="text-sm font-black text-slate-800 uppercase tracking-tighter">Ubah Password</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Update kredensial login</p>
                        </div>
                     </div>
                     <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </button>

                  <button className="w-full p-5 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 rounded-[1.75rem] transition-all flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-primary transition-colors">
                           <Smartphone size={18} />
                        </div>
                        <div className="text-left">
                           <p className="text-sm font-black text-slate-800 uppercase tracking-tighter">Login 2-Faktor</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Tingkatkan keamanan</p>
                        </div>
                     </div>
                     <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </button>

                  <button className="w-full p-5 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 rounded-[1.75rem] transition-all flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-primary transition-colors">
                           <Bell size={18} />
                        </div>
                        <div className="text-left">
                           <p className="text-sm font-black text-slate-800 uppercase tracking-tighter">Notifikasi Login</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Alert setiap sesi aktif</p>
                        </div>
                     </div>
                     <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </button>
               </div>

               <div className="mt-10 p-6 bg-slate-900 rounded-3xl text-white relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-20 h-20 bg-white/5 rounded-bl-full"></div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-primary-light mb-2">Punya Kendala?</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4">Hubungi Super Admin jika terdapat kesalahan data atau akses role.</p>
                  <button className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">Hubungi Support</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;
