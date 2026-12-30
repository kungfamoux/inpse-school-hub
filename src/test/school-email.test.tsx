import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/ContactForm";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";

const send = vi.hoisted(() => vi.fn());
vi.mock("@emailjs/browser", () => ({ default: { send } }));

const type = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("Messages to the school", () => {
  beforeEach(() => {
    send.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("sends the contact form through the school's EmailJS template, then thanks the visitor", async () => {
    send.mockResolvedValue({ status: 200, text: "OK" });
    render(<ContactForm />);
    type(/full name/i, "Ada Eze");
    type(/^email/i, "ada@example.com");
    type(/phone/i, "+234 800 000 0000");
    type(/message/i, "Is there space in Primary 2?");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText("Message Sent Successfully!")).toBeInTheDocument();
    expect(send).toHaveBeenCalledExactlyOnceWith(
      "service_tgb5k4m",
      "template_dd0pvhc",
      {
        from_name: "Ada Eze",
        from_email: "ada@example.com",
        phone: "+234 800 000 0000",
        subject: "Contact Form Submission",
        message: "Is there space in Primary 2?",
      },
      "MFt2NtihwpRa3Qka7",
    );
  });

  it("keeps what the visitor wrote when the message fails to send", async () => {
    send.mockRejectedValue(new Error("offline"));
    render(<ContactForm />);
    type(/message/i, "Please call me");
    fireEvent.submit(screen.getByLabelText(/message/i));

    expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toHaveValue("Please call me");
  });

  it("only thanks a newsletter subscriber after the school has been told", async () => {
    send.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({ status: 200 });
    render(<NewsletterSignup />);
    type(/subscribe to our newsletter/i, "ada@example.com");
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(await screen.findByText(/did not go through/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(/thank you/i));
    expect(send.mock.calls[1]?.[2]).toMatchObject({
      from_email: "ada@example.com",
      subject: "Newsletter Subscription",
    });
  });
});
