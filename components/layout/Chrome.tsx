"use client";

import { usePathname } from "next/navigation";
import { isBareRoute } from "@/lib/route-flags";

/** Renders children only on regular pages (hidden on /admin and /lp landing pages). */
export default function Chrome({ children }: { children: React.ReactNode }) {
  return isBareRoute(usePathname()) ? null : <>{children}</>;
}
