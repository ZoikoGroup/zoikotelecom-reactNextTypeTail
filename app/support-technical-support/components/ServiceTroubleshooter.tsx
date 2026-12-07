"use client";

import { useState } from "react";
import ChooseServiceSection from "./ChooseServiceSection";
import Troubleshooter from "./Troubleshooter";
import type { ServiceId } from "./troubleshooter-data";

/** Links section 01 (service cards) to section 02 (troubleshooter). */
export default function ServiceTroubleshooter() {
  // `n` changes on every pick so the troubleshooter remounts fresh with that service.
  const [pick, setPick] = useState<{ service: ServiceId; n: number } | null>(null);

  return (
    <>
      <ChooseServiceSection onPick={(service) => setPick((p) => ({ service, n: (p?.n ?? 0) + 1 }))} />
      <Troubleshooter key={pick?.n ?? 0} initialService={pick?.service} />
    </>
  );
}
