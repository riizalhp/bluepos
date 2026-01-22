
import React from 'react';
import { LayoutGrid, Utensils } from 'lucide-react';
import { FormHeader, ToggleSwitch } from './Shared';

export const TableSettings: React.FC = () => (
  <div className="p-10 space-y-6 animate-fade-in">
    <FormHeader title="Floor & Table Layout" icon={LayoutGrid} />
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
       {['T1 (2P)', 'T2 (2P)', 'T3 (4P)', 'VIP 01', 'VIP 02', 'Garden 1'].map(table => (
          <div key={table} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center justify-center gap-2 group hover:bg-white hover:border-primary transition-all cursor-pointer">
             <span className="font-black text-slate-900">{table}</span>
             <span className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-primary">Configure</span>
          </div>
       ))}
    </div>
  </div>
);

export const ServiceSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Types of Service" icon={Utensils} colorClass="text-orange-500" />
    <div className="space-y-4">
       <ToggleSwitch label="Dine-in" description="Enable table assignment and service staff" defaultChecked />
       <ToggleSwitch label="Takeaway" description="Simplified checkout without tables" defaultChecked />
       <ToggleSwitch label="Delivery" description="Enable shipping address and courier assignment" defaultChecked />
    </div>
  </div>
);
