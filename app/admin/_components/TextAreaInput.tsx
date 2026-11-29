import React from "react";
import { Label } from "@/components/ui/label"; 

// Definisi tipe data untuk props
interface DynamicTextareaProps {
  id: string; 
  label: string; 
  name: string;
  value: string;
  placeholder: string; 
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; 
  required?: boolean;
}

const TextAreaInput: React.FC<DynamicTextareaProps> = ({
  id,
  label,
  name,
  value,
  placeholder,
  onChange,
  required = false,
}) => {
  return (
    <div className="grid w-full gap-1.5 dark:text-white text-black">
      <Label htmlFor={id}>{label}</Label>
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#dfe5e2] bg-white p-3 text-sm text-[#1f2a2a] placeholder:text-[#9aa5a2] outline-none transition focus:border-[#0F3D3E] focus:ring-2 focus:ring-[#0F3D3E]/10"
        required={required}
      />
    </div>
  );
};

export default TextAreaInput;
