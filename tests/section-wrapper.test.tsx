import { render } from "@testing-library/react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import * as analytics from "@/lib/analytics";

describe("SectionWrapper", () => {
  it("renders a labelled section with the supplied id", () => {
    const { container } = render(
      <SectionWrapper id="proof" label="Proof">
        <div>Section body</div>
      </SectionWrapper>,
    );

    const element = container.querySelector("section#proof");

    expect(element).toHaveAttribute("aria-label", "Proof");
  });

  it("tracks a depth event when intersection fires", () => {
    const trackSpy = vi.spyOn(analytics, "trackEvent").mockImplementation(() => undefined);

    let callback: IntersectionObserverCallback | undefined;

    class TriggeringIntersectionObserver {
      constructor(observerCallback: IntersectionObserverCallback) {
        callback = observerCallback;
      }

      disconnect() {}
      observe() {}
      unobserve() {}
    }

    window.IntersectionObserver = TriggeringIntersectionObserver as unknown as typeof IntersectionObserver;

    render(
      <SectionWrapper id="proof" label="Proof">
        <div>Body</div>
      </SectionWrapper>,
    );

    callback?.([
      {
        boundingClientRect: {} as DOMRectReadOnly,
        intersectionRatio: 1,
        intersectionRect: {} as DOMRectReadOnly,
        isIntersecting: true,
        rootBounds: null,
        target: document.querySelector("section#proof") as Element,
        time: 0,
      },
    ], {} as IntersectionObserver);

    expect(trackSpy).toHaveBeenCalledWith("section_depth_proof");
  });
});