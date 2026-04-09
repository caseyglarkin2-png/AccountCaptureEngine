"use client";

import type { ReactNode } from "react";
import { Component } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-6 px-6 py-16 text-center text-foreground">
          <p className="eyebrow">Recovery Surface</p>
          <h1 className="text-4xl font-semibold">The page tripped. The build lane did not.</h1>
          <p className="text-base text-muted">
            Reload the page and pick the thread back up. If the issue persists, the client layer needs another pass.
          </p>
          <button
            className="focus-ring mx-auto rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-950"
            onClick={() => window.location.reload()}
            type="button"
          >
            Reload the page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}