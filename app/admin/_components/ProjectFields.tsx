import TextInput from "./TextInput";
import TextAreaInput from "./TextAreaInput";
import SelectInput from "./SelectInput";

const statusOptions = [
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

type Props = {
  handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement>;
  project: { judul: string; desc: string; tech: string; status: string };
  handleTextareaChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  children: React.ReactNode;
};

export default function ProjectFields({ handleChange, project, handleTextareaChange, children }: Props) {
  return (
    <div className="flex flex-col gap-8">
      <TextInput
        id="judul"
        label="Nama Proyek"
        type="text"
        name="judul"
        value={project.judul}
        onChange={handleChange}
        placeholder="Nama Proyek"
        required
      />

      {children}

      <SelectInput
        id="status"
        label="Status"
        name="status"
        value={project.status}
        onChange={handleChange}
        options={statusOptions}
        placeholder="Pilih status"
        required
      />

      <TextAreaInput
        id="desc"
        label="Description (bisa pakai tag HTML)"
        name="desc"
        value={project.desc}
        onChange={handleTextareaChange}
        placeholder="Project Description."
        required
      />
      <TextInput
        id="tech"
        label="Tools yang digunakan (pisahkan dengan koma)"
        type="text"
        name="tech"
        value={project.tech || ""}
        onChange={handleChange}
        placeholder="React, TypeScript, PostgreSQL"
      />
    </div>
  );
}
