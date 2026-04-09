import { submitFitForm } from "@/lib/actions/submitFitForm";

const { headersMock } = vi.hoisted(() => ({
  headersMock: vi.fn(),
}));

vi.mock("next/headers", () => ({
  headers: headersMock,
}));

describe("submitFitForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    headersMock.mockResolvedValue(
      new Headers({
        "x-forwarded-for": "127.0.0.1",
      }),
    );
    delete process.env.FORM_WEBHOOK_URL;
  });

  it("returns validation errors for bad input", async () => {
    const result = await submitFitForm(
      new FormData(),
    );

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.company).toBeDefined();
    }
  });

  it("returns a configuration error when the webhook is absent", async () => {
    const formData = new FormData();
    formData.set("name", "Casey");
    formData.set("email", "casey@example.com");
    formData.set("company", "DWTB");
    formData.set("bottleneck", "Need stronger follow-up.");

    const result = await submitFitForm(formData);

    expect(result).toEqual({
      success: false,
      errors: {
        form: "submission_endpoint_not_configured",
      },
    });
  });

  it("posts to the configured webhook for valid payloads", async () => {
    process.env.FORM_WEBHOOK_URL = "https://example.com/webhook";
    headersMock.mockResolvedValue(
      new Headers({
        "x-forwarded-for": "127.0.0.2",
      }),
    );
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 200 }),
    );

    const formData = new FormData();
    formData.set("name", "Casey");
    formData.set("email", "casey@example.com");
    formData.set("company", "DWTB");
    formData.set("bottleneck", "Need stronger follow-up.");

    await expect(submitFitForm(formData)).resolves.toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/webhook",
      expect.objectContaining({
        body: JSON.stringify({
          bottleneck: "Need stronger follow-up.",
          company: "DWTB",
          email: "casey@example.com",
          name: "Casey",
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      }),
    );
  });
});