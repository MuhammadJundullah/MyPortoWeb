import { useEffect, useRef } from "react";
import SubmitButton from "./SubmitButton";

type Props = React.ComponentPropsWithoutRef<"form"> & { label: string; busy: boolean };

export default function AdminForm({ label, busy, children, ...props }: Props) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    function save(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || !["s", "Enter"].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat && !busy) form.current?.requestSubmit();
    }
    window.addEventListener("keydown", save);
    return () => window.removeEventListener("keydown", save);
  }, [busy]);

  return (
    <form ref={form} {...props}>
      <fieldset disabled={busy} className="min-w-0">
        {children}
        <SubmitButton label={label} busy={busy} />
      </fieldset>
    </form>
  );
}
