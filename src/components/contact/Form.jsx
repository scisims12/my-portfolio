import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useSelector } from "react-redux";
import { FiAlertCircle, FiCheckCircle, FiSend } from "react-icons/fi";

const EMAIL = "priyanshusharma3674@gmail.com";

function Form() {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const form = useRef(null);
  const lastSent = useRef(0);
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailConfig = {
    service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLICKEY,
  };
  const configured = Boolean(emailConfig.service && emailConfig.template && emailConfig.publicKey);
  const fields = [
    { name: "your_name", label: "Your Name", type: "text", autocomplete: "name", placeholder: "Your name", maxLength: 100 },
    { name: "your_email", label: "Your Email", type: "email", autocomplete: "email", placeholder: "you@example.com", maxLength: 254 },
    { name: "subject", label: "Subject", type: "text", autocomplete: "off", placeholder: "What would you like to discuss?", maxLength: 150 },
  ];

  const sendEmail = async (event) => {
    event.preventDefault();
    if (isSubmitting || !form.current?.reportValidity()) return;
    setStatus(null);
    if (form.current.elements.website?.value) return;
    if (Date.now() - lastSent.current < 60000) {
      setStatus({kind:"error",message:"Please wait a minute before sending another message."});
      return;
    }

    if (!configured) {
      setStatus({ kind: "error", message: "The contact form is not configured right now. Please email me directly instead." });
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.sendForm(emailConfig.service, emailConfig.template, form.current, {
        publicKey: emailConfig.publicKey,
      });
      lastSent.current = Date.now();
      form.current?.reset();
      setStatus({ kind: "success", message: "Message sent successfully. Thank you for reaching out!" });
    } catch {
      setStatus({ kind: "error", message: "The message could not be sent. Please try again or email me directly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    borderColor: themeColors.border,
    backgroundColor: themeColors.cardSecondary || themeColors.bg,
    color: themeColors.text,
  };
  const inputClassName = "w-full rounded-xl border px-4 py-3 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-orange-500 disabled:opacity-60";

  return (
    <div className="min-w-0 rounded-3xl border p-5 sm:p-7 lg:p-8" style={{
      backgroundColor: themeColors.cardBg,
      borderColor: themeColors.border,
      boxShadow: "0 14px 35px rgba(0,0,0,0.04)",
    }}>
      <h3 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: themeColors.text }}>
        Send a message
      </h3>
      <p className="mb-6 mt-2 text-sm leading-6" style={{ color: themeColors.summeryText }}>
        Tell me about your idea, a project or an opportunity.
      </p>

      {status && (
        <div
          role={status.kind === "error" ? "alert" : "status"}
          aria-live={status.kind === "error" ? "assertive" : "polite"}
          className="mb-5 flex items-start gap-3 rounded-xl border p-3.5 text-sm leading-6"
          style={status.kind === "error"
            ? { backgroundColor: "#7F1D1D0D", color: themeColors.text, borderColor: "#EF444470" }
            : { backgroundColor: "#16A34A10", color: themeColors.text, borderColor: "#16A34A60" }}
        >
          {status.kind === "error"
            ? <FiAlertCircle size={19} className="mt-0.5 shrink-0" color="#DC2626" aria-hidden="true" />
            : <FiCheckCircle size={19} className="mt-0.5 shrink-0" color="#16A34A" aria-hidden="true" />}
          <span>{status.message} {status.kind === "error" && <a href={`mailto:${EMAIL}`} className="font-semibold underline" style={{ color: themeColors.primaryColor }}>Email directly</a>}</span>
        </div>
      )}

      {!configured && !status && (
        <p className="mb-5 rounded-lg border px-3.5 py-3 text-sm leading-6" style={{
          color: themeColors.summeryText,
          borderColor: themeColors.border,
          backgroundColor: themeColors.cardSecondary || themeColors.bg,
        }}>
          Direct form sending is currently unavailable. <a href={`mailto:${EMAIL}`} className="font-semibold underline" style={{ color: themeColors.primaryColor }}>Send an email instead.</a>
        </p>
      )}

      <form ref={form} className="space-y-4" onSubmit={sendEmail}>
        <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-1.5 block text-sm font-semibold" style={{ color: themeColors.text }}>
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autocomplete}
              placeholder={field.placeholder}
              required
              maxLength={field.maxLength}
              minLength={field.name === "your_name" ? 2 : undefined}
              disabled={isSubmitting}
              className={inputClassName}
              style={inputStyle}
              onChange={() => status && setStatus(null)}
            />
          </div>
        ))}
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold" style={{ color: themeColors.text }}>
            Your Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="A few details about what you're working on..."
            required
            minLength={10}
            maxLength={3000}
            disabled={isSubmitting}
            className={inputClassName + " resize-y"}
            style={inputStyle}
            onChange={() => status && setStatus(null)}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || !configured}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          style={{ backgroundColor: themeColors.primaryColor, color: "#FFFFFF" }}
        >
          <FiSend size={17} aria-hidden="true" />
          {isSubmitting ? "Sending message..." : "Send Message"}
        </button>
        <p className="text-xs leading-5" style={{ color: themeColors.summeryText }}>
          Your name, email and message are processed by EmailJS to deliver your enquiry. Please do not include sensitive information.
        </p>
      </form>
    </div>
  );
}

export default Form;
