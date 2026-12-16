import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import Contact from "./Contact.jsx";

const { sendForm } = vi.hoisted(() => {
  vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "test-service");
  vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "test-template");
  vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "test-public-key");
  return { sendForm: vi.fn() };
});

vi.mock("@emailjs/browser", () => ({ default: { sendForm } }));

test("retains an enquiry after an error and clears it after retrying successfully", async () => {
  sendForm.mockRejectedValueOnce(new Error("Test failure")).mockResolvedValueOnce({});
  render(<MemoryRouter><Contact /></MemoryRouter>);

  const user = userEvent.setup();
  const message = screen.getByRole("textbox", { name: "Message" });
  const submit = screen.getByRole("button", { name: "Send enquiry" });

  await user.type(screen.getByRole("textbox", { name: "Name" }), "Sample Buyer");
  await user.type(screen.getByRole("textbox", { name: "Email" }), "sample@example.com");
  await user.type(screen.getByRole("textbox", { name: "Subject" }), "Copper tubing");
  await user.type(message, "Please quote for ten tubes.");
  await user.click(submit);

  expect(await screen.findByRole("alert")).toHaveTextContent("could not be sent");
  expect(message).toHaveValue("Please quote for ten tubes.");
  expect(sendForm).toHaveBeenCalledWith(
    "test-service",
    "test-template",
    expect.any(HTMLFormElement),
    { publicKey: "test-public-key" },
  );

  await user.click(submit);
  expect(await screen.findByText("Your enquiry was sent.")).toBeInTheDocument();
  expect(message).toHaveValue("");
});
