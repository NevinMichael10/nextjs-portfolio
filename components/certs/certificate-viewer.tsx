"use client";

import type { Certificate } from "@/types/certificate";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, MaximizeIcon } from "lucide-react";
import { displayCase, primaryActionStyle, stripe } from "@/lib/styles";
import { cn } from "@/lib/utils";

const stepButton =
  "grid size-[2.64rem] place-items-center rounded-lg border border-edge bg-panel transition-colors hover:border-edge-hover hover:bg-muted motion-safe:active:translate-y-px pointer-coarse:size-11 [&_svg]:size-5";

type CertificateViewerProps = {
  certificates: Certificate[];
  onOpen: (certificate: Certificate) => void;
};

const CertificateViewer = ({ certificates, onOpen }: CertificateViewerProps) => {
  const [index, setIndex] = useState(0);
  const certificate = certificates[index];
  if (!certificate) return null;

  const step = (offset: number) => setIndex((index + offset + certificates.length) % certificates.length);

  return (
    <section
      aria-label="Certificate viewer"
      className={cn(displayCase, stripe, "grid min-h-[24.75rem] grid-cols-2 items-center max-[801px]:min-h-0 max-[801px]:grid-cols-1")}
    >
      <div className="grid place-items-center px-[9%] pt-14 pb-12 max-[801px]:px-[12%] max-[801px]:pt-12 max-[801px]:pb-4">
        <button
          type="button"
          aria-label={`Open ${certificate.certificateName} full size`}
          onClick={() => onOpen(certificate)}
          className="group relative w-full rotate-[-4deg] rounded-[6px] bg-white p-[2.5%] shadow-[0_1px_2px_#0003,0_18px_30px_-12px_#13151a5c] transition-transform duration-300 ease-detent hover:rotate-[-2deg] dark:brightness-90"
        >
          <Image
            key={certificate.id}
            src={certificate.imgPath}
            alt={`${certificate.certificateName} certificate`}
            width={1200}
            height={900}
            sizes="(width < 801px) 74vw, 480px"
            loading="eager"
            className="aspect-[1.3] w-full object-contain motion-safe:animate-[surface-fade_260ms_ease-out]"
          />
        </button>
      </div>

      <div className="px-[clamp(1.15rem,4vw,3.6rem)] py-10 pl-2 max-[801px]:px-[1.35rem] max-[801px]:pt-2 max-[801px]:pb-6">
        <div aria-live="polite" className="min-h-[14.5rem] max-[801px]:min-h-[11.5rem] max-[561px]:min-h-[13.5rem]">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-compact">
            <span className="flex items-center gap-2.5 font-medium before:size-2 before:rounded-[20%] before:bg-orange">
              {certificate.issuer}
            </span>
            <span className="border-l border-edge pl-3 font-mono text-[.84rem] text-muted-foreground">
              {certificate.issueDate}
            </span>
          </p>
          <h2 className="mt-4 text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.1] font-heading tracking-heading text-balance">
            {certificate.certificateName}
          </h2>
          <p className="mt-4 text-[1.02rem]/[1.57] text-pretty text-copy">{certificate.description}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-2 gap-y-4">
          <button type="button" className={cn(primaryActionStyle, "max-[561px]:[&_svg]:hidden")} onClick={() => onOpen(certificate)}>
            <MaximizeIcon aria-hidden="true" />
            View certificate
          </button>
          <div className="flex items-center gap-[.45rem]">
            <span className="mr-2 font-mono text-[.9rem] text-muted-foreground">
              <span className="text-foreground">{index + 1}</span> / {certificates.length}
            </span>
            <button type="button" aria-label="Previous certificate" className={stepButton} onClick={() => step(-1)}>
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next certificate" className={stepButton} onClick={() => step(1)}>
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificateViewer;
