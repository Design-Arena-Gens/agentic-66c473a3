"use client";

import { useEffect, useMemo, useState } from "react";
import { usePDF } from "@react-pdf/renderer";
import { SecretBookDocument } from "./SecretBookDocument";

export function PdfDownloadButton() {
  const document = useMemo(() => <SecretBookDocument />, []);
  const [isHovering, setIsHovering] = useState(false);
  const [instance, updateInstance] = usePDF({ document });

  useEffect(() => {
    updateInstance(document);
  }, [document, updateInstance]);

  const isLoading = instance.loading || !instance.url;

  return (
    <a
      href={instance.url ?? undefined}
      download="the-secret-summary-hindi.pdf"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="download-button"
      aria-live="polite"
      role="button"
      tabIndex={0}
    >
      {isLoading ? "पीडीएफ तैयार हो रही है..." : isHovering ? "डाउनलोड शुरू करें" : "सुंदर पीडीएफ डाउनलोड करें"}
    </a>
  );
}
