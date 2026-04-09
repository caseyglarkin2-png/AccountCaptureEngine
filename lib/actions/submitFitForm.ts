"use server";

import { headers } from "next/headers";
import { z } from "zod";

const rateLimitWindowMs = 60_000;
const rateLimitStore = new Map<string, number>();

const fitFormSchema = z.object({
  bottleneck: z.string().max(500, "Keep the bottleneck under 500 characters."),
  company: z.string().min(1, "Company is required.").max(100, "Company is too long."),
  email: z.string().min(1, "Work email is required.").email("Enter a valid work email.").max(254, "Email is too long."),
  name: z.string().min(1, "Name is required.").max(100, "Name is too long."),
});

export type FitFormFieldName = "name" | "email" | "company" | "bottleneck" | "form";

export type FitFormSubmissionState =
  | {
      success: true;
    }
  | {
      success: false;
      errors: Partial<Record<FitFormFieldName, string>>;
    };

function cleanupRateLimitStore(now: number) {
  for (const [key, timestamp] of rateLimitStore.entries()) {
    if (now - timestamp > rateLimitWindowMs) {
      rateLimitStore.delete(key);
    }
  }
}

export async function submitFitForm(formData: FormData): Promise<FitFormSubmissionState> {
  const parsed = fitFormSchema.safeParse({
    bottleneck: formData.get("bottleneck")?.toString() ?? "",
    company: formData.get("company")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    name: formData.get("name")?.toString() ?? "",
  });

  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;

    return {
      success: false,
      errors: {
        bottleneck: flattened.bottleneck?.[0],
        company: flattened.company?.[0],
        email: flattened.email?.[0],
        name: flattened.name?.[0],
      },
    };
  }

  const now = Date.now();
  cleanupRateLimitStore(now);

  const headerStore = await headers();
  const ipAddress =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerStore.get("x-real-ip") ??
    "unknown";

  const previousAttempt = rateLimitStore.get(ipAddress);

  if (previousAttempt && now - previousAttempt < rateLimitWindowMs) {
    return {
      success: false,
      errors: {
        form: "Slow the cadence. Try again in a minute.",
      },
    };
  }

  rateLimitStore.set(ipAddress, now);

  const webhookUrl = process.env.FORM_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      success: false,
      errors: {
        form: "submission_endpoint_not_configured",
      },
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        success: false,
        errors: {
          form: "The submission endpoint rejected the request.",
        },
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      errors: {
        form: "The request could not be sent. Try again shortly.",
      },
    };
  }
}