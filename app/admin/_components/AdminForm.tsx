import { useEffect, useRef } from "react";
import SubmitButton from "./SubmitButton";

type Props = React.ComponentPropsWithoutRef<"form"> & { label: string };

export default function AdminForm({ label, children, ...props }: Props) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    function save(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || !["s", "Enter"].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) form.current?.requestSubmit();
    }
    window.addEventListener("keydown", save);
    return () => window.removeEventListener("keydown", save);
  }, []);

  return (
    <form ref={form} {...props}>
      {children}
      <SubmitButton label={label} />
    </form>
  );
}
