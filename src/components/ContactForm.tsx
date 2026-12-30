import { AlertCircle, CheckCircle, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sendSchoolEmail } from "@/lib/school-email";

const EMPTY = { name: "", email: "", phone: "", message: "" };

function Field({
  id,
  label,
  required = false,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="font-bold">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      await sendSchoolEmail({
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        subject: "Contact Form Submission",
        message: formData.message,
      });
      setFormData(EMPTY);
      setShowSuccess(true);
    } catch (failure) {
      console.error("EmailJS error:", failure);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-6 md:p-8">
      <h2 className="text-2xl md:text-3xl">Send a Message</h2>
      <div role="alert">
        {error ? (
          <p className="mt-5 flex items-center gap-3 rounded-lg bg-destructive-soft p-4 text-destructive">
            <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : null}
      </div>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
        <Field id="name" label="Full Name" required>
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </Field>
        <Field id="email" label="Email" required>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
          />
        </Field>
        <Field id="phone" label="Phone">
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 800 000 0000"
          />
        </Field>
        <Field id="message" label="Message" required>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help you?"
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            "Sending…"
          ) : (
            <>
              <Send aria-hidden="true" />
              Send Message
            </>
          )}
        </Button>
      </form>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="p-8 text-center sm:max-w-md">
          <DialogHeader className="items-center space-y-4">
            <span className="flex size-16 items-center justify-center rounded-full bg-success-soft">
              <CheckCircle className="size-8 text-success" aria-hidden="true" />
            </span>
            <DialogTitle className="font-display text-2xl leading-tight font-normal">
              Message Sent Successfully!
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              Thank you for reaching out. We have received your message and will respond to you via
              email shortly.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setShowSuccess(false)} className="mt-2 w-full">
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
