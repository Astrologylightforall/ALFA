"use client";

import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { telUrl, waUrl, mapsDirectionsUrl } from "@/lib/contact-links";
import { trackEvent } from "@/lib/tracking";

type Base = { location: string; className?: string; children: ReactNode; "aria-label"?: string };

export function CallLink({ location, className, children, ...rest }: Base) {
  return (
    <a href={telUrl} className={className} aria-label={rest["aria-label"]} onClick={() => trackEvent("call_click", { location })}>
      {children}
    </a>
  );
}

export function WhatsAppLink({ location, message, className, children, ...rest }: Base & { message?: string }) {
  return (
    <a
      href={waUrl(message, location)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={rest["aria-label"]}
      onClick={() => trackEvent("whatsapp_click", { location })}
    >
      {children}
    </a>
  );
}

export function EmailLink({ location, className, children }: Base) {
  return (
    <a href={`mailto:${SITE.email}`} className={className} onClick={() => trackEvent("email_click", { location })}>
      {children}
    </a>
  );
}

export function DirectionsLink({ location, className, children }: Base) {
  return (
    <a
      href={SITE.googleMapsUrl || mapsDirectionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent("directions_click", { location })}
    >
      {children}
    </a>
  );
}
