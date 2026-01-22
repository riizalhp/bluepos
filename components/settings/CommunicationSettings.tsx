
import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { FormHeader, InputGroup, TextInput, SelectInput } from './Shared';

export const EmailSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="Email Notification Settings" icon={Mail} />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="Mail Driver">
          <SelectInput><option>SMTP</option><option>Mailgun</option></SelectInput>
       </InputGroup>
       <InputGroup label="Host">
          <TextInput placeholder="smtp.mailtrap.io" />
       </InputGroup>
       <InputGroup label="Port">
          <TextInput placeholder="2525" />
       </InputGroup>
       <InputGroup label="Username">
          <TextInput placeholder="Your SMTP username" />
       </InputGroup>
    </div>
  </div>
);

export const SMSSettings: React.FC = () => (
  <div className="p-10 space-y-8 animate-fade-in">
    <FormHeader title="SMS Gateway Configuration" icon={MessageSquare} colorClass="text-purple-600" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <InputGroup label="SMS Service">
          <SelectInput><option>Twilio</option><option>Nexmo</option></SelectInput>
       </InputGroup>
       <InputGroup label="API Key">
          <TextInput type="password" placeholder="••••••••••••" />
       </InputGroup>
    </div>
  </div>
);
