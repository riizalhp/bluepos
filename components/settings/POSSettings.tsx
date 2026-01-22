
import React from 'react';
import { Keyboard } from 'lucide-react';
import { FormHeader, ToggleSwitch } from './Shared';

const POSSettings: React.FC = () => (
  <div className="p-10 space-y-10">
    <FormHeader title="Cashier (POS) Configuration" icon={Keyboard} colorClass="text-blue-600" />
    
    <div className="space-y-6">
       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Behavior & Layout</h4>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ToggleSwitch label="Express Checkout" description="Auto-finalize with exact cash amount" defaultChecked />
          <ToggleSwitch label="Enable Transaction Date" description="Let cashiers edit the date of sale" />
          <ToggleSwitch label="Enable Service Staff" description="Assign servers/waiters to tables" defaultChecked />
          <ToggleSwitch label="Credit Sale Button" description="Show 'Hutang' button on POS footer" defaultChecked />
          <ToggleSwitch label="Disable Draft" description="Hide draft functionality for speed" />
       </div>
    </div>

    <div className="space-y-6">
       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Keyboard Shortcuts</h4>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { k: 'F1', d: 'Express Checkout' },
            { k: 'F2', d: 'Pay & Checkout' },
            { k: 'F3', d: 'Add Product' },
            { k: 'F4', d: 'Edit Discount' },
            { k: 'F10', d: 'Cancel Sale' },
            { k: 'F12', d: 'Finalize Payment' },
          ].map(item => (
            <div key={item.k} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
               <span className="text-xs font-bold text-slate-600">{item.d}</span>
               <span className="bg-white px-3 py-1 rounded-lg border border-slate-200 text-[10px] font-black text-primary shadow-sm">{item.k}</span>
            </div>
          ))}
       </div>
    </div>
  </div>
);

export default POSSettings;
