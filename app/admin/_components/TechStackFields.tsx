import TextInput from "./TextInput";

type Props = {
  name: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  editing?: boolean;
  children: React.ReactNode;
};

export default function TechStackFields({ name, onChange, editing, children }: Props) {
  return (
    <div className={editing ? "flex flex-col gap-6 text-[#1f2a2a]" : "flex flex-col gap-8"}>
      <TextInput id={editing ? "techstack-name" : "name"} label="Nama tool atau teknologi"
        type="text" name="name" value={name} onChange={onChange}
        placeholder={editing ? "Contoh: Python, Django, JavaScript, Node.js" : "Python, Django, JavaScript, Node.js, etc."}
        required />
      {children}
    </div>
  );
}
