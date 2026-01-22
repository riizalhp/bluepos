
import React from 'react';
import { Users } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, ToggleSwitch } from './Shared';

const ContactSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Contact Management Preferences" icon={Users} />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="Default Credit Limit" helpText="Applied to new customers if not specified">
          <TextInput type="number" placeholder="0.00" />
       </InputGroup>
       <ToggleSwitch label="Enable Customer Groups" description="Manage VIP, Wholesale, and Retail tiers" defaultChecked />
       <ToggleSwitch label="Enable Contact ID" description="Auto-generate IDs for suppliers/customers" defaultChecked />
    </div>
  </div>
);

export default ContactSettings;
