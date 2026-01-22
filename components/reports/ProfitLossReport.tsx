
import React, { useState } from 'react';
import { 
  FileText, FileSpreadsheet, Download, Printer, Filter, 
  Calendar, MapPin, TrendingUp, TrendingDown, DollarSign,
  ChevronDown, ArrowRight, Info
} from 'lucide-react';

const ANALYSIS_TABS = [
  'Produk', 'Kategori', 'Brand', 'Lokasi', 'Faktur', 'Tanggal', 'Pelanggan', 'Staf'
];

export const ProfitLossReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Produk');
  const [location, setLocation] = useState('Semua Lokasi');

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Laporan Laba Rugi</h2>
          <p className="text-sm text-gray-500">Ikhtisar performa keuangan bisnis Anda</p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
           <div className="relative">
              <select className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 appearance-none min-w-[160px]">
                 <option>Semua Lokasi</option>
                 <option>Cabang Utama</option>
              </select>
              <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <div className="relative">
              <select className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 appearance-none min-w-[160px]">
                 <option>Bulan Ini</option>
                 <option>Tahun Ini</option>
              </select>
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <div className="flex bg-white border border-gray-200 rounded-lg p-1">
              <button className="p-2 text-gray-600 hover:text-blue-600 transition" title="Print"><Printer size={18} /></button>
              <button className="p-2 text-gray-600 hover:text-green-600 transition" title="Excel"><FileSpreadsheet size={18} /></button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
            <div>
               <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">HPP (Modal Barang)</p>
               <h3 className="text-2xl font-bold text-gray-900">Rp 12,4 Juta</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400 italic">
               Stok Awal + Pembelian - Stok Akhir
            </div>
         </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
            <div>
               <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">Laba Kotor</p>
               <h3 className="text-2xl font-bold text-blue-700">Rp 45,2 Juta</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400 italic">
               Total Penjualan - HPP
            </div>
         </div>

         <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
            <div>
               <p className="text-sm font-bold text-green-100 uppercase tracking-wider mb-2 flex items-center gap-2">
                  Laba Bersih
               </p>
               <h3 className="text-3xl font-extrabold">Rp 28,5 Juta</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 text-xs text-green-50 font-medium italic">
               Laba Kotor - (Biaya + Gaji + Pajak)
            </div>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
               <FileText size={18} className="text-blue-600" /> Analisis Detail Keuntungan
            </h3>
         </div>
         
         <div className="flex overflow-x-auto border-b border-gray-100 scrollbar-hide">
            {ANALYSIS_TABS.map((tab) => (
               <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors relative
                     ${activeTab === tab 
                        ? 'text-blue-600 bg-white' 
                        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                     }`}
               >
                  Berdasarkan {tab}
                  {activeTab === tab && (
                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                  )}
               </button>
            ))}
         </div>

         <div className="p-6">
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
                     <tr>
                        <th className="p-3 border-b border-gray-200">{activeTab}</th>
                        <th className="p-3 border-b border-gray-200 text-right">Laba Kotor</th>
                        <th className="p-3 border-b border-gray-200 text-right">Tren</th>
                     </tr>
                  </thead>
                  <tbody className="text-sm">
                     {[
                       { name: 'Kopi Susu Gula Aren', gross: 4375000 },
                       { name: 'Karamel Latte', gross: 3200000 },
                       { name: 'Susu Oat 1L', gross: 1200000 },
                     ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 border-b border-gray-100 last:border-0 transition">
                           <td className="p-3 font-medium text-gray-800">{item.name}</td>
                           <td className="p-3 text-right font-bold text-green-600">{formatCurrency(item.gross)}</td>
                           <td className="p-3 text-right">
                              <span className="inline-flex items-center gap-1 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
                                 <TrendingUp size={12} /> Naik
                              </span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};
