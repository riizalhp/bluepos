
import React from 'react';
import { Hash } from 'lucide-react';
import { FormHeader, InputGroup, TextInput } from './Shared';

const PrefixSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Reference Prefixes" icon={Hash} colorClass="text-indigo-600" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="Purchase Order">
          <TextInput defaultValue="PO-" />
       </InputGroup>
       <InputGroup label="Purchase Return">
          <TextInput defaultValue="PR-" />
       </InputGroup>
       <InputGroup label="Sales Invoice">
          <TextInput defaultValue="INV-" />
       </InputGroup>
       <InputGroup label="Stock Transfer">
          <TextInput defaultValue="ST-" />
       </InputGroup>
    </div>
  </div>
);

export default PrefixSettings;
