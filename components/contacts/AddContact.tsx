import React, { useState, useEffect, useMemo } from 'react';
import { 
  Save, X, User, Phone, Mail, MapPin, 
  Briefcase, CreditCard, Landmark, FileText, 
  ChevronDown, Plus, Trash2, 
  Info, Users, Building, ShieldCheck, Tag,
  Globe, Hash, UserPlus, Settings,
  Percent, LogIn, Truck, Box, PlusCircle,
  CheckCircle2,
  // Added ChevronRight as ChevronRightIcon to fix the error on line 583
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { MOCK_USERS, MOCK_CUSTOMER_GROUPS } from '../../constants';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput } from '../settings/Shared';
import { Customer, Supplier } from '../../types';

interface ContactPerson {
  uuid: string;
  prefix: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  altMobile: string;
  familyMobile: string;
  department: string;
  designation: string;
  commission: number;
  allowLogin: boolean;
}

interface AddContactProps {
  initialType: 'Supplier' | 'Customer';
  initialData?: Customer | Supplier;
  onSave: (data: Customer | Supplier) => void;
  onCancel: () => void;
}

const SectionHeader = ({ title, icon: Icon, colorClass = "text-primary" }: any) => (
  <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-8">
    <div className={`p-2.5 rounded-2xl bg-slate-50 ${colorClass} shadow-sm border border-slate-100`}>
       <Icon size={20} />
    </div>
    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">{title}</h3>
  </div>
);

