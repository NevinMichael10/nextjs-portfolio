"use client";

import type { Certificate } from "@/types/certificate";
import { useState } from "react";
import { ListHeading } from "@/components/ui/list-heading";
import { SearchField } from "@/components/ui/search-field";
import { certificates } from "@/lib/constants";
import { cn } from "@/lib/utils";
import CertificateDialog from "./certificate-dialog";
import CertificateRow from "./certificate-row";
import CertificateViewer from "./certificate-viewer";

const FilteredCerts = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selected, setSelected] = useState<Certificate>();
  const [open, setOpen] = useState(false);

  const term = searchValue.trim().toLowerCase();
  const searching = term !== "";
  const filteredCerts = certificates.filter((certificate) =>
    [certificate.certificateName, certificate.description, certificate.issuer].some((text) =>
      text.toLowerCase().includes(term),
    ),
  );

  const openCertificate = (certificate: Certificate) => {
    setSelected(certificate);
    setOpen(true);
  };

  return (
    <>
      {!searching && <CertificateViewer certificates={certificates} onOpen={openCertificate} />}

      <section aria-labelledby="cert-list" className={cn(!searching && "mt-[clamp(2.5rem,5vw,5rem)]")}>
        <ListHeading
          id="cert-list"
          title={searching ? "Search results" : "All certificates"}
          count={filteredCerts.length}
        >
          <SearchField
            label="Search certificates"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            className="max-[561px]:w-full"
          />
        </ListHeading>

        {filteredCerts.length === 0 ? (
          <p className="border-y py-12 text-center text-copy">
            No certificate found.{" "}
            <button
              type="button"
              className="ml-2 text-foreground underline underline-offset-4"
              onClick={() => setSearchValue("")}
            >
              Clear search
            </button>
          </p>
        ) : (
          <ul>
            {filteredCerts.map((certificate) => (
              <CertificateRow key={certificate.id} certificate={certificate} onOpen={openCertificate} />
            ))}
          </ul>
        )}
      </section>

      <CertificateDialog certificate={selected} open={open} onOpenChange={setOpen} />
    </>
  );
};

export default FilteredCerts;
