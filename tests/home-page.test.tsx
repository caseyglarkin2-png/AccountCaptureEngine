import { axe } from "jest-axe";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders both hero anchors and the proof and fit targets", async () => {
    const { container } = render(<Home />);

    expect(screen.getByRole("link", { name: /see the partner system/i })).toHaveAttribute("href", "#machine");
    expect(screen.getByRole("link", { name: /see the proof first/i })).toHaveAttribute("href", "#proof");
    expect(screen.getByRole("heading", { name: /one funnel\. three clean entry points\./i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /same studio\. different buyer read\./i })).toBeInTheDocument();
    expect(container.querySelector("section#paths")).toBeInTheDocument();
    expect(container.querySelector("section#adaptation")).toBeInTheDocument();
    expect(container.querySelector("section#machine")).toBeInTheDocument();
    expect(container.querySelector("section#proof")).toBeInTheDocument();
    expect(container.querySelector("section#fit")).toBeInTheDocument();
    expect(screen.getAllByText(/tier/i).length).toBeGreaterThan(0);
    expect(await axe(container)).toHaveNoViolations();
  });
});