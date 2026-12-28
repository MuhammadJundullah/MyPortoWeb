"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import Image from "next/image";
type CertificatesType = { id: number; name: string; desc: string; date: string; site: string; photo: string | null };
import CustomAnimatedContent from "@/app/_components/AnimatedContent/CustomAnimateContent";
import ImageModal from "@/app/_components/ImageModal/ImageModal";

interface CertificatesProps {
  data: CertificatesType[];
}

export default function CertificatesComponent({ data }: CertificatesProps) {
  const certificates = data;
  const [selected, setSelected] = useState<CertificatesType | null>(null);

  const DEFAULT_CERTIFICATE_WIDTH = 900;
  const DEFAULT_CERTIFICATE_HEIGHT = 700;

  return (
    <section id="certificates">
      <SectionHeading number="06" title="Certifications" />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 dark:text-gray-300">
            No certificates to display yet.
          </p>
        ) : (
          certificates.map((certificate) => (
            <CustomAnimatedContent key={certificate.id}>
              <button
                type="button"
                disabled={!certificate.photo || !certificate.name}
                className="cursor-pointer text-left disabled:cursor-default"
                onClick={() => setSelected(certificate)}>
                {certificate.photo && (
                  <span className="block aspect-[4/3] overflow-hidden rounded-[6px] bg-[#eeefeb]">
                    <Image
                      src={certificate.photo}
                      alt={certificate.name}
                      width={345}
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 350px"
                      height={140}
                      className="h-full w-full object-contain"
                    />
                  </span>
                )}
                <span className="block pt-4">
                  <span className="block text-lg font-medium tracking-tight">{certificate.desc || certificate.name}</span>
                  <time className="mt-2 block font-mono text-xs text-[#626262]">
                    {certificate.date}
                  </time>
                </span>
              </button>
            </CustomAnimatedContent>
          ))
        )}
      </div>

      {selected?.photo && selected.name && (
        <ImageModal
          src={selected.photo}
          alt={selected.name}
          site={selected.site}
          onClose={() => setSelected(null)}
          originalWidth={DEFAULT_CERTIFICATE_WIDTH}
          originalHeight={DEFAULT_CERTIFICATE_HEIGHT}
        />
      )}
    </section>
  );
}
