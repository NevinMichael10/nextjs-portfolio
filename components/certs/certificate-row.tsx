"use client";

import type { Certificate } from "@/types/certificate";
import Image from "next/image";
import { MaximizeIcon } from "lucide-react";
import { groupUnderline, monoLabel } from "@/lib/styles";
import { cn } from "@/lib/utils";

type CertificateRowProps = {
  certificate: Certificate;
  onOpen: (certificate: Certificate) => void;
};

const CertificateRow = ({ certificate, onOpen }: CertificateRowProps) => {
  const { id, certificateName, description, imgPath, issueDate, issuer } = certificate;

  return (
    <li id={`cert-${id}`} className="border-t last:border-b target:bg-orange/7">
      <button
        type="button"
        onClick={() => onOpen(certificate)}
        className="group grid w-full grid-cols-[6.4rem_1fr_11.5rem_1.25rem] items-center gap-x-6 py-[1.37rem] text-left max-[921px]:grid-cols-[5.4rem_1fr_1.25rem] max-[561px]:grid-cols-[4.4rem_1fr_1.1rem] max-[561px]:gap-x-4 max-[561px]:py-[1.15rem]"
      >
        <Image
          src={imgPath}
          alt=""
          width={208}
          height={160}
          sizes="104px"
          className="aspect-[1.3] w-full rounded-md border border-edge bg-white object-cover"
        />
        <span className="min-w-0">
          <span className={cn("block text-[1.14rem] leading-heading font-[550] tracking-[-.032em] text-balance", groupUnderline)}>
            {certificateName}
          </span>
          <span className="mt-1 block max-w-[62ch] text-pretty text-copy max-[561px]:text-body/control">{description}</span>
          <span className={cn(monoLabel, "mt-2 hidden text-[.8rem] max-[921px]:block")}>
            {issuer} · <span className="whitespace-nowrap">{issueDate}</span>
          </span>
        </span>
        <span className={cn(monoLabel, "text-right max-[921px]:hidden")}>
          <span className="block text-copy">{issuer}</span>
          {issueDate}
        </span>
        <MaximizeIcon
          aria-hidden="true"
          className="size-[1.05rem] stroke-[1.7] text-muted-foreground transition-colors group-hover:text-signal-ink"
        />
        <span className="sr-only">Open full size</span>
      </button>
    </li>
  );
};

export default CertificateRow;
