import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sendSchoolEmail } from "@/lib/school-email";

type Status = "idle" | "sending" | "sent" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "We respect your privacy. Unsubscribe at any time.",
  sending: "Sending…",
  sent: "Thank you for subscribing!",
  failed: "That did not go through. Please try again, or call the school office.",
};

/** Emails the visitor's address to the school office, through the same account as the contact form. */
export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const subscribe = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await sendSchoolEmail({
        from_name: "Newsletter sign-up",
        from_email: email,
        phone: "",
        subject: "Newsletter Subscription",
        message: `Please add ${email} to the school newsletter list.`,
      });
      setEmail("");
      setStatus("sent");
    } catch (error) {
      console.error("Newsletter sign-up failed:", error);
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={subscribe}>
      <label htmlFor="footer-email" className="text-primary-muted">
        Subscribe to our newsletter for the latest updates and news.
      </label>
      <div className="mt-3 flex gap-2">
        <Input
          id="footer-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-w-0 flex-1 text-foreground"
        />
        <Button
          type="submit"
          size="icon"
          className="size-12 shrink-0"
          aria-label="Subscribe"
          disabled={status === "sending"}
        >
          <Mail />
        </Button>
      </div>
      <p role="status" className="mt-3 text-sm text-primary-muted">
        {MESSAGES[status]}
      </p>
    </form>
  );
}
