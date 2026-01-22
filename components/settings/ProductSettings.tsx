
import React from 'react';
import { Box } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, SelectInput, ToggleSwitch } from './Shared';

const ProductSettings: React.FC = () => (
  <div className="p-10 space-y-8">
    <FormHeader title="Product & Inventory Structure" icon={Box} colorClass="text-blue-500" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <InputGroup label="SKU Prefix">
          <TextInput defaultValue="PRO-" />
       </InputGroup>
       <InputGroup label="Default Unit">
          <SelectInput><option>Pieces (Pc)</option><option>Kilogram (Kg)</option></SelectInput>
       </InputGroup>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <ToggleSwitch label="Enable Brands" defaultChecked />
       <ToggleSwitch label="Enable Categories" defaultChecked />
       <ToggleSwitch label="Enable Sub-Categories" defaultChecked />
       <ToggleSwitch label="Enable Product Expiry" description="Required for food ingredients tracking" defaultChecked />
       <ToggleSwitch label="Enable Racks / Rows" description="Track precise warehouse location" />
       <ToggleSwitch label="Product Image Required" />
    </div>
  </div>
);

export default ProductSettings;
