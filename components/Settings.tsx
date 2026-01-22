
import React, { Suspense, lazy } from 'react';
import { 
  Settings as SettingsIcon, Save
} from 'lucide-react';
import { NavSection } from '../types';

// Lazy loading default exports
const BusinessSettings = lazy(() => import('./settings/BusinessSettings'));
const TaxSettings = lazy(() => import('./settings/TaxSettings'));
const ProductSettings = lazy(() => import('./settings/ProductSettings'));
const ContactSettings = lazy(() => import('./settings/ContactSettings'));
const SaleSettings = lazy(() => import('./settings/SaleSettings'));
const POSSettings = lazy(() => import('./settings/POSSettings'));
const PrefixSettings = lazy(() => import('./settings/PrefixSettings'));
const BusinessLocations = lazy(() => import('./settings/BusinessLocations'));
const PackageSubscription = lazy(() => import('./settings/PackageSubscription'));

// Correctly lazy loading named exports
const EmailSettings = lazy(() => import('./settings/CommunicationSettings').then(m => ({ default: m.EmailSettings })));
const SMSSettings = lazy(() => import('./settings/CommunicationSettings').then(m => ({ default: m.SMSSettings })));

const InvoiceSettings = lazy(() => import('./settings/TechnicalSettings').then(m => ({ default: m.InvoiceSettings })));
const BarcodeSettings = lazy(() => import('./settings/TechnicalSettings').then(m => ({ default: m.BarcodeSettings })));
const PrinterSettings = lazy(() => import('./settings/TechnicalSettings').then(m => ({ default: m.PrinterSettings })));

const TableSettings = lazy(() => import('./settings/RestaurantSettings').then(m => ({ default: m.TableSettings })));
const ServiceSettings = lazy(() => import('./settings/RestaurantSettings').then(m => ({ default: m.ServiceSettings })));

const Placeholder = ({ title }: { title: string }) => (
  <div className="p-20 text-center text-slate-400">
    <SettingsIcon size={48} className="mx-auto mb-4 opacity-10" />
    <h3 className="text-lg font-bold">Module {title}</h3>
    <p className="text-sm">Konfigurasi mendalam untuk bagian ini akan segera hadir.</p>
  </div>
);

interface SettingsProps {
  view: NavSection;
}

const Settings: React.FC<SettingsProps> = ({ view }) => {
  const renderContent = () => {
    switch (view) {
      case NavSection.BS_Business: return <BusinessSettings />;
      case NavSection.BS_Tax: return <TaxSettings />;
      case NavSection.BS_Product: return <ProductSettings />;
      case NavSection.BS_Contact: return <ContactSettings />;
      case NavSection.BS_Sale: return <SaleSettings />;
      case NavSection.BS_POS: return <POSSettings />;
      case NavSection.BS_Prefixes: return <PrefixSettings />;
      
      case NavSection.BS_Email: return <EmailSettings />;
      case NavSection.BS_SMS: return <SMSSettings />;
      
      case NavSection.SettingsInvoice: return <InvoiceSettings />;
      case NavSection.SettingsBarcode: return <BarcodeSettings />;
      case NavSection.SettingsPrinters: return <PrinterSettings />;
      
      case NavSection.SettingsTables: return <TableSettings />;
      case NavSection.SettingsServices: return <ServiceSettings />;
      
      case NavSection.SettingsLocations: return <BusinessLocations />;
      case NavSection.SettingsSubscription: return <PackageSubscription />;
      
      default: return <Placeholder title={view.replace(/bs_|settings_/g, '').toUpperCase()} />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
             <SettingsIcon className="text-primary" size={28} /> 
             <span>{view.replace(/bs_|settings_/g, '').replace(/_/g, ' ').toUpperCase()}</span>
           </h2>
           <p className="text-sm text-slate-500 mt-1">Refine your workflow preferences</p>
        </div>
        <button className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-2xl text-sm font-bold shadow-xl hover:bg-slate-800 transition">
           <Save size={18} /> <span>Save Changes</span>
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden min-h-[60vh]">
         <Suspense fallback={<div className="p-20 text-center font-bold text-slate-400 italic">Initializing module...</div>}>
            {renderContent()}
         </Suspense>
      </div>
    </div>
  );
};

export default Settings;
