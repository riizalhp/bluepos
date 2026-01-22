
import React from 'react';
import { Download, Upload, FileSpreadsheet, AlertCircle, Info, FileText, CheckCircle2 } from 'lucide-react';

export const UpdatePrice: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Update Product Price</h2>
          <p className="text-sm text-gray-500 mt-1">Bulk update product prices using Excel/CSV</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Actions (Export & Import) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* 1. Export Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <Download size={20} className="text-blue-600" /> 
              1. Export Product Prices
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Download the file containing current product prices. This file includes Product Name, SKU, Purchase Price, Selling Price (Exc/Inc Tax), and Selling Price Group.
            </p>
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-blue-200 text-blue-700 rounded-xl font-bold hover:bg-blue-50 hover:border-blue-300 transition shadow-sm">
              <FileSpreadsheet size={20} />
              Export Product Prices
            </button>
          </div>

          {/* 2. Import Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <Upload size={20} className="text-purple-600" /> 
              2. File to Import
            </h3>
            
            <div className="space-y-4">
               <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Updated File</label>
                 <div className="flex flex-col sm:flex-row gap-4">
                   <input 
                     type="file" 
                     accept=".csv, .xlsx"
                     className="block w-full text-sm text-gray-500
                       file:mr-4 file:py-2.5 file:px-4
                       file:rounded-lg file:border-0
                       file:text-sm file:font-semibold
                       file:bg-blue-50 file:text-blue-700
                       hover:file:bg-blue-100
                       border border-gray-300 rounded-lg cursor-pointer bg-gray-50 p-1
                     "
                   />
                 </div>
                 <p className="text-xs text-gray-500 mt-2">Allowed formats: .csv, .xlsx</p>
               </div>

               <div className="pt-4 border-t border-gray-50">
                  <button className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-md hover:bg-blue-700 transition flex items-center justify-center gap-2">
                     <Upload size={18} /> Submit
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column: Instructions */}
        <div className="xl:col-span-1">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 sticky top-6">
             <h3 className="font-bold text-lg text-blue-800 mb-4 flex items-center gap-2">
                <Info size={20} /> Instructions
             </h3>
             
             <div className="space-y-4">
                <div className="flex gap-3 items-start">
                   <div className="w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
                   <div>
                      <p className="text-sm font-bold text-blue-900">Export product prices</p>
                      <p className="text-xs text-blue-700 mt-1">Export product prices by clicking the Export button to get the current data.</p>
                   </div>
                </div>

                <div className="flex gap-3 items-start">
                   <div className="w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
                   <div>
                      <p className="text-sm font-bold text-blue-900">Make changes</p>
                      <p className="text-xs text-blue-700 mt-1">Make changes in product price including tax & selling price groups in the downloaded file.</p>
                   </div>
                </div>

                <div className="flex gap-3 items-start p-3 bg-orange-50 border border-orange-100 rounded-lg">
                   <AlertCircle size={20} className="text-orange-600 shrink-0 mt-0.5" />
                   <div>
                      <p className="text-sm font-bold text-orange-800">Important Warning</p>
                      <p className="text-xs text-orange-700 mt-1">
                        <strong>Do not change</strong> any product name, SKU & headers. If changed, the file cannot be imported correctly.
                      </p>
                   </div>
                </div>

                <div className="flex gap-3 items-start">
                   <div className="w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
                   <div>
                      <p className="text-sm font-bold text-blue-900">Import the file</p>
                      <p className="text-xs text-blue-700 mt-1">After making changes, upload the file in the "File to Import" section and click Submit.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
