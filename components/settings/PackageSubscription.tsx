
import React from 'react';
import { Shield, Calendar as CalendarIcon } from 'lucide-react';
import { FormHeader } from './Shared';

const PackageSubscription: React.FC = () => (
  <div className="p-10 space-y-10">
    <FormHeader title="Your Subscription" icon={Shield} />
    <div className="bg-primary-gradient rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
       <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-[80px] -mr-40 -mt-40"></div>
       <div className="absolute left-0 bottom-0 w-64 h-64 bg-primary-dark/20 rounded-full blur-[60px] -ml-32 -mb-32"></div>
       
       <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
             <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">Active Plan</span>
             <h4 className="text-5xl font-black mt-4 tracking-tighter">Enterprise Pro</h4>
             <p className="text-blue-100 font-medium mt-2 flex items-center gap-2">
                <CalendarIcon size={16} /> Renew on 15 Dec 2025
             </p>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
             <button className="bg-white text-primary px-10 py-4 rounded-[1.5rem] font-black shadow-xl transition hover:scale-105 active:scale-95 text-sm uppercase tracking-widest">Upgrade Plan</button>
             <button className="bg-white/10 text-white px-10 py-4 rounded-[1.5rem] font-black backdrop-blur-md border border-white/20 transition hover:bg-white/20 text-sm uppercase tracking-widest">Billing History</button>
          </div>
       </div>

       <div className="mt-12 pt-10 border-t border-white/10 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><p className="text-[10px] font-bold text-blue-100/60 uppercase">Outlets</p><p className="text-xl font-black">Unlimited</p></div>
          <div><p className="text-[10px] font-bold text-blue-100/60 uppercase">Products</p><p className="text-xl font-black">Unlimited</p></div>
          <div><p className="text-[10px] font-bold text-blue-100/60 uppercase">Staff</p><p className="text-xl font-black">50 Seats</p></div>
          <div><p className="text-[10px] font-bold text-blue-100/60 uppercase">Support</p><p className="text-xl font-black">24/7 Priority</p></div>
       </div>
    </div>
  </div>
);

export default PackageSubscription;
