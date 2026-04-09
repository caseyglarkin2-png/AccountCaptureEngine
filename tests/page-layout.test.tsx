import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { render, screen, within } from "@testing-library/react";
import { PageLayout } from "@/components/layout/PageLayout";

describe("PageLayout", () => {
  it("renders a skip link and reachable main landmark", async () => {
    const { container } = render(
      <PageLayout>
        <section>Body</section>
      </PageLayout>,
    );

    expect(screen.getByRole("link", { name: /skip to main content/i })).toHaveAttribute("href", "#main-content");
    expect(container.querySelector("main#main-content")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("opens and closes the mobile navigation panel", async () => {
    const user = userEvent.setup();

    render(
      <PageLayout>
        <section>Body</section>
      </PageLayout>,
    );

    const toggle = screen.getByRole("button", { name: /open navigation/i });

    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    const mobileNav = screen.getByRole("navigation", { name: /mobile/i });

    expect(mobileNav).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /close navigation/i })).toHaveAttribute("aria-expanded", "true");

    await user.click(within(mobileNav).getByRole("link", { name: /system/i }));

    expect(screen.getByRole("button", { name: /open navigation/i })).toHaveAttribute("aria-expanded", "false");
  });
});