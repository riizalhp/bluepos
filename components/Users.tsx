
import React, { useState, useMemo } from 'react';
import { 
  Plus, Search, Edit, Trash2, Eye, 
  FileText, FileSpreadsheet, Printer, Columns,
  ChevronLeft, ChevronRight, Download, User,
  Shield, Key, Percent, Briefcase, CreditCard,
  MapPin, Phone, Mail, Facebook, Twitter, 
  Settings, Save, X, Info, UserCircle, 
  CheckCircle2, Landmark, DollarSign, Layers,
  TrendingUp, Building
} from 'lucide-react';
import { MOCK_USERS, MOCK_ROLES } from '../constants';
import { SystemUser } from '../types';
import { RupiahInput } from './settings/Shared';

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

const Users: React.FC = () => {
  const [users, setUsers] = useState<SystemUser[]>(MOCK_USERS);
  const [formMode, setFormMode] = useState<'add' | 'edit' | null>(null);
  const [viewingUser, setViewingUser] = useState<SystemUser | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dynamic Form State
  const [formData, setFormData] = useState({
    id: '',
    prefix: 'Mr',
    name: '',
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    role: 'Cashier',
    password: '',
    mobile: '',
    dob: '',
    gender: 'Male',
    department: 'Management',
    designation: '',
    basicSalary: '',
    bankName: '',
    accountHolder: '',
    accountNumber: '',
    branch: 'Main Branch'
  });

  // Calculate Progress Logic for Progress Bar
  const progress = useMemo(() => {
    const trackedFields = [
      formData.firstName,
      formData.email,
      formData.username,
      formData.role,
      formData.password,
      formData.mobile,
      formData.department,
      formData.designation,
      formData.basicSalary,
      formData.accountNumber
    ];
    
    const filledCount = trackedFields.filter(f => f && f.toString().trim() !== "").length;
    return Math.round((filledCount / trackedFields.length) * 100);
  }, [formData]);

  const getProgressColor = (val: number) => {
    if (val < 40) return 'bg-red-500';
    if (val < 80) return 'bg-warning';
    return 'bg-success';
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEdit = (user: SystemUser) => {
    setFormData({
      ...formData,
      id: user.id,
      name: user.name,
      firstName: user.name.split(' ')[0],
      lastName: user.name.split(' ').slice(1).join(' '),
      email: user.email,
      username: user.username,
      role: user.role,
      branch: user.branch
    });
    setFormMode('edit');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const handleSave = () => {
    if (formMode === 'add') {
      const newUser: SystemUser = {
        id: (users.length + 1).toString(),
        username: formData.username,
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        role: formData.role,
        status: 'Active',
        branch: formData.branch,
        avatar: `https://ui-avatars.com/api/?name=${formData.firstName}+${formData.lastName}&background=random&color=fff`
      };
      setUsers([newUser, ...users]);
    } else if (formMode === 'edit') {
      setUsers(prev => prev.map(u => u.id === formData.id ? {
        ...u,
        username: formData.username,
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        role: formData.role
      } : u));
    }
    setFormMode(null);
  };
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Column Visibility State
  const [visibleColumns, setVisibleColumns] = useState({
    username: true,
    name: true,
    role: true,
    email: true,
    action: true
  });
  const [showColMenu, setShowColMenu] = useState(false);

  // Filter Logic
  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const getRoleBadge = (role: string) => {
    switch(role.toLowerCase()) {
      case 'admin': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'manager': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cashier': return 'bg-green-100 text-green-700 border-green-200';
      case 'owner': return 'bg-gray-800 text-white border-gray-900';
      case 'waiter': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const toggleColumn = (key: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (formMode) {
    return (
      <div className="space-y-8 animate-fade-in pb-24 relative max-w-[1400px] mx-auto">
        {/* Top Floating Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sticky top-0 z-20 bg-background-light/80 backdrop-blur-md py-4 mb-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{formMode === 'add' ? 'Add New User' : 'Edit User Profile'}</h2>
            <p className="text-sm text-slate-500 font-medium">Create credentials and define HR profile</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button 
              onClick={() => setFormMode(null)} 
              className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition shadow-sm"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="px-10 py-2.5 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/25 hover:bg-primary-dark transition flex items-center gap-2"
            >
              <Save size={18} /> Save User
            </button>
          </div>
        </div>

        <form className="grid grid-cols-1 xl:grid-cols-12 gap-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Left Column (Main Info & Permissions) */}
          <div className="xl:col-span-8 space-y-8">
             
             {/* 1. Basic Information */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <SectionHeader title="1. Basic Information" icon={UserCircle} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <InputGroup label="Prefix">
                      <select 
                        value={formData.prefix}
                        onChange={(e) => handleInputChange('prefix', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                      >
                         <option>Mr</option>
                         <option>Mrs</option>
                         <option>Miss</option>
                      </select>
                   </InputGroup>
                   <InputGroup label="First Name" required>
                      <input 
                        type="text" 
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                        placeholder="John" 
                      />
                   </InputGroup>
                   <InputGroup label="Last Name">
                      <input 
                        type="text" 
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                        placeholder="Doe" 
                      />
                   </InputGroup>
                   <div className="md:col-span-2">
                      <InputGroup label="Email" required>
                         <div className="relative">
                            <input 
                              type="email" 
                              value={formData.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                              placeholder="john.doe@bluepos.com" 
                            />
                            <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                         </div>
                      </InputGroup>
                   </div>
                   <div className="flex items-center gap-6 pt-4">
                      <label className="flex items-center gap-2 cursor-pointer group">
                         <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" defaultChecked />
                         <span className="text-xs font-black text-slate-700 group-hover:text-primary transition-colors">Is Active?</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                         <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" />
                         <span className="text-xs font-black text-slate-700 group-hover:text-primary transition-colors">Staff PIN?</span>
                      </label>
                   </div>
                </div>
             </div>

             {/* 2. Roles & Permissions */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <SectionHeader title="2. Roles & Permissions" icon={Shield} colorClass="text-purple-600" />
                <div className="mb-6">
                   <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer hover:bg-white transition-all w-fit">
                      <input type="checkbox" className="w-5 h-5 rounded-lg text-primary focus:ring-primary border-slate-200" defaultChecked />
                      <div>
                         <p className="text-xs font-black text-slate-800 uppercase">Allow Login</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Enable dashboard and POS access for this user</p>
                      </div>
                   </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-6">
                      <InputGroup label="Username" helpText="Used for system login">
                         <div className="relative">
                            <input 
                              type="text" 
                              value={formData.username}
                              onChange={(e) => handleInputChange('username', e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                              placeholder="john_doe" 
                            />
                            <User className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                         </div>
                      </InputGroup>
                      <InputGroup label="Role" required>
                         <select 
                            value={formData.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                         >
                            {MOCK_ROLES.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                         </select>
                      </InputGroup>
                   </div>
                   <div className="space-y-6">
                      <InputGroup label="Password" required>
                         <div className="relative">
                            <input 
                              type="password" 
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                              placeholder="••••••••" 
                            />
                            <Key className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                         </div>
                      </InputGroup>
                      <InputGroup label="Access Locations">
                         <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                               <input type="checkbox" className="w-4 h-4 rounded text-primary border-slate-300" defaultChecked />
                               <span className="text-xs font-bold text-slate-700">All Locations</span>
                            </label>
                         </div>
                      </InputGroup>
                   </div>
                </div>
             </div>

             {/* 3. More Information (HR Data) */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <SectionHeader title="3. More Information (HRM Profile)" icon={Layers} colorClass="text-orange-600" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                   <InputGroup label="Mobile Number" required>
                      <div className="relative">
                         <input 
                            type="tel" 
                            value={formData.mobile}
                            onChange={(e) => handleInputChange('mobile', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-10 py-3 text-sm font-bold text-slate-700" 
                            placeholder="+62 812..." 
                         />
                         <Phone className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                      </div>
                   </InputGroup>
                   <InputGroup label="Gender">
                      <select 
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none"
                      >
                         <option>Male</option>
                         <option>Female</option>
                      </select>
                   </InputGroup>
                   <InputGroup label="Date of Birth">
                      <input 
                        type="date" 
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none" 
                      />
                   </InputGroup>
                </div>
             </div>
          </div>

          {/* Right Column (HRM, Bank & Payroll) */}
          <div className="xl:col-span-4 space-y-8">
             
             {/* 4. Bank Details */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <SectionHeader title="4. Bank Details" icon={Landmark} colorClass="text-blue-600" />
                <div className="space-y-5">
                   <InputGroup label="Account Number">
                      <input 
                        type="text" 
                        value={formData.accountNumber}
                        onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700" 
                        placeholder="0000000000" 
                      />
                   </InputGroup>
                   <InputGroup label="Bank Name">
                      <input 
                        type="text" 
                        value={formData.bankName}
                        onChange={(e) => handleInputChange('bankName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700" 
                        placeholder="e.g. BCA" 
                      />
                   </InputGroup>
                </div>
             </div>

             {/* 5. HRM Details */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <SectionHeader title="5. HRM Hierarchy" icon={Briefcase} colorClass="text-slate-700" />
                <div className="space-y-5">
                   <InputGroup label="Department">
                      <select 
                        value={formData.department}
                        onChange={(e) => handleInputChange('department', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 appearance-none"
                      >
                         <option>Management</option>
                         <option>Kitchen</option>
                         <option>Front House</option>
                      </select>
                   </InputGroup>
                   <InputGroup label="Designation">
                      <input 
                        type="text" 
                        value={formData.designation}
                        onChange={(e) => handleInputChange('designation', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700" 
                        placeholder="e.g. Senior Barista" 
                      />
                   </InputGroup>
                </div>
             </div>

             {/* 6. Payroll Configuration (Rupiah Input Update) */}
             <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden ring-1 ring-white/10">
                <div className="absolute right-0 top-0 w-24 h-24 bg-primary rounded-bl-full opacity-20 -mr-4 -mt-4"></div>
                
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6 relative z-10">
                  <div className="p-2 rounded-xl bg-white/10 text-primary-light">
                     <DollarSign size={18} />
                  </div>
                  <h3 className="text-sm font-black text-white uppercase tracking-widest">6. Payroll Setup</h3>
                </div>

                <div className="space-y-6 relative z-10">
                   <div className="space-y-2">
                      <label className="block text-[10px] font-black text-blue-300 uppercase tracking-widest ml-1">
                        Basic Monthly Salary <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                         {/* Formatted Rupiah Input */}
                         <RupiahInput 
                            value={formData.basicSalary}
                            onChange={(val: string) => handleInputChange('basicSalary', val)}
                            className="w-full bg-white text-slate-900 border-none rounded-2xl px-12 py-4 text-lg font-black outline-none focus:ring-4 focus:ring-primary/30 transition-all placeholder:text-slate-300" 
                            placeholder="0" 
                         />
                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-black text-sm">Rp</span>
                      </div>
                      <p className="text-[10px] text-blue-200/60 font-medium italic mt-1 ml-1">Used for payroll calculations and HR records.</p>
                   </div>
                   
                   <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <p className="text-[9px] font-bold text-blue-200 uppercase tracking-widest mb-1">Accounting Impact</p>
                      <p className="text-[10px] text-blue-100/60 leading-relaxed">This amount will be tracked as a recurring expense in the Profit & Loss report under "Operational: Salaries".</p>
                   </div>
                </div>
             </div>

          </div>
        </form>

        {/* Floating Bottom Action Helper - INTEGRATED PROGRESS BAR */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-slate-900 text-white px-8 py-4 rounded-[2.5rem] shadow-2xl border border-white/10 z-30 animate-slide-up ring-4 ring-slate-900/10">
           <div className="flex flex-col gap-2 pr-6 border-r border-white/10">
              <div className="flex items-center gap-3">
                 <div className={`w-2 h-2 rounded-full animate-pulse ${
                   progress < 30 ? 'bg-red-500' : progress < 70 ? 'bg-amber-500' : 'bg-green-400'
                 }`}></div>
                 <span className="text-xs font-black uppercase tracking-widest whitespace-nowrap min-w-[80px]">
                   {progress === 100 ? 'Ready to save' : `Form: ${progress}%`}
                 </span>
              </div>
              {/* Integrated Visual Progress Bar */}
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                 <div 
                   className={`h-full transition-all duration-700 ease-out ${getProgressColor(progress)}`} 
                   style={{ width: `${progress}%` }}
                 ></div>
              </div>
           </div>
           <button 
             onClick={handleSave}
             disabled={progress < 20}
             className="px-8 py-2.5 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-wider hover:bg-primary-dark transition active:scale-95 shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
           >
              {formMode === 'add' ? 'Create Account' : 'Update Account'}
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">User Management</h2>
           <p className="text-sm text-slate-500 font-medium">Configure roles, permissions, and staff accounts</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ ...formData, id: '', firstName: '', lastName: '', email: '', username: '', password: '', basicSalary: '', accountNumber: '' });
            setFormMode('add');
          }}
          className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-primary-dark transition flex items-center gap-2 shadow-xl shadow-primary/20"
        >
          <Plus size={18} strokeWidth={3} />
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center bg-slate-50/30">
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
             <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                <button className="p-2 text-slate-400 hover:text-primary transition" title="Export CSV"><FileText size={18} /></button>
                <button className="p-2 text-slate-400 hover:text-green-600 transition" title="Export Excel"><FileSpreadsheet size={18} /></button>
                <button className="p-2 text-slate-400 hover:text-red-600 transition" title="Export PDF"><Download size={18} /></button>
                <button className="p-2 text-slate-400 hover:text-slate-900 transition" title="Print"><Printer size={18} /></button>
             </div>

             <div className="relative">
                <button onClick={() => setShowColMenu(!showColMenu)} className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition shadow-sm">
                  <Columns size={16} /> <span>Columns</span>
                </button>
                {showColMenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-3 animate-fade-in border border-slate-100">
                    <div className="px-2 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-2">Column Settings</div>
                    {Object.keys(visibleColumns).map((key) => (
                      <label key={key} className="flex items-center px-2 py-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors group">
                        <input type="checkbox" checked={visibleColumns[key as keyof typeof visibleColumns]} onChange={() => toggleColumn(key as keyof typeof visibleColumns)} className="rounded-md text-primary focus:ring-primary border-slate-300 w-4 h-4" />
                        <span className="text-xs font-bold text-slate-600 ml-3 group-hover:text-slate-900 capitalize">{key}</span>
                      </label>
                    ))}
                  </div>
                )}
             </div>
          </div>

          <div className="w-full lg:w-80 relative group">
             <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
             <input type="text" placeholder="Search user, role or email..." className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all shadow-sm" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
              <tr>
                {visibleColumns.username && <th className="p-5 pl-8">Login User</th>}
                {visibleColumns.name && <th className="p-5">Full Identity</th>}
                {visibleColumns.role && <th className="p-5">Level / Access</th>}
                {visibleColumns.email && <th className="p-5">Communication</th>}
                {visibleColumns.action && <th className="p-5 text-center pr-8">Control</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {currentItems.length > 0 ? (
                currentItems.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition duration-150 group">
                    {visibleColumns.username && (
                      <td className="p-5 pl-8">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-slate-100 p-0.5 border border-slate-200 overflow-hidden shrink-0">
                               <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
                            </div>
                            <div>
                               <span className="font-black text-slate-900 block tracking-tight">{user.username}</span>
                               <span className="text-[10px] font-bold text-slate-400 uppercase">ID: 00{user.id}X</span>
                            </div>
                         </div>
                      </td>
                    )}
                    {visibleColumns.name && (
                      <td className="p-5">
                         <div className="flex flex-col">
                            <span className="font-bold text-slate-700">{user.name}</span>
                            <span className="text-[10px] font-medium text-slate-400 italic">Added {new Date().toLocaleDateString()}</span>
                         </div>
                      </td>
                    )}
                    {visibleColumns.role && (
                      <td className="p-5">
                        <div className="flex flex-col items-start gap-1">
                           <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border tracking-tighter ${getRoleBadge(user.role)}`}>
                             {user.role}
                           </span>
                           <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1"><MapPin size={10}/> {user.branch}</span>
                        </div>
                      </td>
                    )}
                    {visibleColumns.email && (
                      <td className="p-5">
                         <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-slate-500 font-mono flex items-center gap-1.5"><Mail size={12}/> {user.email}</span>
                            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1.5"><Phone size={12}/> +62 812-XXX-XXX</span>
                         </div>
                      </td>
                    )}
                    {visibleColumns.action && (
                      <td className="p-5 pr-8">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => setViewingUser(user)} className="text-slate-400 hover:text-primary bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110" title="View Details"><Eye size={16} strokeWidth={2.5} /></button>
                          <button onClick={() => handleEdit(user)} className="text-blue-600 hover:bg-blue-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110" title="Edit Profile"><Edit size={16} strokeWidth={2.5} /></button>
                          <button onClick={() => handleDelete(user.id)} className="text-red-500 hover:bg-red-50 bg-white border border-slate-100 p-2 rounded-xl transition shadow-sm hover:scale-110" title="Delete Account"><Trash2 size={16} strokeWidth={2.5} /></button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center">
                       <User size={64} strokeWidth={1} className="opacity-10 mb-4" />
                       <p className="text-lg font-black text-slate-600 uppercase tracking-tighter">Account Not Found</p>
                       <p className="text-xs font-medium text-slate-400 mt-1 uppercase">Try refining your search terms</p>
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
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                Active Users: <span className="text-slate-900">{users.filter(u => u.status === 'Active').length}</span>
             </div>
             <div className="w-px h-3 bg-slate-200"></div>
             <span>Total: {filteredUsers.length} Users</span>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronLeft size={18} /></button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black transition-all ${currentPage === page ? 'bg-primary text-white shadow-xl shadow-primary/25 scale-110' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}>{page}</button>
              ))}
            </div>
            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-2 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      {/* --- VIEW SIDEBAR (RIGHT DRAWER) - Adjusted to avoid top header --- */}
      {viewingUser && (
        <div className="fixed inset-0 z-[100] flex justify-end animate-fade-in">
           <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setViewingUser(null)}></div>
           <div className="bg-white w-full max-w-md mt-[72px] h-[calc(100vh-72px)] shadow-2xl relative animate-slide-left flex flex-col rounded-tl-[3rem] border-l border-slate-100 overflow-hidden">
              
              <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center shrink-0">
                 <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary shadow-lg border-2 border-white overflow-hidden">
                       <img src={viewingUser.avatar} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">{viewingUser.name}</h3>
                       <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border tracking-tighter ${getRoleBadge(viewingUser.role)}`}>{viewingUser.role}</span>
                    </div>
                 </div>
                 <button onClick={() => setViewingUser(null)} className="p-2.5 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-red-500 transition shadow-sm hover:scale-110"><X size={20}/></button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10">
                 {/* ID Section */}
                 <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Active System ID: USR-{viewingUser.id}</span>
                 </div>

                 {/* Information Grid */}
                 <div className="space-y-8">
                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2"><UserCircle size={14}/> Identity</h4>
                       <div className="grid grid-cols-2 gap-6">
                          <div><p className="text-[10px] font-bold text-slate-400 uppercase">Username</p><p className="font-black text-slate-800 text-sm">{viewingUser.username}</p></div>
                          <div><p className="text-[10px] font-bold text-slate-400 uppercase">Branch</p><p className="font-black text-slate-800 text-sm">{viewingUser.branch}</p></div>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2"><Mail size={14}/> Communication</h4>
                       <div className="space-y-4">
                          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                             <div className="p-2 bg-white rounded-xl shadow-sm text-primary"><Mail size={16}/></div>
                             <div><p className="text-[10px] font-bold text-slate-400 uppercase">Primary Email</p><p className="font-bold text-slate-700 text-sm">{viewingUser.email}</p></div>
                          </div>
                          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                             <div className="p-2 bg-white rounded-xl shadow-sm text-emerald-500"><Phone size={16}/></div>
                             <div><p className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</p><p className="font-bold text-slate-700 text-sm">+62 812-3456-7890</p></div>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2"><Briefcase size={14}/> Human Resources</h4>
                       <div className="grid grid-cols-1 gap-4">
                          <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex justify-between items-center">
                             <div className="flex items-center gap-3">
                                <Building size={16} className="text-blue-500" />
                                <span className="text-xs font-bold text-blue-700 uppercase">Designation</span>
                             </div>
                             <span className="font-black text-blue-800 text-sm">Senior Staff</span>
                          </div>
                          <div className="p-6 bg-slate-900 rounded-3xl text-white relative overflow-hidden shadow-xl">
                             <div className="absolute right-0 top-0 w-16 h-16 bg-white/5 rounded-bl-full"></div>
                             <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">Basic Monthly Salary</p>
                             <div className="flex items-baseline gap-2">
                                <span className="text-xs font-bold opacity-60">Rp</span>
                                <span className="text-3xl font-black tracking-tight">4.500.000</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-8 border-t border-slate-50 flex gap-3 bg-white shrink-0">
                 <button 
                   onClick={() => { handleEdit(viewingUser); setViewingUser(null); }} 
                   className="flex-1 py-4 bg-primary text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.15em] hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/20 active:scale-95"
                 >
                    <Edit size={16}/> Edit Account
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Users;
