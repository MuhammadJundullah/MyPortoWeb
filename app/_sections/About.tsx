"use client";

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
      <div className="mx-5 mb-10 flex max-w-6xl flex-col text-[#1f2a2a] sm:mx-auto sm:mb-16">
        <div className="rounded-[2rem] bg-white p-7 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-12">
          <span className="mb-6 inline-flex rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Tentang</span>
          <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">About Me</h2>
          <div>
            <p className="text-lg leading-8 text-[#52615e] sm:text-2xl sm:leading-10">
              {data.about}
            </p>
            <div className="mt-10 border-t border-[#e8edeb] pt-8">
              <h3 className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">What I do</h3>
              <p className="text-base leading-8 text-[#52615e] sm:text-lg">
                {data.what_i_do}
                <br />
                <br />
                <Link
                  href={`mailto:${email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F3D3E] underline-offset-4 hover:underline">
                  Feel free to reach out via email
                </Link>
                {phone && <> or{" "}<Link
                  href={`https://api.whatsapp.com/send/?phone=${phone.replace(/\D/g, "")}&text&type=phone_number&app_absent=0`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F3D3E] underline-offset-4 hover:underline">
                  WhatsApp
                </Link></>}
                . Let’s connect and create something great together!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
