import React, { ChangeEvent } from 'react';
import TextInput from './TextInput';
import { formatPhone } from '../../utils/formatPhone';

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({ value, onChange, ...props }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    onChange(formatted);
  };

  return (
    <TextInput
      value={value}
      onChange={handleChange}
      placeholder="(11) 99999-9999"
      maxLength={15} // (11) 12345-6789 = 15 chars
      {...props}
    />
  );
};

export default PhoneInput;
