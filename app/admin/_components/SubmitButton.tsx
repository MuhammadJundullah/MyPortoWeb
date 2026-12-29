import Loading from "@/app/_components/Loading";
import { Button } from "@/components/ui/button";

export default function SubmitButton({ label, busy }: { label: string; busy: boolean }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#e4e4e0] pt-6">
      <Button
        type="submit"
        className="admin-primary">
        {busy ? <Loading variant="inline" label="Menyimpan" /> : label}
      </Button>
      <span className="font-mono text-xs text-[#626262]">
        ⌘ + S / Ctrl + S
      </span>
    </div>
  );
}
