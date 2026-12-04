import { useSelector } from "react-redux";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const socials = [
  { label: "GitHub", url: "https://github.com/scisims12", Icon: FiGithub },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/priyanshu-sharma-a59293241/", Icon: FiLinkedin },
];

function FooterSocials() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Social profiles">
      {socials.map(({ label, url, Icon }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="studio-footer-social inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold"
          style={{
            backgroundColor: themeColors.cardBg,
            color: themeColors.text,
            borderColor: themeColors.border,
            "--studio-accent": themeColors.primaryColor,
          }}
          aria-label={`Visit my ${label} profile (opens new tab)`}
        >
          <Icon size={18} aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}

export default FooterSocials;
