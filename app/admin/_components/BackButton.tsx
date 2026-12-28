import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa"; 

// Definisi tipe data untuk props
interface DynamicBackButtonProps {
  href: string; 
  label?: string;
}

const BackButton: React.FC<DynamicBackButtonProps> = ({
  href,
  label = "Kembali",
}) => {
  return (
    <Link
      href={href}
      className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#174c43] hover:underline">
      <FaArrowLeft />
      <span>{label}</span>
    </Link>
  );
};

export default BackButton;
