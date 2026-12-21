"use client";

import { ReactNode } from "react";
import HolidaySalePopup from "./HolidaySalePopup";

export default function HomeClientWrapper({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {/* Holiday Sale popup: opens on every homepage visit/refresh */}
      <HolidaySalePopup />

      {/* Your massive 2000-line homepage content */}
      {children}
    </>
  );
}
