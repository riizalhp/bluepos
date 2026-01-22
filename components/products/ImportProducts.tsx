
import React from 'react';
import { Upload, Download, FileText, AlertCircle, FileSpreadsheet } from 'lucide-react';

const IMPORT_COLUMNS = [
  { num: 1, name: 'Product Name', required: true, instr: 'Name of the product' },
  { num: 2, name: 'Brand', required: false, instr: 'Name of the brand' },
  { num: 3, name: 'Unit', required: true, instr: 'Unit of measure (e.g. pc, kg, l)' },
  { num: 4, name: 'Category', required: false, instr: 'Product Category' },
  { num: 5, name: 'Sub Category', required: false, instr: 'Product Sub Category' },
  { num: 6, name: 'SKU', required: false, instr: 'Unique product identifier. Leave blank to auto-generate.' },
  { num: 7, name: 'Barcode Type', required: false, instr: 'Type of barcode (C128, C39, EAN-13, EAN-8, UPC-A, UPC-E, ITF-14)' },
  { num: 8, name: 'Manage Stock?', required: true, instr: '1 = Yes, 0 = No' },
  { num: 9, name: 'Alert Quantity', required: false, instr: 'Low stock alert threshold' },
  { num: 10, name: 'Expires in', required: false, instr: 'Number of days/months for expiry' },
  { num: 11, name: 'Expiry Period Unit', required: false, instr: 'Days or Months' },
  { num: 12, name: 'Applicable Tax', required: false, instr: 'Name of the tax' },
  { num: 13, name: 'Selling Price Tax Type', required: true, instr: 'inclusive or exclusive' },
  { num: 14, name: 'Product Type', required: true, instr: 'single or variable' },
  { num: 15, name: 'Variation Name', required: 'conditional', instr: 'Required if product type is variable (e.g. Size, Color)' },
  { num: 16, name: 'Variation Values', required: 'conditional', instr: 'Required if product type is variable. Separated by | (e.g. Red|Blue|Green)' },
  { num: 17, name: 'Variation SKUs', required: false, instr: 'SKU for each variation separated by |' },
  { num: 18, name: 'Purchase Price (Inc. Tax)', required: false, instr: 'Purchase price including tax' },
  { num: 19, name: 'Purchase Price (Ex. Tax)', required: false, instr: 'Purchase price excluding tax' },
  { num: 20, name: 'Profit Margin %', required: false, instr: 'Profit Margin Percentage' },
  { num: 21, name: 'Selling Price', required: false, instr: 'Final selling price' },
  { num: 22, name: 'Opening Stock', required: false, instr: 'Initial stock quantity' },
  { num: 23, name: 'Opening Stock Location', required: false, instr: 'Business Location Name for opening stock' },
  { num: 24, name: 'Expiry Date', required: false, instr: 'Stock expiry date (Format: YYYY-MM-DD)' },
  { num: 25, name: 'Enable Description/IMEI', required: false, instr: '1 = Yes, 0 = No' },
  { num: 26, name: 'Weight', required: false, instr: 'Product weight' },
  { num: 27, name: 'Rack', required: false, instr: 'Rack details' },
  { num: 28, name: 'Row', required: false, instr: 'Row details' },
  { num: 29, name: 'Position', required: false, instr: 'Position details' },
  { num: 30, name: 'Image', required: false, instr: 'Image URL or File Name' },
  { num: 31, name: 'Product Description', required: false, instr: 'Description of the product' },
  { num: 32, name: 'Custom Field 1', required: false, instr: 'Value for Custom Field 1' },
  { num: 33, name: 'Custom Field 2', required: false, instr: 'Value for Custom Field 2' },
  { num: 34, name: 'Custom Field 3', required: false, instr: 'Value for Custom Field 3' },
  { num: 35, name: 'Custom Field 4', required: false, instr: 'Value for Custom Field 4' },
  { num: 36, name: 'Not for Selling', required: false, instr: '1 = Yes, 0 = No' },
  { num: 37, name: 'Product Locations', required: false, instr: 'Comma separated location names where product is available' },
];

export const ImportProducts: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Import Products</h2>
          <p className="text-sm text-gray-500 mt-1">Bulk upload products via CSV</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-2">
               <Upload size={18} className="text-blue-600" /> 1. Upload File
            </h3>
            
            <div className="space-y-3">
               <label className="block text-sm font-semibold text-gray-700">File To Import</label>
               <input 
                 type="file" 
                 accept=".csv"
                 className="block w-full text-sm text-gray-500
                   file:mr-4 file:py-2.5 file:px-4
                   file:rounded-lg file:border-0
                   file:text-sm file:font-semibold
                   file:bg-blue-50 file:text-blue-700
                   hover:file:bg-blue-100
                   border border-gray-300 rounded-lg cursor-pointer bg-gray-50 p-1
                 "
               />
               <p className="text-xs text-gray-500">Supported format: .csv</p>
            </div>

            <div className="pt-2">
               <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition flex items-center gap-2">
                  <Upload size={18} /> Submit
               </button>
            </div>
          </div>

          {/* Download Template */}
          <div className="space-y-4">
             <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-2">
                <Download size={18} className="text-green-600" /> 2. Download Template
             </h3>
             <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Download the standard CSV template file to ensure your data is formatted correctly before importing.</p>
                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm shadow-sm"
                >
                   <FileSpreadsheet size={18} /> Download template file
                </a>
             </div>
          </div>

        </div>
      </div>

      {/* Instructions & Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-blue-600" /> Instructions
         </h3>
         
         <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle size={20} className="text-blue-600 mt-0.5 shrink-0" />
            <div className="text-sm text-blue-800">
               <p className="font-semibold mb-1">Important Notes:</p>
               <ul className="list-disc pl-4 space-y-1">
                  <li>Follow the instructions carefully before importing the file.</li>
                  <li>The columns of the file should be in the exact order listed below.</li>
                  <li>Do not rearrange or rename headers in the template file.</li>
               </ul>
            </div>
         </div>

         <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
               <thead className="bg-gray-50 text-gray-800 uppercase text-xs font-bold tracking-wider">
                  <tr>
                     <th className="p-3 border-b border-r border-gray-200 w-32 text-center">Column No</th>
                     <th className="p-3 border-b border-r border-gray-200 w-64">Column Name</th>
                     <th className="p-3 border-b border-gray-200">Instruction</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {IMPORT_COLUMNS.map((col, index) => (
                     <tr key={index} className="hover:bg-gray-50 transition">
                        <td className="p-3 border-r border-gray-100 text-center font-medium text-gray-600 bg-gray-50/30">
                           {col.num}
                        </td>
                        <td className="p-3 border-r border-gray-100 font-semibold text-gray-700">
                           {col.name}
                           {col.required === true && <span className="text-red-500 ml-1 text-xs font-bold">(Required)</span>}
                           {col.required === false && <span className="text-gray-400 ml-1 text-xs font-normal">(Optional)</span>}
                           {col.required === 'conditional' && <span className="text-orange-500 ml-1 text-xs font-bold">*</span>}
                        </td>
                        <td className="p-3 text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">
                           {col.instr}
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
