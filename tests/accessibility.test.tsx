import { axe } from "jest-axe";
import { render } from "@testing-library/react";
import Home from "@/app/page";

describe("accessibility", () => {
  it("renders the full page without critical or serious axe violations", async () => {
    const { container } = render(<Home />);
    expect(await axe(container)).toHaveNoViolations();
  });
});