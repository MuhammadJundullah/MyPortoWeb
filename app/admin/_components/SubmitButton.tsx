import { Button } from "@/components/ui/button";

export default function SubmitButton({ label }: { label: string }) {
  return (
    <div className="flex gap-3 items-center">
      <Button
        type="submit"
        className="my-10 mt-5 bg-[#0F3D3E] text-white hover:cursor-pointer hover:bg-[#185253]">
        {label}
      </Button>
      <span className="text-gray-500 dark:text-gray-200">
        ⌘ + S / Ctrl + S
      </span>
    </div>
  );
}
