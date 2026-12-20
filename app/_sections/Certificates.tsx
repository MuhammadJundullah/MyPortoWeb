"use client";

import { useState } from "react";
import * as React from "react";
import Image from "next/image";
type CertificatesType = { id: number; name: string; desc: string; date: string; site: string; photo: string | null };
import CustomAnimatedContent from "@/app/_components/AnimatedContent/CustomAnimateContent";
import ImageModal from "@/app/_components/ImageModal/ImageModal";

interface CertificatesProps {
  data: CertificatesType[];
}

export default function CertificatesComponent({ data }: CertificatesProps) {
  const certificates = data;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState<string | null>(null);
  const [selectedSite, setSelectedSite] = useState<string | null>(null);

  const DEFAULT_CERTIFICATE_WIDTH = 900;
  const DEFAULT_CERTIFICATE_HEIGHT = 700;

  const openModal = (src: string, alt: string, site: string) => {
    setSelectedImage(src);
    setSelectedAlt(alt);
    setSelectedSite(site);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setSelectedAlt(null);
    setSelectedSite(null);
  };

  return (
    <section id="certificates">
      <div className="mx-5 mb-12 flex max-w-6xl flex-col sm:mx-auto sm:py-12">
        <div className="mb-6 flex items-center gap-4"><span className="rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Pencapaian</span><span className="h-px flex-1 bg-[#dfe5e2]" /></div>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#1f2a2a] sm:text-4xl">My Certifications</h2>
        <div className="rounded-[2rem] bg-white p-5 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.length === 0 ? (
              <p className="col-span-full text-center text-gray-500 dark:text-gray-300">
                No certificates to display yet.
              </p>
            ) : (
              certificates.map((certificate, i) => {
                const animationDistance = 50;
                const animationDelay = i * 0.08;
                const finalDirection = "vertical";
                const finalDistance = animationDistance;

                const imageUrl = certificate.photo || "";

                return (
                  <div
                    key={i}
                    className="w-full cursor-pointer overflow-hidden rounded-[1.5rem] border border-[#edf0ee] bg-white transition-shadow duration-300 hover:shadow-lg"
                    onClick={() =>
                      openModal(imageUrl, certificate.name, certificate.site)
                    }>
                    <CustomAnimatedContent
                      distance={finalDistance}
                      direction={finalDirection}
                      initialOpacity={0}
                      animateOpacity
                      threshold={0.1}
                      delay={animationDelay}>
                      <div>
                        <Image
                          src={imageUrl}
                          alt={certificate.name}
                          width={345}
                          height={140}
                          className="w-full cursor-pointer"
                          style={{ objectFit: "cover" }}
                        />
                        <div className="mx-auto items-center justify-center px-5 py-4 text-left">
                          <h3 className="font-bold text-[#1f2a2a]">
                            {certificate.desc}
                          </h3>
                          <time className="mt-2 inline-flex rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-medium text-[#697674]">
                            {certificate.date}
                          </time>
                        </div>
                      </div>
                    </CustomAnimatedContent>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {selectedImage && selectedAlt && (
        <ImageModal
          src={selectedImage}
          alt={selectedAlt}
          site={selectedSite}
          onClose={closeModal}
          originalWidth={DEFAULT_CERTIFICATE_WIDTH}
          originalHeight={DEFAULT_CERTIFICATE_HEIGHT}
        />
      )}
    </section>
  );
}
