import React from "react";
import { Label } from "@/components/ui/label";

// Definisi tipe data untuk setiap opsi
interface SelectOption {
  value: string;
  label: string;
}

// Definisi tipe data untuk props
interface DynamicSelectProps {
  id: string;
  label: string; 
  name: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; 
  options: SelectOption[];
  placeholder?: string; 
  required?: boolean;
}

const SelectInput: React.FC<DynamicSelectProps> = ({
  id,
  label,
  name,
  value,
  onChange,
  options,
  placeholder = "Pilih...",
  required = false,
}) => {
  return (
    <div className="grid w-full max-w-sm gap-1.5 text-[#344240]">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        className="select w-full rounded-xl border border-[#dfe5e2] bg-white px-4 py-3 text-[#1f2a2a]"
        required={required}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
