
import React from 'react';
import { ChevronDown } from 'lucide-react';

export const FormHeader = ({ title, icon: Icon, colorClass = "text-primary" }: any) => (
  <div className="flex justify-between items-center border-b border-slate-50 pb-6 mb-8">
    <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
      <Icon className={colorClass} size={24} /> {title}
    </h3>
  </div>
);

export const InputGroup = ({ label, required, helpText, children, className }: any) => (
  <div className={`space-y-2 ${className || ''}`}>
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {helpText && <p className="text-[10px] text-slate-400 font-medium ml-1 italic">{helpText}</p>}
  </div>
);

export const inputStyles = "w-full border rounded-[1.25rem] px-5 py-3.5 text-sm font-bold outline-none transition-all focus:ring-4 focus:ring-primary/10 focus:border-primary";

// Default Light Input (yang biasanya dipakai di form admin)
const lightInputClasses = "bg-slate-50 border-slate-200 text-slate-700 focus:bg-white placeholder:text-slate-400/60";

export const TextInput = ({ className, ...props }: any) => (
  <input {...props} className={`${inputStyles} ${lightInputClasses} ${className || ''}`} />
);

export const NumberInput = ({ className, ...props }: any) => (
  <input type="number" {...props} className={`${inputStyles} ${lightInputClasses} ${className || ''}`} />
);

export const RupiahInput = ({ value, onChange, className, ...props }: any) => {
  const formatNumber = (num: string) => {
    if (!num) return "";
    const clean = num.toString().replace(/\D/g, "");
    return clean.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    onChange(rawValue);
  };

  return (
    <input
      {...props}
      type="text"
      value={formatNumber(value)}
      onChange={handleChange}
      className={`${inputStyles} ${className || lightInputClasses}`}
    />
  );
};

export const TextAreaInput = ({ className, ...props }: any) => (
  <textarea {...props} className={`${inputStyles} ${lightInputClasses} py-4 min-h-[120px] rounded-[1.5rem] ${className || ''}`} />
);

export const SelectInput = ({ className, ...props }: any) => (
  <div className={`relative ${className || ''}`}>
    <select {...props} className={`${inputStyles} ${lightInputClasses} appearance-none pr-12`} />
    <ChevronDown size={16} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
  </div>
);

export const ToggleSwitch = ({ label, description, defaultChecked }: any) => (
  <label className="flex items-center justify-between p-5 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 rounded-[1.75rem] transition-all cursor-pointer group">
    <div className="flex-1 pr-4">
      <p className="text-sm font-black text-slate-800 uppercase tracking-tighter">{label}</p>
      {description && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{description}</p>}
    </div>
    <div className="relative inline-flex items-center">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-12 h-6.5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
    </div>
  </label>
);
