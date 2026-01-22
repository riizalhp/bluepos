
import React from 'react';
import { NavSection } from '../../types';
import { 
  Landmark, BookOpen, FileSpreadsheet, Scale, 
  ArrowUpRight, ArrowDownLeft, Wallet, Calculator,
  Plus, Search, Filter, History
} from 'lucide-react';

interface AccountingProps {
  view: NavSection;
}

const ChartOfAccounts = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="flex justify-between items-center">
       <h3 className="text-xl font-bold text-slate-800">Chart of Accounts</h3>
       <button className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
         <Plus size={18} /> New Account
       </button>
    </div>
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
       <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
             <tr>
                <th className="p-5 pl-8">Account Name</th>
                <th className="p-5">Code</th>
                <th className="p-5">Category</th>
                <th className="p-5 text-right pr-8">Balance</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-sm">
             {[
               { name: 'Cash in Hand', code: '1001', cat: 'Asset', bal: 15450000 },
               { name: 'Bank BCA', code: '1002', cat: 'Asset', bal: 125000000 },
               { name: 'Accounts Receivable', code: '1200', cat: 'Asset', bal: 8750000 },
               { name: 'Accounts Payable', code: '2100', cat: 'Liability', bal: 34500000 },
               { name: 'Sales Revenue', code: '4001', cat: 'Income', bal: 450000000 },
               { name: 'Electricity Expense', code: '6001', cat: 'Expense', bal: 1200000 },
             ].map((acc, i) => (
               <tr key={i} className="hover:bg-slate-50 transition">
                  <td className="p-5 pl-8 font-bold text-slate-800">{acc.name}</td>
                  <td className="p-5 font-mono text-xs text-slate-400">{acc.code}</td>
                  <td className="p-5"><span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${acc.cat === 'Asset' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>{acc.cat}</span></td>
                  <td className="p-5 text-right pr-8 font-black text-slate-900">Rp {acc.bal.toLocaleString()}</td>
               </tr>
             ))}
          </tbody>
       </table>
    </div>
  </div>
);

const Accounting: React.FC<AccountingProps> = ({ view }) => {
  const renderContent = () => {
    switch (view) {
      case NavSection.Acc_COA: return <ChartOfAccounts />;
      case NavSection.Acc_Journal: return <div className="p-10 text-center text-slate-400 font-bold">Journal Ledger View Coming Soon</div>;
      case NavSection.Acc_BalanceSheet: return <div className="p-10 text-center text-slate-400 font-bold">Balance Sheet Report Coming Soon</div>;
      default: return (
        <div className="space-y-8 animate-fade-in">
           {/* Summary Cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-50 text-primary rounded-2xl"><Landmark size={24}/></div>
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">Assets</p>
                 <h3 className="text-2xl font-black text-slate-900">Rp 1.45B</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-red-50 text-red-600 rounded-2xl"><Scale size={24}/></div>
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">Liabilities</p>
                 <h3 className="text-2xl font-black text-slate-900">Rp 420M</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                 <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><Wallet size={24}/></div>
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">Net Income</p>
                 <h3 className="text-2xl font-black text-emerald-600">Rp 128M</h3>
              </div>
              <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white">
                 <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-white/10 text-primary-light rounded-2xl"><Calculator size={24}/></div>
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase mb-1">Equity</p>
                 <h3 className="text-2xl font-black">Rp 1.03B</h3>
              </div>
           </div>

           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                <History size={20} className="text-primary" /> Recent Journal Entries
              </h4>
              <div className="space-y-4">
                 {[
                   { date: '2023-10-25', ref: 'JE-0045', desc: 'Monthly Salary Payment', amount: 12500000, type: 'Credit' },
                   { date: '2023-10-25', ref: 'JE-0044', desc: 'Daily POS Sales Reconcile', amount: 8450000, type: 'Debit' },
                   { date: '2023-10-24', ref: 'JE-0043', desc: 'Supplier Payment - CV Jaya', amount: 3200000, type: 'Credit' },
                 ].map((je, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition">
                      <div className="flex items-center gap-4">
                         <div className={`p-2 rounded-xl ${je.type === 'Debit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                            {je.type === 'Debit' ? <ArrowDownLeft size={16}/> : <ArrowUpRight size={16}/>}
                         </div>
                         <div>
                            <p className="font-bold text-slate-800 text-sm">{je.desc}</p>
                            <p className="text-[10px] text-slate-400 uppercase font-black">{je.ref} • {je.date}</p>
                         </div>
                      </div>
                      <p className={`font-black ${je.type === 'Debit' ? 'text-emerald-600' : 'text-red-600'}`}>
                        {je.type === 'Debit' ? '+' : '-'} Rp {je.amount.toLocaleString()}
                      </p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
       <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Accounting Module</h2>
          <p className="text-sm text-slate-500 font-medium">Financial ledger and business accounting</p>
       </div>
       {renderContent()}
    </div>
  );
};

export default Accounting;
