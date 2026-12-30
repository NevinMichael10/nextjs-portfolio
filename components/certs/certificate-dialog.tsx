"use client";

import type { Certificate } from "@/types/certificate";
import { useState } from "react";
import Image from "next/image";
import { XIcon } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { iconButton } from "@/lib/styles";
import { cn } from "@/lib/utils";

type CertificateDialogProps = {
  certificate: Certificate | undefined;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CertificateDialog = ({ certificate, open, onOpenChange }: CertificateDialogProps) => {
  const [loadedId, setLoadedId] = useState<number>();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(94vw,62rem)]">
        {certificate && (
          <>
            <div className="flex items-center justify-between gap-4 py-3 pr-3 pl-5">
              <div className="min-w-0">
                <DialogTitle className="text-[1.1rem] leading-heading font-[550] tracking-subheading text-pretty">
                  {certificate.certificateName}
                </DialogTitle>
                <p className="mt-0.5 font-mono text-[.8rem] text-muted-foreground">
                  {certificate.issuer} · {certificate.issueDate}
                </p>
              </div>
              <DialogClose aria-label="Close" className={cn(iconButton, "max-[801px]:size-11")}>
                <XIcon aria-hidden="true" />
              </DialogClose>
            </div>
            <div className="relative border-t bg-muted">
              {loadedId !== certificate.id && (
                <p role="status" className="absolute inset-0 grid place-items-center font-mono text-detail text-muted-foreground">
                  Loading certificate…
                </p>
              )}
              <Image
                key={certificate.id}
                onLoad={() => setLoadedId(certificate.id)}
                src={certificate.imgPath}
                alt={`${certificate.certificateName} certificate`}
                width={1650}
                height={1275}
                sizes="(width < 1060px) 94vw, 992px"
                className="relative h-auto max-h-[calc(92dvh-5rem)] w-full object-contain"
              />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CertificateDialog;
