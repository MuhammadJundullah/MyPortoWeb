import SectionHeading from "./SectionHeading";
import Link from "next/link";
import { aboutType } from "@/lib/type";

interface props {
  data: aboutType;
  email: string;
  phone: string;
}

const About = ({ data, email, phone }: props) => {
  return (
    <section id="about">
      <SectionHeading number="01" title="About Me" />
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <p className="whitespace-pre-line text-xl leading-relaxed tracking-tight sm:text-2xl">{data.about}</p>
        <div className="leading-7 text-[#626262]">
          {data.what_i_do && <>
            <h3 className="mb-3 font-medium text-[#171717]">What I do</h3>
            <p className="whitespace-pre-line">{data.what_i_do}</p>
          </>}
          <div className="mt-6 flex gap-6 text-sm font-medium text-[#174c43] underline underline-offset-4">
            {email && <Link href={`mailto:${email}`}>Email ↗</Link>}
            {phone && <Link href={`https://api.whatsapp.com/send/?phone=${phone.replace(/\D/g, "")}&text&type=phone_number&app_absent=0`} target="_blank" rel="noopener noreferrer">WhatsApp ↗</Link>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
