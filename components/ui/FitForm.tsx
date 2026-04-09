"use client";

import { useEffect, useRef, useState } from "react";
import { submitFitForm, type FitFormSubmissionState } from "@/lib/actions/submitFitForm";
import { trackEvent } from "@/lib/analytics";
import { decisionContent } from "@/lib/content/data";

const initialState: FitFormSubmissionState = {
  success: false,
  errors: {},
};

const fieldClassName =
  "focus-ring w-full rounded-2xl border border-white/12 bg-[rgb(3_8_18_/_0.82)] px-4 py-3 text-base text-white placeholder:text-white/36";

export function FitForm() {
  const [pending, setPending] = useState(false);
  const [state, setState] = useState<FitFormSubmissionState>(initialState);
  const successRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (state.success) {
      successRef.current?.focus();
      trackEvent("form_submit_success");
    }
  }, [state]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackEvent("form_submit_attempt");

    setPending(true);

    const result = await submitFitForm(new FormData(event.currentTarget));
    setState(result);
    setPending(false);
  }

  const errors = state.success ? {} : state.errors;

  return (
    <form aria-busy={pending} className="space-y-4 rounded-[1.5rem] border border-white/12 bg-[rgb(3_8_18_/_0.88)] p-5" noValidate onSubmit={handleSubmit}>
      <div>
        <label className="mb-2 block text-sm font-medium text-white" htmlFor="name">
          Name
        </label>
        <input aria-required="true" className={fieldClassName} id="name" maxLength={100} name="name" required type="text" />
        {errors.name ? <p className="mt-2 text-sm text-[var(--danger)]" role="alert">{errors.name}</p> : null}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white" htmlFor="email">
          Work email
        </label>
        <input aria-required="true" className={fieldClassName} id="email" maxLength={254} name="email" required type="email" />
        {errors.email ? <p className="mt-2 text-sm text-[var(--danger)]" role="alert">{errors.email}</p> : null}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white" htmlFor="company">
          Company
        </label>
        <input aria-required="true" className={fieldClassName} id="company" maxLength={100} name="company" required type="text" />
        {errors.company ? <p className="mt-2 text-sm text-[var(--danger)]" role="alert">{errors.company}</p> : null}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white" htmlFor="bottleneck">
          Primary bottleneck
        </label>
        <textarea aria-required="true" className={fieldClassName} id="bottleneck" maxLength={500} name="bottleneck" placeholder="Where does the motion break right now?" required rows={5} />
        {errors.bottleneck ? <p className="mt-2 text-sm text-[var(--danger)]" role="alert">{errors.bottleneck}</p> : null}
      </div>

      {state.success ? (
        <div className="rounded-2xl border border-emerald-300/18 bg-emerald-400/10 p-4 text-sm text-white/88" ref={successRef} tabIndex={-1}>
          <p className="font-semibold">{decisionContent.successTitle}</p>
          <p className="mt-1 text-white/80">{decisionContent.successBody}</p>
        </div>
      ) : null}

      {errors.form ? (
        <p className="rounded-2xl border border-[var(--danger)]/25 bg-[rgb(255_142_142_/_0.08)] p-4 text-sm text-[var(--danger)]" role="alert">
          {errors.form}
        </p>
      ) : null}

      <button
        className="focus-ring inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-950 disabled:cursor-not-allowed disabled:opacity-55"
        disabled={pending}
        type="submit"
      >
        {pending ? "Submitting" : decisionContent.submitLabel}
      </button>
    </form>
  );
}