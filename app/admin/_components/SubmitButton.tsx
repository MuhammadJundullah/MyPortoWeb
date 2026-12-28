import { Button } from "@/components/ui/button";

export default function SubmitButton({ label }: { label: string }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#e4e4e0] pt-6">
      <Button
        type="submit"
        className="admin-primary">
        {label}
      </Button>
      <span className="font-mono text-xs text-[#626262]">
        ⌘ + S / Ctrl + S
      </span>
    </div>
  );
}
