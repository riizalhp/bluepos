
import React from 'react';
import { Upload, Download, FileText, AlertCircle, FileSpreadsheet } from 'lucide-react';

const IMPORT_COLUMNS = [
  { num: 1, name: 'Date', required: true, instr: 'Format: Y-m-d (e.g. 2023-12-25)' },
  { num: 2, name: 'Reference No', required: false, instr: 'Leave blank to auto generate' },
  { num: 3, name: 'Expense Category', required: true, instr: 'Must match existing category name' },
  { num: 4, name: 'Location', required: false, instr: 'Business Location Name' },
  { num: 5, name: 'Payment Status', required: true, instr: 'Paid, Due, or Partial' },
  { num: 6, name: 'Total Amount', required: true, instr: 'Numeric value' },
  { num: 7, name: 'Expense Note', required: false, instr: '' },
  { num: 8, name: 'Expense For', required: false, instr: 'Contact/Employee Name' },
];

export const ImportExpenses: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Import Expenses</h2>
          <p className="text-sm text-gray-500 mt-1">Bulk upload operational costs via CSV</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-2">
               <Upload size={18} className="text-blue-600" /> 1. Upload File
            </h3>
            <div className="space-y-3">
               <label className="block text-sm font-semibold text-gray-700">File To Import</label>
               <input type="file" accept=".csv" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 p-1" />
               <p className="text-xs text-gray-500">Supported format: .csv</p>
            </div>
            <div className="pt-2">
               <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition flex items-center gap-2">
                  <Upload size={18} /> Submit
               </button>
            </div>
          </div>

          <div className="space-y-4">
             <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-2">
                <Download size={18} className="text-green-600" /> 2. Download Template
             </h3>
             <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Download the standard template file to ensure your data is formatted correctly.</p>
                <a href="#" className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm shadow-sm">
                   <FileSpreadsheet size={18} /> Download template file
                </a>
             </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-blue-600" /> Instructions
         </h3>
         <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle size={20} className="text-blue-600 mt-0.5 shrink-0" />
            <div className="text-sm text-blue-800">
               <p className="font-semibold mb-1">Follow the instructions carefully before importing the file.</p>
               <p>The columns of the file should be in the following order.</p>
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
                        <td className="p-3 border-r border-gray-100 text-center font-medium text-gray-600 bg-gray-50/30">{col.num}</td>
                        <td className="p-3 border-r border-gray-100 font-semibold text-gray-700">
                           {col.name} {col.required && <span className="text-red-500 ml-1 text-xs">(Required)</span>}
                        </td>
                        <td className="p-3 text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">{col.instr}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
