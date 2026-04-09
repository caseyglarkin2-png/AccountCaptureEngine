"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  eventName?: AnalyticsEventName;
};

export function TrackedLink({ children, eventName, onClick, ...props }: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        if (eventName) {
          trackEvent(eventName);
        }

        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}