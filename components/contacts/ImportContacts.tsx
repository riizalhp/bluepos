
import React from 'react';
import { Upload, Download, FileText, AlertCircle } from 'lucide-react';

export const ImportContacts: React.FC = () => {
  
  const columns = [
    { num: 1, name: 'Contact type', required: true, instr: 'Available Options: 1 = Customer, 2 = Supplier, 3 = Both' },
    { num: 2, name: 'Prefix', required: false, instr: '' },
    { num: 3, name: 'First Name', required: true, instr: '' },
    { num: 4, name: 'Middle name', required: false, instr: '' },
    { num: 5, name: 'Last Name', required: false, instr: '' },
    { num: 6, name: 'Business Name', required: 'conditional', instr: 'Required if contact type is supplier or both' },
    { num: 7, name: 'Contact ID', required: false, instr: 'Leave blank to auto generate Contact ID' },
    { num: 8, name: 'Tax number', required: false, instr: '' },
    { num: 9, name: 'Opening Balance', required: false, instr: '' },
    { num: 10, name: 'Pay term', required: 'conditional', instr: 'Required if contact type is supplier or both' },
    { num: 11, name: 'Pay term period', required: 'conditional', instr: 'Available Options: days and months' },
    { num: 12, name: 'Credit Limit', required: false, instr: '' },
    { num: 13, name: 'Email', required: false, instr: '' },
    { num: 14, name: 'Mobile', required: true, instr: '' },
    { num: 15, name: 'Alternate contact number', required: false, instr: '' },
    { num: 16, name: 'Landline', required: false, instr: '' },
    { num: 17, name: 'City', required: false, instr: '' },
    { num: 18, name: 'State', required: false, instr: '' },
    { num: 19, name: 'Country', required: false, instr: '' },
    { num: 20, name: 'Address line 1', required: false, instr: '' },
    { num: 21, name: 'Address line 2', required: false, instr: '' },
    { num: 22, name: 'Zip Code', required: false, instr: '' },
    { num: 23, name: 'Date of birth', required: false, instr: 'Format Y-m-d (2025-12-12)' },
    { num: 24, name: 'Custom Field 1', required: false, instr: '' },
    { num: 25, name: 'Custom Field 2', required: false, instr: '' },
    { num: 26, name: 'Custom Field 3', required: false, instr: '' },
    { num: 27, name: 'Custom Field 4', required: false, instr: '' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Import Contacts</h2>
          <p className="text-sm text-gray-500 mt-1">Import customers and suppliers via CSV</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">1. Upload File</h3>
            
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
               <button className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-bold shadow-md hover:bg-purple-700 transition flex items-center gap-2">
                  <Upload size={18} /> Submit
               </button>
            </div>
          </div>

          {/* Download Template */}
          <div className="space-y-4">
             <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">2. Download Template</h3>
             <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Download the standard template file to ensure your data is formatted correctly.</p>
                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm shadow-sm"
                >
                   <Download size={18} /> Download template file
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
               <p className="font-semibold mb-1">Follow the instructions carefully before importing the file.</p>
               <p>The columns of the file should be in the following order.</p>
            </div>
         </div>

         <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
               <thead className="bg-gray-50 text-gray-800 uppercase text-xs font-bold tracking-wider">
                  <tr>
                     <th className="p-3 border-b border-r border-gray-200 w-32 text-center">Column Number</th>
                     <th className="p-3 border-b border-r border-gray-200 w-64">Column Name</th>
                     <th className="p-3 border-b border-gray-200">Instruction</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {columns.map((col, index) => (
                     <tr key={index} className="hover:bg-gray-50 transition">
                        <td className="p-3 border-r border-gray-100 text-center font-medium text-gray-600 bg-gray-50/30">
                           {col.num}
                        </td>
                        <td className="p-3 border-r border-gray-100 font-semibold text-gray-700">
                           {col.name}
                           {col.required === true && <span className="text-red-500 ml-1 text-xs">(Required)</span>}
                           {col.required === false && <span className="text-gray-400 ml-1 text-xs font-normal">(Optional)</span>}
                           {col.required === 'conditional' && <span className="text-orange-500 ml-1 text-xs font-normal">*</span>}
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
