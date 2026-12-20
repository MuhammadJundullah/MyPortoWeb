import DateInput from "./DateInput";
import TextInput from "./TextInput";
import TextAreaInput from "./TextAreaInput";
import SelectInput from "./SelectInput";

const options = [
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

type Props = {
  certificate: { name: string; desc: string; site: string; date: string; status: string };
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
  editing?: boolean;
  children: React.ReactNode;
};

export default function CertificateFields({ certificate, onChange, editing, children }: Props) {
  return (
    <div className={editing ? "flex flex-col gap-6" : "flex flex-col gap-8"}>
      <TextInput id="name" label="Nama Sertifikat" type="text" name="name" value={certificate.name}
        onChange={onChange} placeholder={editing ? "Nama sertifikat" : "Udemy Certification"} required />
      {editing ? (
        <TextAreaInput id="desc" label="Deskripsi" name="desc" value={certificate.desc}
          onChange={onChange} placeholder="Deskripsi sertifikat" required />
      ) : (
        <TextInput id="desc" label="Deskripsi" type="text" name="desc" value={certificate.desc}
          onChange={onChange} placeholder="Learning Data Science, Machine Learning, AI on Telkom University" required />
      )}
      {children}
      <DateInput id={editing ? "date" : "certificate-date"} label="Tanggal sertifikat diperoleh"
        name="date" value={certificate.date} onChange={onChange} required />
      <TextInput id="site" label={editing ? "Link verifikasi sertifikat" : "Site (misalnya url verifikasi sertifikat, boleh link drive. dsb)"}
        type={editing ? "url" : "text"} name="site" value={certificate.site} onChange={onChange}
        placeholder={editing ? "https://example.com" : "http://example.com/certificate.pdf"} required />
      <SelectInput id="status" label="Status" name="status" value={certificate.status}
        onChange={onChange} options={options} placeholder="Pilih status" required />
    </div>
  );
}
