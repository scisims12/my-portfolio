import { useState } from "react";
import { useSelector } from "react-redux";
import { FiCheck, FiCopy, FiExternalLink, FiMail, FiMapPin } from "react-icons/fi";
import Form from "./Form";

const EMAIL = "priyanshusharma3674@gmail.com";
const MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113921.44!2d77.6413!3d28.9845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c6cfa1c1b0aeb%3A0x64b0f2f5c2f7c3b0!2sMeerut%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

function ContactSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const [copyState, setCopyState] = useState(null);

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard not available");
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  const cardStyle = {
    backgroundColor: themeColors.cardBg,
    borderColor: themeColors.border,
    boxShadow: "0 12px 32px rgba(0,0,0,0.035)",
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden px-5 py-16 sm:px-8 md:py-20 lg:px-12"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 text-center md:mb-11">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: themeColors.primaryColor }}>
            LET'S CONNECT
          </p>
          <h2 id="contact-heading" className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: themeColors.headingText || themeColors.text }}>
            Get In <span style={{ color: themeColors.primaryColor }}>Touch</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base" style={{ color: themeColors.summeryText }}>
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.06fr_.94fr] lg:gap-7">
          <Form />

          <aside className="min-w-0 space-y-5" aria-label="Other ways to get in touch">
            <div className="rounded-3xl border p-5 sm:p-7" style={cardStyle}>
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${themeColors.primaryColor}13`, color: themeColors.primaryColor }}
                >
                  <FiMail size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="mb-0 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: themeColors.summeryText }}>Email</p>
                  <h3 className="text-base font-bold" style={{ color: themeColors.text }}>Let's start a conversation</h3>
                </div>
              </div>
              <a
                className="block break-all text-sm font-semibold underline-offset-4 hover:underline sm:text-base"
                href={`mailto:${EMAIL}`}
                style={{ color: themeColors.text }}
              >
                {EMAIL}
              </a>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:opacity-80"
                  style={{ color: themeColors.primaryColor, borderColor: themeColors.border }}
                >
                  {copyState === "copied" ? <FiCheck size={16} /> : <FiCopy size={16} />}
                  {copyState === "copied" ? "Copied" : "Copy email"}
                </button>
                <a
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold"
                  href={`mailto:${EMAIL}`}
                  style={{ color: themeColors.primaryColor }}
                >
                  Open email app <FiExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
              <a href="https://www.linkedin.com/in/priyanshu-sharma-a59293241/" target="_blank" rel="noreferrer" className="inline-flex mt-3 text-sm font-semibold underline" style={{color:themeColors.primaryColor}}>Connect on LinkedIn ↗</a>
              <p role="status" aria-live="polite" className="mb-0 mt-2 text-xs" style={{ color: themeColors.summeryText }}>
                {copyState === "copied" ? "Email address copied to clipboard." : copyState === "error" ? "Copy isn't available here. You can select the email above." : ""}
              </p>
            </div>

            <div className="rounded-3xl border p-5 sm:p-7" style={cardStyle}>
              <div className="flex items-start gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${themeColors.primaryColor}13`, color: themeColors.primaryColor }}
                >
                  <FiMapPin size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="mb-0 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: themeColors.summeryText }}>Location</p>
                  <h3 className="text-base font-bold" style={{ color: themeColors.text }}>Meerut, Uttar Pradesh</h3>
                  <p className="mb-0 mt-1 text-sm" style={{ color: themeColors.summeryText }}>India · Approximate city location</p>
                </div>
              </div>
              <details className="studio-contact-map mt-5 overflow-hidden rounded-xl border" style={{ borderColor: themeColors.border }}>
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold" style={{ color: themeColors.primaryColor, backgroundColor: themeColors.cardSecondary || themeColors.bg }}>
                  View location map
                </summary>
                <iframe
                  title="Map of Meerut, Uttar Pradesh, India"
                  src={MAP_EMBED}
                  width="100%"
                  height="190"
                  style={{ display: "block", border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </details>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
