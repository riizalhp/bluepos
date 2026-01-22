
import React from 'react';
import { Store } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, SelectInput } from './Shared';

const BusinessSettings: React.FC = () => (
  <div className="p-10 space-y-10 animate-fade-in">
    <FormHeader title="Basic Business Configuration" icon={Store} />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="space-y-6">
        <InputGroup label="Business Name" required>
          <TextInput defaultValue="BluePOS Restaurant & Coffee" placeholder="Enter business name" />
        </InputGroup>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="Start Date">
            <TextInput type="date" defaultValue="2023-01-01" />
          </InputGroup>
          <InputGroup label="Profit Margin (%)" helpText="Used for default selling price">
            <TextInput type="number" defaultValue="25" />
          </InputGroup>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="Currency">
            <SelectInput><option>IDR (Rp)</option><option>USD ($)</option></SelectInput>
          </InputGroup>
          <InputGroup label="Symbol Placement">
            <SelectInput><option>Before Amount</option><option>After Amount</option></SelectInput>
          </InputGroup>
        </div>
      </div>
      <div className="space-y-6">
        <InputGroup label="Time Zone">
           <SelectInput><option>Asia/Jakarta (GMT+07:00)</option><option>UTC (GMT+00:00)</option></SelectInput>
        </InputGroup>
        <InputGroup label="Stock Accounting Method">
           <SelectInput><option>FIFO (First In First Out)</option><option>LIFO (Last In First Out)</option></SelectInput>
        </InputGroup>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="Date Format">
            <SelectInput><option>dd/mm/yyyy</option><option>mm-dd-yyyy</option></SelectInput>
          </InputGroup>
          <InputGroup label="Time Format">
            <SelectInput><option>24 Hour</option><option>12 Hour (AM/PM)</option></SelectInput>
          </InputGroup>
        </div>
      </div>
    </div>
  </div>
);

export default BusinessSettings;