export const AddContact: React.FC<AddContactProps> = ({ initialType, initialData, onSave, onCancel }) => {
  const [contactType] = useState(initialType);
  const [isBusiness, setIsBusiness] = useState(initialType === 'Supplier' || (initialData && 'businessName' in initialData && !!initialData.businessName));
  const [contactPersons, setContactPersons] = useState<ContactPerson[]>([]);
  const [suppliedItems, setSuppliedItems] = useState<string[]>([]);
  
  // Local Form State
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [contactId, setContactId] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [taxNumber, setTaxNumber] = useState('');
  const [openingBalance, setOpeningBalance] = useState<number | string>(0);
  const [payTermValue, setPayTermValue] = useState<string>('');
  const [payTermPeriod, setPayTermPeriod] = useState<string>('Days');
  const [creditLimit, setCreditLimit] = useState<number | string>('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [customerGroup, setCustomerGroup] = useState('General');

  // Calculate Form Completion Progress
  const progress = useMemo(() => {
    const fields = [
      { val: name, weight: 1 },
      { val: phone, weight: 1 },
      { val: email, weight: 1 },
      { val: address, weight: 1 },
      { val: city, weight: 1 },
    ];
    
    if (isBusiness) fields.push({ val: businessName, weight: 1 });
    if (contactType === 'Customer') fields.push({ val: customerGroup, weight: 1 });
    if (taxNumber) fields.push({ val: taxNumber, weight: 0.5 }); // Optional fields have lower weight in logic
    
    const totalPossible = fields.length;
    const filled = fields.filter(f => f.val && f.val.toString().trim() !== '').length;
    
    return Math.min(100, Math.round((filled / totalPossible) * 100));
  }, [name, phone, email, address, city, isBusiness, businessName, contactType, customerGroup, taxNumber]);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setBusinessName(initialData.businessName || '');
      setContactId(initialData.contactId || '');
      setEmail(initialData.email || '');
      setPhone(initialData.phone || '');
      setTaxNumber(initialData.taxNumber || '');
      setOpeningBalance(initialData.openingBalance || 0);
      
      const ptParts = initialData.payTerm?.split(' ') || [];
      setPayTermValue(ptParts[0] || '');
      setPayTermPeriod(ptParts[1] || 'Days');
      
      setAddress((initialData as Supplier).address || '');
      setCity((initialData as Customer).city || '');
      
      if ('creditLimit' in initialData) {
        setCreditLimit(initialData.creditLimit || '');
      }
      if ('customerGroup' in initialData) {
        setCustomerGroup(initialData.customerGroup || 'General');
      }
      if ('suppliedItems' in initialData && initialData.suppliedItems) {
        setSuppliedItems(initialData.suppliedItems);
      }
    } else {
       setSuppliedItems(['']);
    }
  }, [initialData]);

  const handleSubmit = () => {
    const baseData = {
      id: initialData?.id,
      contactId: contactId || (initialType === 'Supplier' ? 'SUP-' : 'CUS-') + Math.floor(1000 + Math.random() * 9000),
      businessName: isBusiness ? businessName : '',
      name: name,
      email: email,
      phone: phone,
      taxNumber: taxNumber,
      payTerm: `${payTermValue} ${payTermPeriod}`.trim(),
      openingBalance: Number(openingBalance) || 0,
      advanceBalance: initialData?.advanceBalance || 0,
    };

    if (initialType === 'Supplier') {
      const supplierData: Supplier = {
        ...baseData,
        address: address,
        suppliedItems: suppliedItems.filter(i => i.trim() !== '')
      } as Supplier;
      onSave(supplierData);
    } else {
      const customerData: Customer = {
        ...baseData,
        city: city,
        customerGroup: customerGroup,
        creditLimit: creditLimit === '' ? null : Number(creditLimit)
      } as Customer;
      onSave(customerData);
    }
  };

  const addContactPerson = () => {
    setContactPersons([...contactPersons, {
      uuid: Math.random().toString(36).substr(2, 9),
      prefix: 'Mr',
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      altMobile: '',
      familyMobile: '',
      department: '',
      designation: '',
      commission: 0,
      // Fix: changed allowLogin value from 'boolean' type to 'false'
      allowLogin: false
    }]);
  };

  const removeContactPerson = (uuid: string) => {
    setContactPersons(contactPersons.filter(p => p.uuid !== uuid));
  };

  const updateContactPerson = (uuid: string, field: keyof ContactPerson, value: any) => {
    setContactPersons(contactPersons.map(p => p.uuid === uuid ? { ...p, [field]: value } : p));
  };

  const addSuppliedItem = () => setSuppliedItems([...suppliedItems, '']);
  const updateSuppliedItem = (idx: number, val: string) => {
    const newItems = [...suppliedItems];
    newItems[idx] = val;
    setSuppliedItems(newItems);
  };
  const removeSuppliedItem = (idx: number) => setSuppliedItems(suppliedItems.filter((_, i) => i !== idx));

  const isEditMode = !!initialData;

  return (
    <div className="space-y-8 animate-fade-in pb-24 relative max-w-[1400px] mx-auto">
      {/* Top Header with Progress Bar */}
      <div className="flex flex-col gap-0 sticky top-0 z-30 bg-background-light/95 backdrop-blur-md border-b border-slate-200/60 shadow-sm rounded-b-3xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 py-6">
          <div className="flex items-center gap-4">
             <div className={`p-3 rounded-2xl shadow-sm ${contactType === 'Supplier' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                {contactType === 'Supplier' ? <Truck size={24} strokeWidth={2.5} /> : <Users size={24} strokeWidth={2.5} />}
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {isEditMode ? `Edit ${contactType}` : `Add New ${contactType}`}
                </h2>
                <div className="flex items-center gap-2 mt-0.5">
                   <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                     {contactType === 'Supplier' ? 'Vendor Profile' : 'Customer Account'}
                   </span>
                   <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                   <span className={`text-[10px] font-black uppercase tracking-tighter ${progress === 100 ? 'text-emerald-500' : 'text-primary'}`}>
                      {progress}% Complete
                   </span>
                </div>
             </div>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
             <button onClick={onCancel} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition shadow-sm active:scale-95">Discard</button>
             <button onClick={handleSubmit} className="px-10 py-2.5 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/25 hover:bg-primary-dark transition flex items-center gap-2 active:scale-95">
                <Save size={18} /> {isEditMode ? 'Update' : 'Save'} {contactType}
             </button>
          </div>
        </div>
        {/* Dynamic Progress Bar */}
        <div className="h-1.5 w-full bg-slate-200/50 overflow-hidden rounded-b-full">
           <div 
             className={`h-full transition-all duration-700 ease-out rounded-r-full ${progress < 40 ? 'bg-orange-400' : progress < 80 ? 'bg-blue-500' : 'bg-emerald-500'}`}
             style={{ width: `${progress}%` }}
           ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 px-2">
        
        {/* Main Content Area */}
        <div className="xl:col-span-8 space-y-8">
           
           {/* SECTION A: Primary Information */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <SectionHeader title="A. Identity & Categorization" icon={ShieldCheck} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <InputGroup label="Account Type" required>
                       <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200/50">
                          <button type="button" onClick={() => setIsBusiness(false)} className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${!isBusiness ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}>
                             <User size={14} /> Personal
                          </button>
                          <button type="button" onClick={() => setIsBusiness(true)} className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isBusiness ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}>
                             <Building size={14} /> Corporate
                          </button>
                       </div>
                    </InputGroup>

                    {contactType === 'Customer' && (
                       <InputGroup label="Segment / Customer Group" helpText="Pricing and discount tier">
                          <div className="relative group">
                             {/* pl-12 to ensure no collision with icon */}
                             <SelectInput 
                                className="pl-12" 
                                value={customerGroup} 
                                onChange={(e: any) => setCustomerGroup(e.target.value)}
                             >
                                <option value="">Select Group</option>
                                {MOCK_CUSTOMER_GROUPS.map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                             </SelectInput>
                             <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                          </div>
                       </InputGroup>
                    )}

                    <InputGroup label={isBusiness ? "Company / Business Name" : "Full Display Name"} required>
                       <div className="relative group">
                          {/* pl-12 added to TextInput for icon breathing room */}
                          <TextInput 
                            className="pl-12" 
                            placeholder={isBusiness ? "e.g. PT. Makmur Jaya" : "e.g. Johnathan Smith"} 
                            value={isBusiness ? businessName : name}
                            onChange={(e: any) => isBusiness ? setBusinessName(e.target.value) : setName(e.target.value)}
                          />
                          {isBusiness ? 
                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} /> : 
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                          }
                       </div>
                    </InputGroup>

                    {isBusiness && (
                       <InputGroup label="Primary Person in Charge (PIC)" required>
                          <div className="relative group">
                             <TextInput 
                                className="pl-12" 
                                placeholder="Full name of representative" 
                                value={name}
                                onChange={(e: any) => setName(e.target.value)}
                             />
                             <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                          </div>
                       </InputGroup>
                    )}
                 </div>

                 <div className="space-y-6">
                    <InputGroup label="Identification ID" helpText="Leave blank for auto-generation">
                       <div className="relative group">
                          <TextInput 
                            className="pl-12 font-mono" 
                            placeholder={contactType === 'Supplier' ? 'SUP-####' : 'CUS-####'} 
                            value={contactId}
                            onChange={(e: any) => setContactId(e.target.value)}
                          />
                          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                       </div>
                    </InputGroup>

                    <InputGroup label="Account Manager (Internal Staff)" helpText="Staff responsible for relations">
                       <div className="relative group">
                          <SelectInput className="pl-12">
                             <option value="">No Staff Assigned</option>
                             {MOCK_USERS.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                          </SelectInput>
                          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                       </div>
                    </InputGroup>
                 </div>
              </div>

              {/* Communication Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 pt-10 border-t border-slate-100/60">
                 <InputGroup label="WhatsApp / Phone" required>
                    <div className="relative group">
                       <TextInput 
                         className="pl-12" 
                         placeholder="+62 812-3456-7890" 
                         value={phone}
                         onChange={(e: any) => setPhone(e.target.value)}
                       />
                       <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-emerald-500 transition-colors" size={18} />
                    </div>
                 </InputGroup>
                 <InputGroup label="Professional Email">
                    <div className="relative group">
                       <TextInput 
                         type="email" 
                         className="pl-12" 
                         placeholder="contact@domain.com" 
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                       />
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                    </div>
                 </InputGroup>
              </div>
           </div>

           {/* SECTION B: Financial Terms */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <SectionHeader title="B. Financial Policy & Terms" icon={Landmark} colorClass="text-emerald-600" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                 <InputGroup label="Tax Number (NPWP)">
                    <div className="relative group">
                      <TextInput 
                        className="pl-12"
                        placeholder="00.000.000..." 
                        value={taxNumber}
                        onChange={(e: any) => setTaxNumber(e.target.value)}
                      />
                      <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary" size={18} />
                    </div>
                 </InputGroup>
                 <InputGroup label="Opening Balance">
                    <div className="relative group">
                       <NumberInput 
                         className="pl-12 font-black text-slate-800" 
                         placeholder="0" 
                         value={openingBalance}
                         onChange={(e: any) => setOpeningBalance(e.target.value)}
                       />
                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-black text-xs">Rp</span>
                    </div>
                 </InputGroup>
                 <InputGroup label="Payment Terms">
                    <div className="flex gap-2">
                       <NumberInput 
                         className="w-20 text-center" 
                         placeholder="0" 
                         value={payTermValue}
                         onChange={(e: any) => setPayTermValue(e.target.value)}
                       />
                       <SelectInput 
                         className="flex-1" 
                         value={payTermPeriod}
                         onChange={(e) => setPayTermPeriod(e.target.value)}
                       >
                          <option>Days</option>
                          <option>Months</option>
                       </SelectInput>
                    </div>
                 </InputGroup>
                 {contactType === 'Customer' && (
                    <InputGroup label="Max Credit Limit" required helpText="Warning if balance exceeds this">
                       <div className="relative group">
                          <NumberInput 
                            className="pl-12 font-black text-red-600 border-red-50 focus:ring-red-100 bg-red-50/10" 
                            placeholder="Unlimited" 
                            value={creditLimit}
                            onChange={(e: any) => setCreditLimit(e.target.value)}
                          />
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400 font-black text-xs">Rp</span>
                       </div>
                    </InputGroup>
                 )}
              </div>
           </div>

           {/* SECTION: Items Tracing (Suppliers) */}
           {contactType === 'Supplier' && (
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                 <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-8">
                    <div className="flex items-center gap-3">
                       <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100">
                          <Box size={20} />
                       </div>
                       <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Main Products Supplied</h3>
                    </div>
                    <button 
                       type="button" 
                       onClick={addSuppliedItem}
                       className="bg-indigo-50 text-indigo-600 px-5 py-2 rounded-2xl text-[10px] font-black uppercase hover:bg-indigo-100 transition border border-indigo-100 shadow-sm active:scale-95"
                    >
                       Add Line
                    </button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suppliedItems.map((item, idx) => (
                       <div key={idx} className="flex gap-2 group animate-slide-up">
                          <div className="relative flex-1">
                            <TextInput 
                              className="pl-12"
                              placeholder="e.g. Arabica Beans" 
                              value={item} 
                              onChange={(e: any) => updateSuppliedItem(idx, e.target.value)} 
                            />
                            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                          </div>
                          <button onClick={() => removeSuppliedItem(idx)} className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all">
                             <Trash2 size={18}/>
                          </button>
                       </div>
                    ))}
                 </div>
              </div>
           )}

           {/* SECTION C: Physical Address */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <SectionHeader title="C. Geographic Detail" icon={MapPin} colorClass="text-red-500" />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                 <div className="md:col-span-8">
                    <InputGroup label="Business Address / Street" required>
                       <div className="relative group">
                          <TextInput 
                            className="pl-12"
                            placeholder="Street, building, suite number..." 
                            value={address}
                            onChange={(e: any) => setAddress(e.target.value)}
                          />
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-red-500 transition-colors" size={18} />
                       </div>
                    </InputGroup>
                 </div>
                 <div className="md:col-span-4">
                    <InputGroup label="City / Region">
                       <TextInput 
                         placeholder="e.g. Jakarta Pusat" 
                         value={city}
                         onChange={(e) => setCity(e.target.value)}
                       />
                    </InputGroup>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Sidebar: SECTION F: Key Representatives */}
        <div className="xl:col-span-4 space-y-8">
           <div className="bg-slate-900 p-8 rounded-[3rem] shadow-2xl text-white relative overflow-hidden flex flex-col h-full min-h-[700px] border border-white/5">
              <div className="absolute right-0 top-0 w-40 h-40 bg-primary/20 rounded-bl-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                 <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-10">
                    <div className="flex items-center gap-3">
                       <div className="p-3 bg-white/10 rounded-2xl shadow-inner border border-white/5">
                          <UserPlus size={22} className="text-primary-light" />
                       </div>
                       <div>
                          <h3 className="text-sm font-black uppercase tracking-widest text-white">Representatives</h3>
                          <p className="text-[9px] text-blue-200/50 font-bold uppercase tracking-widest">Authorized Contact Persons</p>
                       </div>
                    </div>
                    <button type="button" onClick={addContactPerson} className="p-3.5 bg-primary text-white rounded-2xl hover:bg-primary-dark transition shadow-xl shadow-primary/30 hover:scale-110 active:scale-95 border border-primary-light/20">
                       <Plus size={20} strokeWidth={3} />
                    </button>
                 </div>

                 <div className="flex-1 space-y-8 overflow-y-auto custom-scrollbar pr-3 pb-20">
                    {contactPersons.length === 0 ? (
                       <div className="flex flex-col items-center justify-center h-full text-center py-20 opacity-20">
                          <div className="p-8 bg-white/5 rounded-full mb-6">
                            <Users size={80} strokeWidth={1} />
                          </div>
                          <p className="text-sm font-black uppercase tracking-[0.3em]">Empty Roster</p>
                          <p className="text-[10px] mt-2 font-bold uppercase tracking-widest">Add key people for this account</p>
                       </div>
                    ) : (
                       contactPersons.map((person, index) => (
                          <div key={person.uuid} className="p-6 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6 animate-slide-up relative group hover:bg-white/10 transition-all shadow-lg hover:shadow-primary/5">
                             <button onClick={() => removeContactPerson(person.uuid)} className="absolute -top-3 -right-3 w-10 h-10 bg-red-500 text-white rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-2xl hover:scale-110 border border-white/20">
                                <Trash2 size={18} />
                             </button>
                             
                             <div className="flex gap-3">
                                <select className="w-20 bg-white/10 border border-white/20 rounded-2xl px-3 text-[10px] font-black text-white outline-none focus:ring-2 focus:ring-primary/40 transition-all appearance-none text-center" value={person.prefix} onChange={e => updateContactPerson(person.uuid, 'prefix', e.target.value)}>
                                   <option className="bg-slate-900">Mr</option>
                                   <option className="bg-slate-900">Mrs</option>
                                   <option className="bg-slate-900">Miss</option>
                                </select>
                                <input type="text" className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-5 py-3 text-xs font-bold text-white placeholder:text-white/20 outline-none focus:ring-2 focus:ring-primary/40 transition-all" placeholder="First Name *" value={person.firstName} onChange={e => updateContactPerson(person.uuid, 'firstName', e.target.value)} />
                             </div>
                             
                             <input type="text" className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-3 text-xs font-bold text-white placeholder:text-white/20 outline-none focus:ring-2 focus:ring-primary/40 transition-all" placeholder="Last Name" value={person.lastName} onChange={e => updateContactPerson(person.uuid, 'lastName', e.target.value)} />
                             
                             <div className="space-y-3 pt-4 border-t border-white/10">
                                <div className="relative">
                                   <input type="email" className="w-full bg-white/10 border border-white/20 rounded-2xl px-12 py-3 text-[11px] font-medium text-blue-100 placeholder:text-white/20 outline-none focus:ring-2 focus:ring-primary/40 transition-all" placeholder="Email Address" value={person.email} onChange={e => updateContactPerson(person.uuid, 'email', e.target.value)} />
                                   <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                </div>
                                <div className="relative">
                                   <input type="tel" className="w-full bg-white/10 border border-white/20 rounded-2xl px-12 py-3 text-[11px] font-medium text-blue-100 placeholder:text-white/20 outline-none focus:ring-2 focus:ring-primary/40 transition-all" placeholder="Mobile Primary" value={person.mobile} onChange={e => updateContactPerson(person.uuid, 'mobile', e.target.value)} />
                                   <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                </div>
                             </div>

                             <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-3">
                                   <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                                      <Percent size={14} />
                                   </div>
                                   <span className="text-[10px] font-black uppercase tracking-widest">Commission</span>
                                </div>
                                <div className="flex items-center gap-2">
                                   <input type="number" className="w-12 bg-transparent text-right font-black text-sm outline-none text-emerald-400" defaultValue={0} />
                                   <span className="text-[10px] font-bold opacity-30">%</span>
                                </div>
                             </div>
                          </div>
                       ))
                    )}
                 </div>

                 <div className="pt-8 mt-auto border-t border-white/10">
                    <div className="flex items-start gap-4 bg-white/5 p-5 rounded-3xl border border-white/10">
                       <div className="p-2 bg-primary/20 rounded-xl text-primary-light shrink-0">
                          <Info size={18} />
                       </div>
                       <p className="text-[10px] font-medium leading-relaxed italic text-blue-100/70">
                          All representatives defined here will be available for quick-selection in the Sales, Purchase, and Order modules for personalized tracking.
                       </p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Persistent Bottom Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-8 bg-slate-900 text-white px-10 py-5 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 z-40 animate-slide-up ring-8 ring-slate-900/10">
         <div className="flex flex-col gap-2 pr-8 border-r border-white/10">
            <div className="flex items-center gap-3">
               <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${progress === 100 ? 'bg-emerald-400 shadow-[0_0_10px_#10b981]' : 'bg-primary shadow-[0_0_10px_#2463eb]'}`}></div>
               <span className="text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap min-w-[120px]">
                 {progress === 100 ? 'Review & Finalize' : `Profile: ${progress}%`}
               </span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
               <div className={`h-full transition-all duration-1000 rounded-full ${progress < 50 ? 'bg-primary' : 'bg-emerald-400'}`} style={{ width: `${progress}%` }}></div>
            </div>
         </div>
         <button onClick={handleSubmit} className="px-12 py-3 bg-primary text-white rounded-[1.25rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-dark transition-all active:scale-95 shadow-xl shadow-primary/40 flex items-center gap-3 group">
            {isEditMode ? 'Update Account' : 'Commit Changes'} 
            <ChevronRightIcon size={18} className="group-hover:translate-x-1 transition-transform" />
         </button>
      </div>
    </div>
  );
};
