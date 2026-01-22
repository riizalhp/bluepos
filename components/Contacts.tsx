
import React, { useState } from 'react';
import { MOCK_CUSTOMER_GROUPS, MOCK_SUPPLIERS, MOCK_CUSTOMERS } from '../constants';
import { 
  Phone, MoreHorizontal, ArrowUpRight, ArrowDownLeft, 
  Plus, Upload, FileText, Download, Trash2, Edit,
  Search, FileSpreadsheet, Printer, Columns, ChevronLeft, ChevronRight, Eye, MoreVertical, Save
} from 'lucide-react';
import { Contact, CustomerGroup, Supplier, Customer } from '../types';

interface ContactsProps {
  view?: 'customers' | 'suppliers' | 'groups' | 'import';
}

const IMPORT_INSTRUCTIONS = [
  { num: 1, name: 'Contact type', required: true, instr: 'Available options: 1 = Customer, 2 = Supplier, 3 = Both' },
  { num: 2, name: 'Prefix', required: false, instr: 'Mr / Mrs / Miss' },
  { num: 3, name: 'First Name', required: true, instr: '' },
  { num: 4, name: 'Middle name', required: false, instr: '' },
  { num: 5, name: 'Last Name', required: false, instr: '' },
  { num: 6, name: 'Business Name', required: true, instr: 'Required if Contact Type is Supplier or Both' },
  { num: 7, name: 'Contact ID', required: false, instr: 'Leave empty to auto-generate' },
  { num: 8, name: 'Tax number', required: false, instr: '' },
  { num: 9, name: 'Opening Balance', required: false, instr: '' },
  { num: 10, name: 'Pay term', required: false, instr: '' },
  { num: 11, name: 'Pay term period', required: false, instr: 'Available options: days, months' },
  { num: 12, name: 'Credit Limit', required: false, instr: '' },
  { num: 13, name: 'Email', required: false, instr: '' },
  { num: 14, name: 'Mobile', required: true, instr: '' },
  { num: 15, name: 'Alternate Contact Number', required: false, instr: '' },
  { num: 16, name: 'Landline', required: false, instr: '' },
  { num: 17, name: 'City', required: false, instr: '' },
  { num: 18, name: 'State', required: false, instr: '' },
  { num: 19, name: 'Country', required: false, instr: '' },
  { num: 20, name: 'Landmark', required: false, instr: '' },
  { num: 21, name: 'Custom Field 1', required: false, instr: '' },
  { num: 22, name: 'Custom Field 2', required: false, instr: '' },
  { num: 23, name: 'Custom Field 3', required: false, instr: '' },
  { num: 24, name: 'Custom Field 4', required: false, instr: '' },
];

