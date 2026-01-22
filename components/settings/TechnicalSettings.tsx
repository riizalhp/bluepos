
import React from 'react';
import { FileText, Barcode, Printer } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, SelectInput, ToggleSwitch } from './Shared';

export const InvoiceSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Invoice Layouts" icon={FileText} />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="Default Layout">
          <SelectInput><option>Classic</option><option>Elegant</option><option>Detailed</option></SelectInput>
       </InputGroup>
       <ToggleSwitch label="Show Logo on Invoice" defaultChecked />
       <ToggleSwitch label="Show Business Phone" defaultChecked />
    </div>
  </div>
);

export const BarcodeSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Barcode Generator" icon={Barcode} colorClass="text-slate-700" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="Barcode Type">
          <SelectInput><option>C128</option><option>EAN13</option></SelectInput>
       </InputGroup>
       <InputGroup label="Continuous Feed Paper Width">
          <TextInput placeholder="e.g. 58mm" />
       </InputGroup>
    </div>
  </div>
);

export const PrinterSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Receipt Printers" icon={Printer} />
    <div className="bg-slate-50 p-10 rounded-[2rem] text-center border-2 border-dashed border-slate-200">
       <Printer size={48} className="mx-auto text-slate-300 mb-4" />
       <p className="font-bold text-slate-500">No printers configured.</p>
       <button className="mt-4 bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg">Add Network Printer</button>
    </div>
  </div>
);
