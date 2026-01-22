
import React from 'react';
import { Percent, AlertTriangle, Hash } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, NumberInput, ToggleSwitch } from './Shared';

const TaxSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Taxation & Compliance" icon={Percent} colorClass="text-orange-500" />
    
    <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100 flex items-start gap-4 mb-6">
       <AlertTriangle size={24} className="text-orange-500 shrink-0 mt-1" />
       <div className="text-sm text-orange-800">
          <p className="font-black uppercase tracking-widest text-[10px] mb-1">Regional Notice</p>
          <p className="font-medium">Pastikan pengaturan ini sesuai dengan aturan PPN/VAT lokal. Pajak yang dikonfigurasi di sini akan muncul otomatis pada struk belanja dan laporan keuangan.</p>
       </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
       <InputGroup label="Nama Pajak" helpText="Contoh: PPN atau VAT">
          <TextInput defaultValue="PPN" placeholder="Masukkan nama pajak" />
       </InputGroup>
       <InputGroup label="Nomor Pajak (NPWP/ID)" helpText="Nomor registrasi pajak bisnis">
          <TextInput placeholder="12.345.678.9-012.000" />
       </InputGroup>
       <InputGroup label="Default Persentase (%)" helpText="Tarif pajak standar">
          <div className="relative">
             <NumberInput defaultValue="11" className="pr-10" />
             <span className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-slate-300">%</span>
          </div>
       </InputGroup>
    </div>

    <div className="space-y-4 pt-6 border-t border-slate-50">
       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Opsi Lanjutan</h4>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ToggleSwitch 
            label="Enable Inline Tax" 
            description="Tampilkan kalkulasi pajak untuk setiap item di form pembelian dan penjualan" 
            defaultChecked 
          />
          <ToggleSwitch 
            label="Tax on Shipping" 
            description="Kenakan pajak pada biaya pengiriman/ongkir" 
          />
       </div>
    </div>
  </div>
);

export default TaxSettings;
