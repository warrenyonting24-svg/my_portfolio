import { PROFILE } from "./portfolio-data";

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB3FORMS_API = "https://api.web3forms.com/submit";

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function validateContactFields(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export function getWeb3FormsKey(): string {
  const raw = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
  if (!raw || raw.toLowerCase().includes("your-access-key")) return "";
  return raw;
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const statusEl = document.querySelector<HTMLElement>("#contact-form-status");
  const submitBtn = document.querySelector<HTMLButtonElement>("#contact-submit-btn");
  const submitLabel = submitBtn?.querySelector<HTMLElement>("span");
  if (!form || !statusEl || !submitBtn || !submitLabel) return;

  const accessKey = getWeb3FormsKey();
  let isSubmitting = false;

  const setStatus = (kind: "success" | "error" | "config" | "clear", message = ""): void => {
    statusEl.className = "form-status";
    if (kind === "clear" || !message) {
      statusEl.hidden = true;
      statusEl.textContent = "";
      return;
    }
    statusEl.hidden = false;
    statusEl.classList.add(`is-${kind}`);
    statusEl.textContent = message;
  };

  const setFieldError = (field: ContactField, message = ""): void => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${field}"]`);
    const errEl = form.querySelector<HTMLElement>(`#error-${field}`);
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    if (errEl) {
      errEl.hidden = !message;
      errEl.textContent = message;
    }
  };

  if (!accessKey) {
    setStatus(
      "config",
      `The message form is currently offline. Please use the "Email Me Directly" button to reach ${PROFILE.email}.`,
    );
  }

  (["name", "email", "subject", "message"] as ContactField[]).forEach((field) => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${field}"]`);
    input?.addEventListener("input", () => setFieldError(field, ""));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const honeypot = form.querySelector<HTMLInputElement>('input[name="_gotcha"]')?.value ?? "";
    if (honeypot.trim() !== "") return;

    const data = new FormData(form);
    const values: ContactValues = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const errors = validateContactFields(values);
    (["name", "email", "subject", "message"] as ContactField[]).forEach((field) => {
      setFieldError(field, errors[field] ?? "");
    });

    const firstInvalid = (["name", "email", "subject", "message"] as ContactField[]).find(
      (f) => errors[f],
    );
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setStatus("error", "Please complete all required fields with a valid email address.");
      return;
    }

    if (!accessKey) {
      setStatus(
        "config",
        `The message form is currently offline. Please use the "Email Me Directly" button to reach ${PROFILE.email}.`,
      );
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitLabel.textContent = "Sending…";
    setStatus("clear");

    try {
      const response = await fetch(WEB3FORMS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          from_name: "Warren Yonting Portfolio",
          replyto: values.email.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && payload.success) {
        form.reset();
        setStatus(
          "success",
          "Thank you for reaching out! Your message has been sent successfully. I'll get back to you as soon as I can.",
        );
      } else {
        setStatus(
          "error",
          payload.message ||
            `Unable to send your message right now. Please try again or use "Email Me Directly" (${PROFILE.email}).`,
        );
      }
    } catch {
      setStatus(
        "error",
        `Network error while sending your message. Please check your connection or use "Email Me Directly" (${PROFILE.email}).`,
      );
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitLabel.textContent = "Send Message";
    }
  });
}
