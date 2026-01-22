
import React from 'react';
import { TrendingUp } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, SelectInput, ToggleSwitch } from './Shared';

const SaleSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Sales & Transaction Rules" icon={TrendingUp} colorClass="text-emerald-600" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="space-y-6">
          <InputGroup label="Default Sale Discount" helpText="Percentage (%)">
             <TextInput type="number" defaultValue="0" />
          </InputGroup>
          <InputGroup label="Default Sale Tax">
             <SelectInput><option>None</option><option>PPN 11%</option></SelectInput>
          </InputGroup>
       </div>
       <div className="space-y-4">
          <ToggleSwitch label="Enable Line Discount" description="Allow discount per item on sales" defaultChecked />
          <ToggleSwitch label="Enable Order Tax" description="Calculate tax on total bill amount" defaultChecked />
          <ToggleSwitch label="Enable Shipping" description="Add shipping charges to sales" />
       </div>
    </div>
  </div>
);

export default SaleSettings;
