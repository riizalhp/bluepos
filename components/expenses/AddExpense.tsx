import React, { useState } from 'react';
import { 
  Save, Receipt, MapPin, Calendar, FileText, 
  User, DollarSign, UploadCloud, RefreshCw, CreditCard, ChevronDown
} from 'lucide-react';
import { InputGroup, TextInput, NumberInput, TextAreaInput, SelectInput } from '../settings/Shared';

export const AddExpense: React.FC = () => {
  const [isRecurring, setIsRecurring] = useState(false);
  const [addPayment, setAddPayment] = useState(true);

  return (
    <div className="space-y-8 animate-fade-in pb-24 max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Add Expense</h2>
          <p className="text-sm text-slate-500 font-medium">Record a new operational cost or payout.</p>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
        
        {/* 1. Expense Details */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 flex items-center gap-3 border-b border-slate-50 pb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Receipt size={18}/></div>
              Expense Information
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <InputGroup label="Business Location" required>
                 <div className="relative">
                    <SelectInput className="pl-11">
                       <option>Main Branch</option>
                       <option>Store 1</option>
                    </SelectInput>
                    <MapPin className="absolute left-4 top-3.5 text-slate-400" size={16} />
                 </div>
              </InputGroup>

              <InputGroup label="Expense Category" required>
                 <SelectInput>
                    <option value="">Select Category</option>
                    <option value="utilities">Utilities</option>
                    <option value="salary">Salary</option>
                 </SelectInput>
              </InputGroup>

              <InputGroup label="Reference No">
                 <TextInput placeholder="Auto-generated if blank" />
              </InputGroup>

              <InputGroup label="Date" required>
                 <div className="relative">
                    <TextInput type="datetime-local" className="pl-11" />
                    <Calendar className="absolute left-4 top-3.5 text-slate-400" size={16} />
                 </div>
              </InputGroup>

              <InputGroup label="Total Amount" required>
                 <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 font-bold">Rp</span>
                    <NumberInput className="pl-11 font-black" placeholder="0.00" />
                 </div>
              </InputGroup>

              <InputGroup label="Attach Document">
                 <label className="flex items-center gap-4 w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl cursor-pointer hover:bg-white transition shadow-sm">
                    <UploadCloud size={18} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-400 truncate">Choose file...</span>
                    <input type="file" className="hidden" />
                 </label>
              </InputGroup>

              <div className="md:col-span-3">
                 <InputGroup label="Expense Note">
                    <TextAreaInput rows={2} placeholder="Briefly describe what this expense is for..." />
                 </InputGroup>
              </div>
           </div>
        </div>

        {/* Action Buttons */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-[2.5rem] shadow-2xl border border-white/10 z-40 animate-slide-up">
           <button className="px-10 py-2 bg-primary text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-primary-dark transition active:scale-95 shadow-lg shadow-primary/30 flex items-center gap-2">
              <Save size={18} /> Save Expense
           </button>
        </div>

      </form>
    </div>
  );
};