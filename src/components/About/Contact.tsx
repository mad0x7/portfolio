import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { contact } from "../../lib/content";

/** Text links only: lucide v1 no longer ships brand icons. */
const LINKS = [
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "Email", href: `mailto:${contact.email}` },
];

/**
 * Web3Forms submission. The access key is a client-side key: Vite puts every
 * VITE_* variable into the browser bundle, which is expected for this service.
 */
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 4000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

const SEND_ERROR = `Message not sent. Please try again, or email me at ${contact.email}.`;
const CONFIG_ERROR = `The form is not set up right now. Please email me at ${contact.email}.`;

/** Contact block: direct links plus a Web3Forms-backed message form. */
export function Contact() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const statusRef = useRef<Status>("idle");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const fail = (message: string, form?: HTMLFormElement, field?: string) => {
    statusRef.current = "idle";
    setStatus("error");
    setError(message);
    if (form && field) {
      const input = form.elements.namedItem(field);
      if (input instanceof HTMLElement) input.focus();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (statusRef.current === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name) return fail("Please enter your name.", form, "name");
    if (!email) return fail("Please enter your email.", form, "email");
    if (!EMAIL_PATTERN.test(email)) return fail("Please enter a valid email address.", form, "email");
    if (!message) return fail("Please enter a message.", form, "message");
    if (!ACCESS_KEY) return fail(CONFIG_ERROR);

    statusRef.current = "submitting";
    setStatus("submitting");
    setError(null);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry from ${name}`,
          from_name: "Madhav's Portfolio",
          replyto: email,
          name,
          email,
          message,
          botcheck: data.get("botcheck") ? "on" : "",
        }),
      });

      let result: { success?: boolean } | null = null;
      try {
        result = (await response.json()) as { success?: boolean };
      } catch {
        result = null;
      }

      if (!response.ok || result?.success !== true) {
        throw new Error("Submission rejected");
      }

      form.reset();
      statusRef.current = "idle";
      setStatus("success");
    } catch {
      fail(SEND_ERROR);
    }
  };

  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">CONTACT</h3>

      <div className="grid gap-6 rounded-sm border border-line bg-bg-2/30 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <p className="text-sm leading-relaxed text-fg">
            Find me on these platforms, or send a note.
          </p>

          <ul className="mt-5 space-y-2">
            {LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-hl"
                >
                  <span className="font-pixel text-[9px] text-line group-hover:text-muted">
                    {"}>"}
                  </span>
                  <span>{label}</span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 font-pixel text-[10px] uppercase tracking-[0.14em] text-muted">
            Messages go to my inbox
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-3"
          aria-busy={status === "submitting"}
        >
          <input type="hidden" name="access_key" value={ACCESS_KEY} />
          <input type="hidden" name="subject" value="Portfolio enquiry" />
          <input type="hidden" name="from_name" value="Madhav's Portfolio" />
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div>
            <label htmlFor={nameId} className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
              Name
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={MAX_NAME}
              className="w-full rounded-sm border border-line bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted/70"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor={emailId} className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
              Email
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={MAX_EMAIL}
              className="w-full rounded-sm border border-line bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted/70"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor={messageId} className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
              Message
            </label>
            <textarea
              id={messageId}
              name="message"
              rows={3}
              required
              maxLength={MAX_MESSAGE}
              className="w-full resize-y rounded-sm border border-line bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted/70"
              placeholder="Any query?"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-sm border border-line bg-bg px-4 py-2 text-sm text-fg transition-colors hover:border-muted hover:text-hl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-line disabled:hover:text-fg"
          >
            {status === "submitting" ? "Sending..." : "Send"}
          </button>

          <div className="min-h-4 text-[11px]">
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={status === "error" ? "sr-only" : "text-muted"}
            >
              {status === "idle" && "All fields are required."}
              {status === "submitting" && "Sending your message..."}
              {status === "success" && "Message sent. Thank you. I will reply by email."}
            </p>
            <p
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
              className={status === "error" ? "text-fg" : "sr-only"}
            >
              {status === "error" && error}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
