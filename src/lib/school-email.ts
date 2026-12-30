// The school's own EmailJS account. The public key is meant to be used in the browser.
const EMAILJS_SERVICE_ID = "service_tgb5k4m";
const EMAILJS_TEMPLATE_ID = "template_dd0pvhc";
const EMAILJS_PUBLIC_KEY = "MFt2NtihwpRa3Qka7";

export interface SchoolEmail {
  from_name: string;
  from_email: string;
  phone: string;
  subject: string;
  message: string;
}

/** Sends one message to the school inbox. Rejects when EmailJS does not accept it. */
export async function sendSchoolEmail(fields: SchoolEmail) {
  const emailjs = (await import("@emailjs/browser")).default;
  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { ...fields }, EMAILJS_PUBLIC_KEY);
}
