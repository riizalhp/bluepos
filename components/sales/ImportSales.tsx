
import React, { useState } from 'react';
import { 
  Upload, Download, FileText, AlertCircle, 
  FileSpreadsheet, CheckCircle, X, History, HelpCircle,
  AlertTriangle
} from 'lucide-react';

const IMPORTABLE_FIELDS = [
  { field: 'Invoice No.', instruction: 'Leave blank to auto-generate if Invoice Scheme is set to default.' },
  { field: 'Customer Name', instruction: 'Name of the customer.' },
  { field: 'Customer Phone Number', instruction: 'Required if Email is missing. Format: digits only preferred.' },
  { field: 'Customer Email', instruction: 'Required if Phone is missing.' },
  { field: 'Sale Date', instruction: 'Format: "Y-m-d H:i:s" (e.g., 2023-07-15 17:45:32).', required: true },
  { field: 'Product Name', instruction: 'Required if SKU is missing. Must match existing product name exactly.' },
  { field: 'Product SKU', instruction: 'Required if Product Name is missing. Must match existing SKU exactly.', required: true },
  { field: 'Quantity', instruction: 'Positive number. Cannot be zero.', required: true },
  { field: 'Product Unit', instruction: 'Unit of the product (e.g., Pc, Kg).' },
  { field: 'Unit Price', instruction: 'Selling price per unit.' },
  { field: 'Item Tax', instruction: 'Tax amount per item.' },
  { field: 'Item Discount', instruction: 'Discount amount per item.' },
  { field: 'Item Description', instruction: 'Note for the specific line item.' },
  { field: 'Order Total', instruction: 'Final total of the invoice.' },
  { field: 'Types of Service', instruction: 'Dine-in, Takeaway, or Delivery.' },
  { field: 'Custom Field 1-4', instruction: 'Optional custom data.' },
];

const MOCK_HISTORY = [
  { id: 1, batch: 'BATCH-20231025-001', time: '2023-10-25 14:30', by: 'Mr Demo Admin', count: 150, status: 'Success' },
  { id: 2, batch: 'BATCH-20231024-005', time: '2023-10-24 09:15', by: 'Sarah Cashier', count: 45, status: 'Success' },
  { id: 3, batch: 'BATCH-20231023-002', time: '2023-10-23 11:00', by: 'Mr Demo Admin', count: 0, status: 'Failed' },
];

export const ImportSales: React.FC = () => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Import Sales</h2>
          <p className="text-sm text-gray-500 mt-1">Bulk upload sales data from external sources</p>
        </div>
      </div>

      {/* Main Upload Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Upload & Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
               <Upload size={20} className="text-blue-600" /> 1. Upload File
            </h3>
            
            <div className="space-y-6">
               <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">File To Import</label>
                 <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-blue-50 hover:border-blue-300 transition group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload size={32} className="text-gray-400 group-hover:text-blue-500 mb-2 transition" />
                        <p className="text-sm text-gray-500 group-hover:text-blue-700 font-medium">
                          {fileName ? fileName : "Click to upload Excel file (.xlsx / .xls)"}
                        </p>
                    </div>
                    <input type="file" accept=".xlsx, .xls" className="hidden" onChange={handleFileChange} />
                 </label>
               </div>

               <div className="flex items-center gap-4">
                  <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition flex items-center gap-2">
                     <Upload size={18} /> Upload and Review
                  </button>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
                <Download size={20} className="text-green-600" /> 2. Download Template
             </h3>
             <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 bg-green-50 border border-green-100 rounded-lg">
                <div className="text-sm text-green-800">
                   <p className="font-bold">Recommended!</p>
                   <p>Use the template to avoid mapping errors and ensure data integrity.</p>
                </div>
                <button className="px-4 py-2 bg-white text-green-700 border border-green-200 rounded-lg font-bold shadow-sm hover:bg-green-50 transition flex items-center gap-2 whitespace-nowrap">
                   <FileSpreadsheet size={18} /> Download Template
                </button>
             </div>
          </div>
        </div>

        {/* Right: Instructions */}
        <div className="lg:col-span-1">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                 <HelpCircle size={20} className="text-purple-600" /> Instructions
              </h3>
              <ol className="list-decimal pl-5 space-y-3 text-sm text-gray-600">
                 <li>Upload sales data in Excel format (.xlsx).</li>
                 <li>Choose business location and column by which sell lines will be grouped.</li>
                 <li>Map the columns from your Excel file to the system fields.</li>
                 <li>Review valid and invalid rows before final import.</li>
              </ol>

              <div className="mt-6 p-4 bg-orange-50 border border-orange-100 rounded-lg">
                 <h4 className="text-sm font-bold text-orange-800 flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} /> Important Notes
                 </h4>
                 <ul className="list-disc pl-4 space-y-1 text-xs text-orange-700">
                    <li>Products <strong>MUST</strong> exist in the system before import.</li>
                    <li><strong>Product SKU</strong> must match exactly.</li>
                    <li>Date format must be <strong>Y-m-d H:i:s</strong>.</li>
                    <li><strong>Quantity</strong> cannot be empty or zero.</li>
                 </ul>
              </div>
           </div>
        </div>
      </div>

      {/* Field Mapping Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-slate-600" /> Importable Fields Documentation
         </h3>
         <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
               <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-bold tracking-wider">
                  <tr>
                     <th className="p-3 border-b border-r border-gray-200 w-1/4">Field Name</th>
                     <th className="p-3 border-b border-gray-200">Instructions / Constraints</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {IMPORTABLE_FIELDS.map((item, idx) => (
                     <tr key={idx} className="hover:bg-gray-50 transition">
                        <td className="p-3 border-r border-gray-100 font-semibold text-gray-700">
                           {item.field}
                           {item.required && <span className="text-red-500 ml-1">*</span>}
                        </td>
                        <td className="p-3 text-gray-600">{item.instruction}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Import History */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <History size={20} className="text-gray-600" /> Import History
         </h3>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
               <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-bold tracking-wider">
                  <tr>
                     <th className="p-4 border-b border-gray-200">Import Batch</th>
                     <th className="p-4 border-b border-gray-200">Import Time</th>
                     <th className="p-4 border-b border-gray-200">Created By</th>
                     <th className="p-4 border-b border-gray-200 text-center">Invoices</th>
                     <th className="p-4 border-b border-gray-200 text-center">Status</th>
                     <th className="p-4 border-b border-gray-200 text-center">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {MOCK_HISTORY.map((row) => (
                     <tr key={row.id} className="hover:bg-blue-50/50 transition">
                        <td className="p-4 font-medium text-blue-600">{row.batch}</td>
                        <td className="p-4 text-gray-600">{row.time}</td>
                        <td className="p-4 text-gray-800">{row.by}</td>
                        <td className="p-4 text-center font-bold">{row.count}</td>
                        <td className="p-4 text-center">
                           <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${row.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {row.status === 'Success' ? <CheckCircle size={12}/> : <AlertCircle size={12}/>}
                              {row.status}
                           </span>
                        </td>
                        <td className="p-4 text-center">
                           <button className="text-red-600 hover:bg-red-50 p-1.5 rounded transition" title="Revert Import">
                              <X size={16} />
                           </button>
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
