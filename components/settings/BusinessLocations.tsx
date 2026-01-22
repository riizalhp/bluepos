
import React from 'react';
import { MapPin, Edit, Trash2 } from 'lucide-react';
import { FormHeader } from './Shared';

const BusinessLocations: React.FC = () => (
  <div className="p-10 space-y-6">
    <FormHeader title="Business Locations" icon={MapPin} />
    <div className="overflow-x-auto border border-slate-100 rounded-[2rem]">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50/50">
          <tr>
            <th className="p-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Location Name</th>
            <th className="p-5 text-[10px] uppercase font-black text-slate-400 tracking-widest">Location ID</th>
            <th className="p-5 text-[10px] uppercase font-black text-slate-400 tracking-widest text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          <tr>
            <td className="p-5 text-sm font-bold text-slate-800">Main HQ (Jakarta)</td>
            <td className="p-5 text-xs font-mono text-slate-400">LOC0001</td>
            <td className="p-5 flex justify-center gap-2">
              <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition"><Edit size={16}/></button>
              <button className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition"><Trash2 size={16}/></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default BusinessLocations;
