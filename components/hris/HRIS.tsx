
import React from 'react';
import { NavSection } from '../../types';
import { 
  Users2, Clock, Wallet, Calendar, ShieldCheck, 
  UserPlus, Search, Filter, History, CheckCircle2,
  TrendingUp, FileText, ChevronRight
} from 'lucide-react';

interface HRISProps {
  view: NavSection;
}

const HRIS: React.FC<HRISProps> = ({ view }) => {
  const renderContent = () => {
    switch (view) {
      case NavSection.HRIS_Attendance: return <div className="p-20 text-center text-slate-400 font-bold">Attendance Log & Biometric Integration Coming Soon</div>;
      case NavSection.HRIS_Payroll: return <div className="p-20 text-center text-slate-400 font-bold">Salary Slip & Tax (PPH21) Generator Coming Soon</div>;
      default: return (
        <div className="space-y-8 animate-fade-in">
           {/* HR Summary */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                 <div className="p-3 bg-blue-50 text-primary rounded-2xl w-fit mb-4"><Users2 size={24}/></div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Employees</p>
                 <h3 className="text-2xl font-black text-slate-900">42 Staff</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                 <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl w-fit mb-4"><Clock size={24}/></div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">On-Duty Today</p>
                 <h3 className="text-2xl font-black text-slate-900">38 Present</h3>
              </div>
              <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white">
                 <div className="p-3 bg-white/10 text-primary-light rounded-2xl w-fit mb-4"><Wallet size={24}/></div>
                 <p className="text-xs font-bold text-blue-200 uppercase mb-1">Payroll Estimate (MTD)</p>
                 <h3 className="text-2xl font-black">Rp 154.2M</h3>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Active Leaves */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                 <div className="flex justify-between items-center mb-6">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                       <Calendar size={18} className="text-orange-500" /> Active Leaves
                    </h4>
                    <button className="text-xs font-bold text-primary hover:underline">Manage All</button>
                 </div>
                 <div className="space-y-3">
                    {[
                      { name: 'Ani Wijaya', type: 'Annual Leave', duration: '3 Days', status: 'Approved' },
                      { name: 'Budi Santoso', type: 'Sick Leave', duration: '1 Day', status: 'Pending' },
                    ].map((leave, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition cursor-pointer">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 font-bold border border-slate-100">{leave.name.charAt(0)}</div>
                            <div>
                               <p className="font-bold text-slate-800 text-sm">{leave.name}</p>
                               <p className="text-[10px] text-slate-400 uppercase font-black">{leave.type} • {leave.duration}</p>
                            </div>
                         </div>
                         <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase border ${leave.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>{leave.status}</span>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Announcements / Tasks */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                 <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-blue-600" /> HR Task List
                 </h4>
                 <div className="space-y-4">
                    <label className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 cursor-pointer">
                       <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" />
                       <span className="text-xs font-bold text-slate-700">Process October monthly payroll</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer">
                       <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" />
                       <span className="text-xs font-bold text-slate-700">Interview for Barista position (3 candidates)</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer">
                       <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" />
                       <span className="text-xs font-bold text-slate-700">Update staff BPJS records</span>
                    </label>
                 </div>
              </div>
           </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Human Resources</h2>
            <p className="text-sm text-slate-500 font-medium">Manage organization structure and workforce</p>
          </div>
          <button className="bg-primary text-white px-6 py-2.5 rounded-2xl text-sm font-black flex items-center gap-2 shadow-lg shadow-primary/20">
            <UserPlus size={18} /> Onboard Staff
          </button>
       </div>
       {renderContent()}
    </div>
  );
};

export default HRIS;
