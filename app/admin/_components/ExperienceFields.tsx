import TextInput from "@/app/admin/_components/TextInput";
import SelectInput from "@/app/admin/_components/SelectInput";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

const typeOptions = [
  { value: "Full-time", label: "Full-time" },
  { value: "Part-time", label: "Part-time" },
  { value: "Contract", label: "Contract" },
  { value: "Freelance", label: "Freelance" },
  { value: "Internship", label: "Internship" },
];

type Props = {
  handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement>;
  experience: { company_name: string; position: string; duration: string; type: string };
  jobdesks: string[];
  setJobdesks: React.Dispatch<React.SetStateAction<string[]>>;
};

export default function ExperienceFields({ handleChange, experience, jobdesks, setJobdesks }: Props) {
  const handleJobdeskChange = (index: number, value: string) => {
    const updatedJobdesks = [...jobdesks];
    updatedJobdesks[index] = value;
    setJobdesks(updatedJobdesks);
  };

  const addJobdesk = () => {
    setJobdesks([...jobdesks, ""]);
  };

  const removeJobdesk = (index: number) => {
    if (jobdesks.length > 1) {
      const updatedJobdesks = jobdesks.filter((_, i) => i !== index);
      setJobdesks(updatedJobdesks);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <TextInput
        id="company_name"
        label="Nama Perusahaan"
        type="text"
        name="company_name"
        value={experience.company_name}
        onChange={handleChange}
        placeholder="PT Teknologi Indonesia"
        required
      />

      <TextInput
        id="position"
        label="Posisi"
        type="text"
        name="position"
        value={experience.position}
        onChange={handleChange}
        placeholder="Senior Frontend Developer"
        required
      />

      <TextInput
        id="duration"
        label="Duration"
        type="text"
        name="duration"
        value={experience.duration}
        onChange={handleChange}
        placeholder="Jan 2023 - Present"
        required
      />

      <SelectInput
        id="type"
        label="Tipe Pekerjaan"
        name="type"
        value={experience.type}
        onChange={handleChange}
        options={typeOptions}
        placeholder="Pilih tipe pekerjaan"
        required
      />

      {/* Jobdesks Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">
            Job Descriptions
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addJobdesk}
            className="flex items-center gap-2">
            <Plus size={16} />
            Add Jobdesk
          </Button>
        </div>

        {jobdesks.map((jobdesk, index) => (
          <div key={index} className="flex gap-2 items-start">
            <div className="flex-1">
              <TextInput
                id={`jobdesk-${index}`}
                label=""
                type="text"
                name={`jobdesk-${index}`}
                value={jobdesk}
                onChange={(e) =>
                  handleJobdeskChange(index, e.target.value)
                }
                placeholder={`Jobdesk ${index + 1}`}
                required={index === 0}
              />
            </div>
            {jobdesks.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeJobdesk(index)}
                className="mt-6 text-red-500 hover:text-red-700 hover:bg-red-50">
                <X size={16} />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
