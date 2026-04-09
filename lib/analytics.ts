"use client";

export type AnalyticsEventName =
  | "primary_cta_click"
  | "proof_cta_click"
  | "form_submit_attempt"
  | "form_submit_success"
  | `section_depth_${string}`;

type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: AnalyticsProps) => void;
    plausible?: (eventName: string, options?: { props?: AnalyticsProps }) => void;
  }
}

export function trackEvent(eventName: AnalyticsEventName, props?: AnalyticsProps) {
  if (typeof window === "undefined") {
    return;
  }

  window.gtag?.("event", eventName, props);
  window.plausible?.(eventName, props ? { props } : undefined);
}