const Contacts: React.FC<ContactsProps> = ({ view = 'customers' }) => {
  // --- Groups State ---
  const [groups, setGroups] = useState<CustomerGroup[]>(MOCK_CUSTOMER_GROUPS);
  const [groupSearch, setGroupSearch] = useState('');
  const [groupPage, setGroupPage] = useState(1);
  const [groupPerPage, setGroupPerPage] = useState(10);
  const [showGroupColMenu, setShowGroupColMenu] = useState(false);
  const [isEditingGroup, setIsEditingGroup] = useState(false);
  
  const [visibleGroupColumns, setVisibleGroupColumns] = useState({
    name: true,
    percentage: true,
    sellingPriceGroup: true,
    action: true
  });

  const toggleGroupColumn = (key: keyof typeof visibleGroupColumns) => {
    setVisibleGroupColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // --- Suppliers State ---
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [supplierSearch, setSupplierSearch] = useState('');
  const [supplierPage, setSupplierPage] = useState(1);
  const [supplierPerPage, setSupplierPerPage] = useState(10);
  const [showSupplierColMenu, setShowSupplierColMenu] = useState(false);
  
  // --- Customers State ---
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerPage, setCustomerPage] = useState(1);
  const [customerPerPage, setCustomerPerPage] = useState(10);
  const [showCustomerColMenu, setShowCustomerColMenu] = useState(false);

  // Supplier Column Visibility
  const [visibleSupplierColumns, setVisibleSupplierColumns] = useState({
    action: true,
    contactId: true,
    businessName: true,
    name: true,
    email: true,
    taxNumber: true,
    payTerm: true,
    openingBalance: true,
    advanceBalance: true,
    addedOn: true,
  });

  // Customer Column Visibility
  const [visibleCustomerColumns, setVisibleCustomerColumns] = useState({
    action: true,
    contactId: true,
    businessName: true,
    name: true,
    email: true,
    taxNumber: true,
    creditLimit: true,
    payTerm: true,
    openingBalance: true,
    advanceBalance: true,
    addedOn: true,
    customerGroup: true
  });

  const toggleSupplierColumn = (key: keyof typeof visibleSupplierColumns) => {
    setVisibleSupplierColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCustomerColumn = (key: keyof typeof visibleCustomerColumns) => {
    setVisibleCustomerColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // --- Suppliers Logic ---
  const filteredSuppliers = suppliers.filter(s => 
    s.businessName.toLowerCase().includes(supplierSearch.toLowerCase()) || 
    s.name.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    s.contactId.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    s.email.toLowerCase().includes(supplierSearch.toLowerCase())
  );

  const totalSupplierPages = Math.ceil(filteredSuppliers.length / supplierPerPage);
  const supplierStartIndex = (supplierPage - 1) * supplierPerPage;
  const currentSuppliers = filteredSuppliers.slice(supplierStartIndex, supplierStartIndex + supplierPerPage);

  const deleteSupplier = (id: string) => {
    if(window.confirm('Are you sure you want to delete this supplier?')) {
        setSuppliers(prev => prev.filter(s => s.id !== id));
    }
  };

  // --- Customers Logic ---
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.businessName.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.contactId.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const totalCustomerPages = Math.ceil(filteredCustomers.length / customerPerPage);
  const customerStartIndex = (customerPage - 1) * customerPerPage;
  const currentCustomers = filteredCustomers.slice(customerStartIndex, customerStartIndex + customerPerPage);

  const deleteCustomer = (id: string) => {
    if(window.confirm('Are you sure you want to delete this customer?')) {
        setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };

  // --- Groups Logic ---
  const filteredGroups = groups.filter(g => 
    g.name.toLowerCase().includes(groupSearch.toLowerCase()) ||
    (g.sellingPriceGroup && g.sellingPriceGroup.toLowerCase().includes(groupSearch.toLowerCase()))
  );
  
  const totalGroupPages = Math.ceil(filteredGroups.length / groupPerPage);
  const groupStartIndex = (groupPage - 1) * groupPerPage;
  const currentGroups = filteredGroups.slice(groupStartIndex, groupStartIndex + groupPerPage);
  
  const deleteGroup = (id: string) => {
      if(window.confirm('Are you sure you want to delete this group?')) {
          setGroups(prev => prev.filter(g => g.id !== id));
      }
  };

  // --- RENDERERS ---

  if (view === 'suppliers') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
           <div>
             <h2 className="text-2xl font-bold text-gray-800">Suppliers</h2>
             <p className="text-sm text-gray-500 mt-1">Manage your supplier list and balances.</p>
           </div>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
             <Plus size={18} />
             Add
           </button>
        </div>

        {/* Filters & Tools */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
          {/* Top Toolbar */}
           <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
              {/* Export & Columns */}
              <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                 <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                    <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV">
                       <FileText size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel">
                       <FileSpreadsheet size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF">
                       <Download size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print">
                       <Printer size={18} />
                    </button>
                 </div>

                 <div className="relative">
                    <button 
                      onClick={() => setShowSupplierColMenu(!showSupplierColMenu)}
                      className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm"
                    >
                      <Columns size={16} />
                      <span>Column Visibility</span>
                    </button>
                    
                    {showSupplierColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                        {Object.keys(visibleSupplierColumns).map((key) => (
                          <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={visibleSupplierColumns[key as keyof typeof visibleSupplierColumns]}
                              onChange={() => toggleSupplierColumn(key as keyof typeof visibleSupplierColumns)}
                              className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2"
                            />
                            <span className="text-sm capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                 </div>
              </div>

              {/* Search */}
              <div className="w-full lg:w-64 relative">
                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search suppliers..." 
                   className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                   value={supplierSearch}
                   onChange={(e) => {
                     setSupplierSearch(e.target.value);
                     setSupplierPage(1);
                   }}
                 />
              </div>
           </div>

           {/* Entries Count */}
           <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Show</span>
                  <select 
                    className="border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"
                    value={supplierPerPage}
                    onChange={(e) => {
                      setSupplierPerPage(Number(e.target.value));
                      setSupplierPage(1);
                    }}
                  >
                     <option value={10}>10</option>
                     <option value={25}>25</option>
                     <option value={50}>50</option>
                     <option value={100}>100</option>
                  </select>
                  <span>entries</span>
               </div>
           </div>

           {/* Table */}
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                    <tr>
                       {visibleSupplierColumns.action && <th className="p-4 border-b border-gray-200">Action</th>}
                       {visibleSupplierColumns.contactId && <th className="p-4 border-b border-gray-200">Contact ID</th>}
                       {visibleSupplierColumns.businessName && <th className="p-4 border-b border-gray-200">Business Name</th>}
                       {visibleSupplierColumns.name && <th className="p-4 border-b border-gray-200">Name</th>}
                       {visibleSupplierColumns.email && <th className="p-4 border-b border-gray-200">Email</th>}
                       {visibleSupplierColumns.taxNumber && <th className="p-4 border-b border-gray-200">Tax Number</th>}
                       {visibleSupplierColumns.payTerm && <th className="p-4 border-b border-gray-200">Pay Term</th>}
                       {visibleSupplierColumns.openingBalance && <th className="p-4 border-b border-gray-200">Opening Balance</th>}
                       {visibleSupplierColumns.advanceBalance && <th className="p-4 border-b border-gray-200">Advance Balance</th>}
                       {visibleSupplierColumns.addedOn && <th className="p-4 border-b border-gray-200">Added On</th>}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 text-sm">
                    {currentSuppliers.length > 0 ? (
                       currentSuppliers.map((supplier) => (
                          <tr key={supplier.id} className="hover:bg-blue-50/50 transition">
                             {visibleSupplierColumns.action && (
                                <td className="p-4">
                                   <div className="relative group">
                                      <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition">
                                         Actions <MoreVertical size={12} />
                                      </button>
                                      {/* Dropdown (Hover based for demo) */}
                                      <div className="absolute left-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded shadow-lg z-10 hidden group-hover:block">
                                         <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700">
                                            <Eye size={14} /> View
                                         </button>
                                         <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-blue-600">
                                            <Edit size={14} /> Edit
                                         </button>
                                         <button onClick={() => deleteSupplier(supplier.id)} className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-red-600">
                                            <Trash2 size={14} /> Delete
                                         </button>
                                      </div>
                                   </div>
                                </td>
                             )}
                             {visibleSupplierColumns.contactId && <td className="p-4 font-medium text-gray-900">{supplier.contactId}</td>}
                             {visibleSupplierColumns.businessName && <td className="p-4 text-gray-800 font-semibold">{supplier.businessName}</td>}
                             {visibleSupplierColumns.name && <td className="p-4 text-gray-600">{supplier.name}</td>}
                             {visibleSupplierColumns.email && <td className="p-4 text-gray-500">{supplier.email}</td>}
                             {visibleSupplierColumns.taxNumber && <td className="p-4 text-gray-600">{supplier.taxNumber}</td>}
                             {visibleSupplierColumns.payTerm && (
                                <td className="p-4">
                                   <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">{supplier.payTerm}</span>
                                </td>
                             )}
                             {visibleSupplierColumns.openingBalance && <td className="p-4 text-gray-800">Rp {supplier.openingBalance.toLocaleString('id-ID')}</td>}
                             {visibleSupplierColumns.advanceBalance && <td className="p-4 text-gray-800">Rp {supplier.advanceBalance.toLocaleString('id-ID')}</td>}
                             {visibleSupplierColumns.addedOn && <td className="p-4 text-gray-500 text-xs">{supplier.addedOn}</td>}
                          </tr>
                       ))
                    ) : (
                       <tr>
                          <td colSpan={10} className="p-12 text-center text-gray-500">
                             <div className="flex flex-col items-center justify-center">
                                <Search size={48} className="text-gray-200 mb-2" />
                                <p>No suppliers found matching "{supplierSearch}"</p>
                             </div>
                          </td>
                       </tr>
                    )}
                 </tbody>
              </table>
           </div>

           {/* Footer / Pagination */}
           <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
             <div className="text-sm text-gray-500">
               Showing <span className="font-medium text-gray-900">{filteredSuppliers.length > 0 ? supplierStartIndex + 1 : 0}</span> to{' '}
               <span className="font-medium text-gray-900">{Math.min(supplierStartIndex + supplierPerPage, filteredSuppliers.length)}</span> of{' '}
               <span className="font-medium text-gray-900">{filteredSuppliers.length}</span> entries
             </div>

             <div className="flex items-center gap-1">
               <button 
                 onClick={() => setSupplierPage(prev => Math.max(prev - 1, 1))}
                 disabled={supplierPage === 1}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
               >
                 <ChevronLeft size={16} />
               </button>
               
               <div className="flex gap-1">
                 {Array.from({ length: totalSupplierPages }, (_, i) => i + 1).map((page) => (
                   <button
                     key={page}
                     onClick={() => setSupplierPage(page)}
                     className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition
                       ${supplierPage === page 
                         ? 'bg-blue-600 text-white shadow-sm' 
                         : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                   >
                     {page}
                   </button>
                 ))}
               </div>

               <button 
                 onClick={() => setSupplierPage(prev => Math.min(prev + 1, totalSupplierPages))}
                 disabled={supplierPage === totalSupplierPages || totalSupplierPages === 0}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
               >
                 <ChevronRight size={16} />
               </button>
             </div>
           </div>
        </div>
      </div>
    );
  }

  if (view === 'groups') {
    if (isEditingGroup) {
      return (
        <div className="space-y-6 animate-fade-in">
           <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Add Customer Group</h2>
              <button onClick={() => setIsEditingGroup(false)} className="text-gray-500 hover:text-gray-700 font-medium">Cancel</button>
           </div>
           
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-3xl">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); setIsEditingGroup(false); }}>
                 <div className="col-span-full">
                   <h3 className="font-bold text-lg text-gray-800 mb-4 pb-2 border-b border-gray-100">Group Details</h3>
                 </div>
                 
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Customer Group Name</label>
                    <input type="text" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. VIP" />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Calculation Percentage (%)</label>
                    <input type="number" className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. 10" />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price Group</label>
                    <select className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500">
                        <option value="">None</option>
                        <option value="retail">Retail</option>
                        <option value="wholesale">Wholesale</option>
                    </select>
                 </div>
                 
                 <div className="col-span-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea rows={3} className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500" placeholder="Brief description of this group..."></textarea>
                 </div>

                 <div className="col-span-full flex justify-end gap-3 mt-4">
                    <button type="button" onClick={() => setIsEditingGroup(false)} className="px-5 py-2.5 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md flex items-center gap-2 font-medium">
                      <Save size={18} /> Save Group
                    </button>
                 </div>
              </form>
           </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
         {/* Header */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Customer Groups</h2>
              <p className="text-sm text-gray-500 mt-1">All Customer Groups</p>
            </div>
            <button 
              onClick={() => setIsEditingGroup(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm"
            >
              <Plus size={18} />
              Add
            </button>
         </div>

         {/* Data Table Card */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
            {/* Toolbar */}
            <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
               {/* Exports & Visibility */}
               <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                  <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                     <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV"><FileText size={18} /></button>
                     <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                     <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF"><Download size={18} /></button>
                     <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print"><Printer size={18} /></button>
                  </div>

                  <div className="relative">
                    <button 
                      onClick={() => setShowGroupColMenu(!showGroupColMenu)}
                      className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm"
                    >
                      <Columns size={16} />
                      <span>Column Visibility</span>
                    </button>
                    
                    {showGroupColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                        {Object.keys(visibleGroupColumns).map((key) => (
                          <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={visibleGroupColumns[key as keyof typeof visibleGroupColumns]}
                              onChange={() => toggleGroupColumn(key as keyof typeof visibleGroupColumns)}
                              className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2"
                            />
                            <span className="text-sm capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
               </div>

               {/* Search */}
               <div className="w-full lg:w-64 relative">
                  <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search groups..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                    value={groupSearch}
                    onChange={(e) => {
                      setGroupSearch(e.target.value);
                      setGroupPage(1);
                    }}
                  />
               </div>
            </div>

            {/* Entries Select */}
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                   <span>Show</span>
                   <select 
                     className="border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"
                     value={groupPerPage}
                     onChange={(e) => {
                       setGroupPerPage(Number(e.target.value));
                       setGroupPage(1);
                     }}
                   >
                      <option value={10}>10</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                   </select>
                   <span>entries</span>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                    <tr>
                      {visibleGroupColumns.name && <th className="p-4 border-b border-gray-200">Customer Group Name</th>}
                      {visibleGroupColumns.percentage && <th className="p-4 border-b border-gray-200">Calculation Percentage (%)</th>}
                      {visibleGroupColumns.sellingPriceGroup && <th className="p-4 border-b border-gray-200">Selling Price Group</th>}
                      {visibleGroupColumns.action && <th className="p-4 border-b border-gray-200 text-center">Action</th>}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 text-sm">
                    {currentGroups.length > 0 ? (
                      currentGroups.map((group) => (
                        <tr key={group.id} className="hover:bg-blue-50/50 transition">
                           {visibleGroupColumns.name && <td className="p-4 font-bold text-gray-800">{group.name}</td>}
                           {visibleGroupColumns.percentage && <td className="p-4 text-gray-600">{group.percentage}%</td>}
                           {visibleGroupColumns.sellingPriceGroup && <td className="p-4 text-gray-600">{group.sellingPriceGroup || '-'}</td>}
                           {visibleGroupColumns.action && (
                              <td className="p-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <button onClick={() => setIsEditingGroup(true)} className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition font-medium text-xs">
                                     <Edit size={14} /> Edit
                                  </button>
                                  <button onClick={() => deleteGroup(group.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition font-medium text-xs">
                                     <Trash2 size={14} /> Delete
                                  </button>
                                </div>
                              </td>
                           )}
                        </tr>
                      ))
                    ) : (
                       <tr>
                          <td colSpan={4} className="p-12 text-center text-gray-500">
                             <div className="flex flex-col items-center justify-center">
                                <Search size={48} className="text-gray-200 mb-2" />
                                <p>No groups found matching "{groupSearch}"</p>
                             </div>
                          </td>
                       </tr>
                    )}
                 </tbody>
               </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
              <div className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-900">{filteredGroups.length > 0 ? groupStartIndex + 1 : 0}</span> to{' '}
                <span className="font-medium text-gray-900">{Math.min(groupStartIndex + groupPerPage, filteredGroups.length)}</span> of{' '}
                <span className="font-medium text-gray-900">{filteredGroups.length}</span> entries
              </div>

              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setGroupPage(prev => Math.max(prev - 1, 1))}
                  disabled={groupPage === 1}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
                >
                  <ChevronLeft size={16} />
                </button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalGroupPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setGroupPage(page)}
                      className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition
                        ${groupPage === page 
                          ? 'bg-blue-600 text-white shadow-sm' 
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setGroupPage(prev => Math.min(prev + 1, totalGroupPages))}
                  disabled={groupPage === totalGroupPages || totalGroupPages === 0}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
         </div>
      </div>
    );
  }

  if (view === 'import') {
    return (
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">Import Contacts</h2>
         </div>

         {/* Main Upload Card */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex flex-col gap-6">
               
               {/* File Upload & Template Section */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="block text-sm font-semibold text-gray-700">File To Import</label>
                     <div className="flex gap-2">
                       <input 
                         type="file" 
                         className="block w-full text-sm text-gray-500
                           file:mr-4 file:py-2 file:px-4
                           file:rounded-lg file:border-0
                           file:text-sm file:font-semibold
                           file:bg-blue-50 file:text-blue-700
                           hover:file:bg-blue-100
                           border border-gray-300 rounded-lg cursor-pointer bg-gray-50
                         " 
                       />
                     </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="block text-sm font-semibold text-transparent select-none">Action</label>
                     <div className="flex">
                        <a 
                          href="#" 
                          className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm shadow-sm"
                        >
                           <Download size={16} /> Download template file
                        </a>
                     </div>
                  </div>
               </div>

               <div>
                  <button className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-bold shadow-md hover:bg-purple-700 transition flex items-center gap-2">
                     <Upload size={18} /> Submit
                  </button>
               </div>
            </div>
         </div>

         {/* Instructions Card */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">Instructions</h3>
            <p className="mb-4 text-gray-600 text-sm">Follow the instructions carefully before importing the file. The columns of the file should be in the following order.</p>
            
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
               <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-gray-50 text-gray-800 uppercase text-xs font-bold tracking-wider">
                     <tr>
                        <th className="p-3 border-b border-r border-gray-200 w-32 text-center">Column Number</th>
                        <th className="p-3 border-b border-r border-gray-200 w-48">Column Name</th>
                        <th className="p-3 border-b border-gray-200">Instruction</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {IMPORT_INSTRUCTIONS.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                           <td className="p-3 border-r border-gray-100 text-center font-medium text-gray-600">{item.num}</td>
                           <td className="p-3 border-r border-gray-100 font-semibold text-gray-700">
                              {item.name}
                              {item.required && <span className="text-red-500 ml-1 text-xs">(Required)</span>}
                           </td>
                           <td className="p-3 text-gray-600 text-sm">{item.instr}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    );
  }

    // Default: Customers List (Table View)
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
           <div>
             <h2 className="text-2xl font-bold text-gray-800">Customers</h2>
             <p className="text-sm text-gray-500 mt-1">Manage your customer list, credits, and groups.</p>
           </div>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
             <Plus size={18} />
             Add Customer
           </button>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
           {/* Top Toolbar */}
           <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
              {/* Export & Columns */}
              <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                 <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                    <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition" title="Export CSV">
                       <FileText size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition" title="Export Excel">
                       <FileSpreadsheet size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition" title="Export PDF">
                       <Download size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition" title="Print">
                       <Printer size={18} />
                    </button>
                 </div>

                 <div className="relative">
                    <button 
                      onClick={() => setShowCustomerColMenu(!showCustomerColMenu)}
                      className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm"
                    >
                      <Columns size={16} />
                      <span>Column Visibility</span>
                    </button>
                    
                    {showCustomerColMenu && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 p-2">
                        {Object.keys(visibleCustomerColumns).map((key) => (
                          <label key={key} className="flex items-center px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={visibleCustomerColumns[key as keyof typeof visibleCustomerColumns]}
                              onChange={() => toggleCustomerColumn(key as keyof typeof visibleCustomerColumns)}
                              className="rounded text-blue-600 focus:ring-blue-500 border-gray-300 mr-2"
                            />
                            <span className="text-sm capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                 </div>
              </div>

              {/* Search */}
              <div className="w-full lg:w-64 relative">
                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search customers..." 
                   className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                   value={customerSearch}
                   onChange={(e) => {
                     setCustomerSearch(e.target.value);
                     setCustomerPage(1);
                   }}
                 />
              </div>
           </div>

           {/* Entries Count */}
           <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Show</span>
                  <select 
                    className="border border-gray-300 rounded p-1 text-sm focus:ring-blue-500 focus:border-blue-500"
                    value={customerPerPage}
                    onChange={(e) => {
                      setCustomerPerPage(Number(e.target.value));
                      setCustomerPage(1);
                    }}
                  >
                     <option value={10}>10</option>
                     <option value={25}>25</option>
                     <option value={50}>50</option>
                     <option value={100}>100</option>
                  </select>
                  <span>entries</span>
               </div>
           </div>

           {/* Table */}
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                    <tr>
                       {visibleCustomerColumns.action && <th className="p-4 border-b border-gray-200">Action</th>}
                       {visibleCustomerColumns.contactId && <th className="p-4 border-b border-gray-200">Contact ID</th>}
                       {visibleCustomerColumns.businessName && <th className="p-4 border-b border-gray-200">Business Name</th>}
                       {visibleCustomerColumns.name && <th className="p-4 border-b border-gray-200">Name</th>}
                       {visibleCustomerColumns.email && <th className="p-4 border-b border-gray-200">Email</th>}
                       {visibleCustomerColumns.taxNumber && <th className="p-4 border-b border-gray-200">Tax Number</th>}
                       {visibleCustomerColumns.creditLimit && <th className="p-4 border-b border-gray-200">Credit Limit</th>}
                       {visibleCustomerColumns.payTerm && <th className="p-4 border-b border-gray-200">Pay Term</th>}
                       {visibleCustomerColumns.openingBalance && <th className="p-4 border-b border-gray-200">Opening Balance</th>}
                       {visibleCustomerColumns.advanceBalance && <th className="p-4 border-b border-gray-200">Advance Balance</th>}
                       {visibleCustomerColumns.addedOn && <th className="p-4 border-b border-gray-200">Added On</th>}
                       {visibleCustomerColumns.customerGroup && <th className="p-4 border-b border-gray-200">Group</th>}
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 text-sm">
                    {currentCustomers.length > 0 ? (
                       currentCustomers.map((customer) => (
                          <tr key={customer.id} className="hover:bg-blue-50/50 transition">
                             {visibleCustomerColumns.action && (
                                <td className="p-4">
                                   <div className="relative group">
                                      <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition">
                                         Actions <MoreVertical size={12} />
                                      </button>
                                      {/* Dropdown */}
                                      <div className="absolute left-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded shadow-lg z-10 hidden group-hover:block">
                                         <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700">
                                            <Eye size={14} /> View
                                         </button>
                                         <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-blue-600">
                                            <Edit size={14} /> Edit
                                         </button>
                                         <button onClick={() => deleteCustomer(customer.id)} className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-red-600">
                                            <Trash2 size={14} /> Delete
                                         </button>
                                      </div>
                                   </div>
                                </td>
                             )}
                             {visibleCustomerColumns.contactId && <td className="p-4 font-medium text-gray-900">{customer.contactId}</td>}
                             {visibleCustomerColumns.businessName && <td className="p-4 text-gray-800 font-semibold">{customer.businessName || '-'}</td>}
                             {visibleCustomerColumns.name && <td className="p-4 text-gray-600">{customer.name}</td>}
                             {visibleCustomerColumns.email && <td className="p-4 text-gray-500">{customer.email || '-'}</td>}
                             {visibleCustomerColumns.taxNumber && <td className="p-4 text-gray-600">{customer.taxNumber || '-'}</td>}
                             {visibleCustomerColumns.creditLimit && (
                                <td className="p-4 text-gray-600">
                                  {customer.creditLimit ? `Rp ${customer.creditLimit.toLocaleString('id-ID')}` : 'No Limit'}
                                </td>
                             )}
                             {visibleCustomerColumns.payTerm && (
                                <td className="p-4">
                                   <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">{customer.payTerm}</span>
                                </td>
                             )}
                             {visibleCustomerColumns.openingBalance && <td className="p-4 text-gray-800">Rp {customer.openingBalance.toLocaleString('id-ID')}</td>}
                             {visibleCustomerColumns.advanceBalance && <td className="p-4 text-gray-800">Rp {customer.advanceBalance.toLocaleString('id-ID')}</td>}
                             {visibleCustomerColumns.addedOn && <td className="p-4 text-gray-500 text-xs">{customer.addedOn}</td>}
                             {visibleCustomerColumns.customerGroup && (
                                <td className="p-4">
                                   <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-bold border border-blue-100">{customer.customerGroup}</span>
                                </td>
                             )}
                          </tr>
                       ))
                    ) : (
                       <tr>
                          <td colSpan={12} className="p-12 text-center text-gray-500">
                             <div className="flex flex-col items-center justify-center">
                                <Search size={48} className="text-gray-200 mb-2" />
                                <p>No customers found matching "{customerSearch}"</p>
                             </div>
                          </td>
                       </tr>
                    )}
                 </tbody>
              </table>
           </div>

           {/* Footer / Pagination */}
           <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30 rounded-b-xl">
             <div className="text-sm text-gray-500">
               Showing <span className="font-medium text-gray-900">{filteredCustomers.length > 0 ? customerStartIndex + 1 : 0}</span> to{' '}
               <span className="font-medium text-gray-900">{Math.min(customerStartIndex + customerPerPage, filteredCustomers.length)}</span> of{' '}
               <span className="font-medium text-gray-900">{filteredCustomers.length}</span> entries
             </div>

             <div className="flex items-center gap-1">
               <button 
                 onClick={() => setCustomerPage(prev => Math.max(prev - 1, 1))}
                 disabled={customerPage === 1}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
               >
                 <ChevronLeft size={16} />
               </button>
               
               <div className="flex gap-1">
                 {Array.from({ length: totalCustomerPages }, (_, i) => i + 1).map((page) => (
                   <button
                     key={page}
                     onClick={() => setCustomerPage(page)}
                     className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition
                       ${customerPage === page 
                         ? 'bg-blue-600 text-white shadow-sm' 
                         : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                   >
                     {page}
                   </button>
                 ))}
               </div>

               <button 
                 onClick={() => setCustomerPage(prev => Math.min(prev + 1, totalCustomerPages))}
                 disabled={customerPage === totalCustomerPages || totalCustomerPages === 0}
                 className="p-2 border border-gray-300 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition bg-white text-gray-600"
               >
                 <ChevronRight size={16} />
               </button>
             </div>
           </div>
        </div>
      </div>
    );
};

export default Contacts;
