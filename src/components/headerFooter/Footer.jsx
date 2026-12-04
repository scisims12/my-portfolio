import { useSelector } from "react-redux";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import SocialLinks from "../FooterSocials";

const quickLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Mixify", href: "/mixify.html" },
  { label: "Web Player", href: "/mixify-web.html" },
  { label: "Watchify", href: "/watchify.html" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <footer
      className="relative border-t px-5 py-10 sm:px-8 md:py-12 lg:px-12"
      style={{
        backgroundColor: themeColors.bg,
        borderColor: themeColors.border,
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-9 md:grid-cols-[1.3fr_.7fr_1fr] md:gap-7">
          <div className="max-w-md">
            <a href="#main-content" className="inline-block text-xl font-bold tracking-tight" style={{ color: themeColors.primaryColor }}>
              Priyanshu Sharma
            </a>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: themeColors.summeryText }}>
              SQL Database Administrator · Web & Android Developer
            </p>
            <p className="mb-4 mt-4 max-w-sm text-sm leading-6" style={{ color: themeColors.summeryText }}>
              From websites and databases to Android and real-time web experiences — I work across the stack.
            </p>
            <SocialLinks />
          </div>

          <nav aria-label="Footer links">
            <h2 className="mb-4 text-sm font-bold" style={{ color: themeColors.text }}>Explore</h2>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-1">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="studio-footer-link text-sm font-medium"
                    style={{ color: themeColors.summeryText, "--studio-accent": themeColors.primaryColor }}
                  >
                    {label} <FiArrowUpRight size={13} className="inline-block" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <h2 className="mb-4 text-sm font-bold" style={{ color: themeColors.text }}>Have a project in mind?</h2>
            <p className="max-w-xs text-sm leading-6" style={{ color: themeColors.summeryText }}>
              Let's discuss what we could build or improve together.
            </p>
            <a
              href="#contact"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: themeColors.primaryColor, color: "#FFFFFF" }}
            >
              <FiMail size={17} aria-hidden="true" />
              Start a conversation
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: themeColors.border, color: themeColors.summeryText }}>
          <p className="m-0">© {new Date().getFullYear()} Priyanshu Sharma. Built and hosted with care.</p>
          <a className="studio-footer-link" href="#main-content" style={{ color: themeColors.summeryText, "--studio-accent": themeColors.primaryColor }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
