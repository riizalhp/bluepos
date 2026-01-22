import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, 
  FileText, FileSpreadsheet, Printer, Columns,
  ChevronLeft, ChevronRight, Download, Percent, MapPin, Phone, Mail,
  UserCircle, Save, X, Briefcase, Info, User
} from 'lucide-react';
import { MOCK_SALES_AGENTS } from '../constants';
import { SalesAgent } from '../types';

const InputGroup = ({ label, required, helpText, children }: any) => (
  <div className="space-y-1.5">
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {helpText && <p className="text-[10px] text-slate-400 font-medium italic mt-1 ml-1">{helpText}</p>}
  </div>
);

const SectionHeader = ({ title, icon: Icon, colorClass = "text-primary" }: any) => (
  <div className="flex items-center gap-3 border-b border-slate-100 pb-3 mb-6">
    <div className={`p-2 rounded-xl bg-slate-50 ${colorClass}`}>
       <Icon size={18} />
    </div>
    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">{title}</h3>
  </div>
);

const SalesCommissionAgents: React.FC = () => {
  const [agents, setAgents] = useState<SalesAgent[]>(MOCK_SALES_AGENTS);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Column Visibility State
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    email: true,
    phone: true,
    address: true,
    commission: true,
    action: true
  });
  const [showColMenu, setShowColMenu] = useState(false);

  // Filter Logic
  const filteredAgents = agents.filter(agent => 
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    agent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.phone.includes(searchTerm) ||
    agent.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredAgents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredAgents.slice(startIndex, startIndex + itemsPerPage);

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this agent?')) {
      setAgents(agents.filter(a => a.id !== id));
    }
  };

  if (isEditing) {
    return (
      <div className="space-y-8 animate-fade-in pb-24 relative max-w-[1200px] mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Add Commission Agent</h2>
            <p className="text-sm text-slate-500 font-medium">Define sales commission rates and agent details</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsEditing(false)} 
              className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition shadow-sm"
            >
              Close
            </button>
            <button 
              onClick={() => setIsEditing(false)}
              className="px-10 py-2.5 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/25 hover:bg-primary-dark transition flex items-center gap-2"
            >
              <Save size={18} /> Save Agent
            </button>
          </div>
        </div>

        <form className="grid grid-cols-1 xl:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Section 1: Identitas Agen */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <SectionHeader title="1. Identity (Identitas)" icon={UserCircle} />
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                   <InputGroup label="Prefix">
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/10 transition-all">
                         <option>Mr</option>
                         <option>Mrs</option>
                         <option>Miss</option>
                      </select>
                   </InputGroup>
                </div>
                <div className="md:col-span-3">
                   <InputGroup label="First Name" required>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" placeholder="Enter first name" />
                   </InputGroup>
                </div>
                <div className="md:col-span-4">
                   <InputGroup label="Last Name">
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" placeholder="Enter last name" />
                   </InputGroup>
                </div>
             </div>
          </div>

          {/* Section 2: Kontak */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <SectionHeader title="2. Contact (Kontak)" icon={Phone} colorClass="text-emerald-600" />
             <div className="space-y-6">
                <InputGroup label="Email">
                   <div className="relative">
                      <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" placeholder="agent@bluepos.com" />
                      <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                   </div>
                </InputGroup>
                <InputGroup label="Contact Number">
                   <div className="relative">
                      <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" placeholder="+62 812-..." />
                      <Phone className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                   </div>
                </InputGroup>
             </div>
          </div>

          {/* Section 3: Alamat */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <SectionHeader title="3. Address (Alamat)" icon={MapPin} colorClass="text-red-500" />
             <InputGroup label="Address">
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] px-5 py-4 text-sm font-bold text-slate-700 focus:bg-white transition-all outline-none" placeholder="Full residential address..."></textarea>
             </InputGroup>
          </div>

          {/* Section 4: Komisi Penjualan */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden h-full">
             <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-4 -mt-4"></div>
             <SectionHeader title="4. Sales Commission" icon={Percent} colorClass="text-primary-light" />
             <div className="space-y-6">
                <InputGroup label="Sales Commission Percentage (%)" helpText="Commission value given per sale using this agent">
                   <div className="relative">
                      <input type="number" step="0.01" className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-xl font-black text-white outline-none focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all text-center" placeholder="0.00" />
                      <span className="absolute right-6 top-5 text-blue-300 font-black text-xl">%</span>
                   </div>
                </InputGroup>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start gap-3">
                   <Info size={16} className="text-blue-300 shrink-0 mt-0.5" />
                   <p className="text-[10px] text-blue-100/60 leading-relaxed font-medium">
                      This percentage will be automatically applied when a sale or invoice is assigned to this agent in the POS or Sales module.
                   </p>
                </div>
             </div>
          </div>

        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sales Commission Agents</h2>
           <p className="text-sm text-slate-500 font-medium">Manage sales agents and their commission rates</p>
        </div>
        <button 
          onClick={() => setIsEditing(true)}
          className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-primary-dark transition flex items-center gap-2 shadow-xl shadow-primary/20"
        >
          <Plus size={18} strokeWidth={3} />
          Add Agent
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
          {/* Tools */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
             <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                <button className="p-2 text-slate-400 hover:text-primary transition" title="Export CSV">
                   <FileText size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-green-600 transition" title="Export Excel">
                   <FileSpreadsheet size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-600 transition" title="Export PDF">
                   <Download size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-900 transition" title="Print">
                   <Printer size={18} />
                </button>
             </div>

             <div className="relative">
                <button 
                  onClick={() => setShowColMenu(!showColMenu)}
                  className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm"
                >
                  <Columns size={16} />
                  <span>Display Columns</span>
                </button>
                
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in border border-slate-100">
                    <div className="px-2 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-2">Column Settings</div>
                    {Object.keys(visibleColumns).map((key) => (
                      <label key={key} className="flex items-center px-2 py-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors group">
                        <input 
                          type="checkbox" 
                          checked={visibleColumns[key as keyof typeof visibleColumns]}
                          onChange={() => toggleColumn(key as keyof typeof visibleColumns)}
                          className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4"
                        />
                        <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key}</span>
                      </label>
                    ))}
                  </div>
                )}
             </div>
          </div>

          {/* Search */}
          <div className="w-full lg:w-80 relative group">
             <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
             <input 
               type="text" 
               placeholder="Search agents..." 
               className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all shadow-sm"
               value={searchTerm}
               onChange={(e) => {
                 setSearchTerm(e.target.value);
                 setCurrentPage(1);
               }}
             />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
              <tr>
                {visibleColumns.name && <th className="p-5 pl-8">Agent Identity</th>}
                {visibleColumns.email && <th className="p-5">Communication</th>}
                {visibleColumns.phone && <th className="p-5">Contact</th>}
                {visibleColumns.address && <th className="p-5">Base Address</th>}
                {visibleColumns.commission && <th className="p-5 text-center">Rate</th>}
                {visibleColumns.action && <th className="p-5 text-center pr-8">Control</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {currentItems.length > 0 ? (
                currentItems.map((agent) => (
                  <tr key={agent.id} className="hover:bg-slate-50/80 transition duration-150 group">
                    {visibleColumns.name && (
                      <td className="p-5 pl-8">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
                               <User size={18} />
                            </div>
                            <div>
                               <span className="font-black text-slate-900 block tracking-tight">{agent.name}</span>
                               <span className="text-[10px] font-bold text-slate-400 uppercase">Agent ID: AGT-0{agent.id}</span>
                            </div>
                         </div>
                      </td>
                    )}
                    {visibleColumns.email && (
                      <td className="p-5">
                        <div className="flex items-center gap-2 text-slate-500 font-mono text-xs">
                           <Mail size={12} className="text-slate-300" />
                           {agent.email}
                        </div>
                      </td>
                    )}
                    {visibleColumns.phone && (
                      <td className="p-5">
                         <div className="flex items-center gap-2 text-slate-600 font-bold text-xs">
                           <Phone size={12} className="text-slate-400" />
                           {agent.phone}
                        </div>
                      </td>
                    )}
                    {visibleColumns.address && (
                      <td className="p-5">
                         <div className="flex items-start gap-2 text-slate-500 max-w-xs truncate text-xs">
                           <MapPin size={12} className="text-slate-300 mt-0.5 shrink-0" />
                           <span className="truncate italic font-medium">{agent.address}</span>
                        </div>
                      </td>
                    )}
                    {visibleColumns.commission && (
                      <td className="p-5 text-center">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-xl font-black text-[10px] border border-green-100 uppercase tracking-tighter">
                           <Percent size={10} />
                           {agent.commissionPercentage}%
                        </span>
                      </td>
                    )}
                    {visibleColumns.action && (
                      <td className="p-5 pr-8">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => setIsEditing(true)}
                            className="text-blue-600 hover:bg-blue-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110" 
                            title="Edit Agent"
                          >
                            <Edit size={16} strokeWidth={2.5} />
                          </button>
                          <button 
                             onClick={() => handleDelete(agent.id)}
                             className="text-red-500 hover:bg-red-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110" 
                             title="Remove Agent"
                          >
                            <Trash2 size={16} strokeWidth={2.5} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-20 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center">
                        <Briefcase size={64} strokeWidth={1} className="opacity-10 mb-4" />
                        <p className="text-lg font-black text-slate-600 uppercase tracking-tighter">No Agents Found</p>
                        <p className="text-xs font-medium text-slate-400 mt-1 uppercase">Try refining your search</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2.5rem]">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
             <span>Active Agents: {filteredAgents.length}</span>
             <div className="w-px h-3 bg-slate-200"></div>
             <span>Total Payouts: {formatCurrency(1250000)}</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            
            <div className="flex gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 flex items-center justify-center rounded-xl text-[10px] font-black transition-all
                    ${currentPage === page 
                      ? 'bg-primary text-white shadow-xl shadow-primary/25 scale-110' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for currency formatting inside the component scope
const formatCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

export default SalesCommissionAgents;