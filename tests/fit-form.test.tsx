import userEvent from "@testing-library/user-event";
import { render, screen, waitFor } from "@testing-library/react";
import { FitForm } from "@/components/ui/FitForm";

const { submitFitFormMock, trackEventMock } = vi.hoisted(() => ({
  submitFitFormMock: vi.fn(),
  trackEventMock: vi.fn(),
}));

vi.mock("@/lib/actions/submitFitForm", () => ({
  submitFitForm: submitFitFormMock,
}));

vi.mock("@/lib/analytics", () => ({
  trackEvent: trackEventMock,
}));

describe("FitForm", () => {
  beforeEach(() => {
    submitFitFormMock.mockReset();
    trackEventMock.mockReset();
  });

  it("renders all labelled required fields", () => {
    render(<FitForm />);

    expect(screen.getByLabelText(/name/i)).toBeRequired();
    expect(screen.getByLabelText(/work email/i)).toBeRequired();
    expect(screen.getByLabelText(/company/i)).toBeRequired();
    expect(screen.getByLabelText(/primary bottleneck/i)).toBeRequired();
    expect(screen.getByLabelText(/name/i)).toHaveAttribute("maxLength", "100");
    expect(screen.getByLabelText(/primary bottleneck/i)).toHaveAttribute("maxLength", "500");
  });

  it("submits successfully and moves focus to the success message", async () => {
    const user = userEvent.setup();
    submitFitFormMock.mockResolvedValue({ success: true });

    render(<FitForm />);

    await user.type(screen.getByLabelText(/name/i), "Casey");
    await user.type(screen.getByLabelText(/work email/i), "casey@example.com");
    await user.type(screen.getByLabelText(/company/i), "DWTB");
    await user.type(screen.getByLabelText(/primary bottleneck/i), "We need cleaner targeting.");
    await user.click(screen.getByRole("button", { name: /enter the build lane/i }));

    await waitFor(() => {
      expect(screen.getByText(/request received/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/request received/i).closest("div")).toHaveFocus();
    expect(trackEventMock).toHaveBeenCalledWith("form_submit_attempt");
    expect(trackEventMock).toHaveBeenCalledWith("form_submit_success");
  });

  it("renders field and form errors from the submission action", async () => {
    const user = userEvent.setup();
    submitFitFormMock.mockResolvedValue({
      success: false,
      errors: {
        email: "Enter a valid work email.",
        form: "submission_endpoint_not_configured",
      },
    });

    render(<FitForm />);

    await user.type(screen.getByLabelText(/name/i), "Casey");
    await user.type(screen.getByLabelText(/work email/i), "bad-email");
    await user.type(screen.getByLabelText(/company/i), "DWTB");
    await user.type(screen.getByLabelText(/primary bottleneck/i), "Need stronger follow-up.");
    await user.click(screen.getByRole("button", { name: /enter the build lane/i }));

    expect((await screen.findAllByRole("alert")).length).toBeGreaterThan(0);
    expect(screen.getByText(/enter a valid work email/i)).toBeInTheDocument();
    expect(screen.getByText(/submission_endpoint_not_configured/i)).toBeInTheDocument();
  });
});