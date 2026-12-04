import { memo } from "react";
import { useSelector } from "react-redux";
import { FiArrowUpRight, FiCode, FiLayers, FiServer, FiTool } from "react-icons/fi";

const principles = [
  {
    title: "End-to-end thinking",
    description: "I connect clean website experiences with the hosting and MySQL systems supporting them.",
    icon: FiLayers,
  },
  {
    title: "Hands-on problem solving",
    description: "I work across website updates, server administration and database troubleshooting.",
    icon: FiTool,
  },
  {
    title: "Product-minded development",
    description: "I extend features in native Android apps and build interactive, real-time web experiences.",
    icon: FiCode,
  },
];

const projects = [
  {
    name: "Mixify",
    category: "Android / Music",
    description: "Kotlin, Jetpack Compose, listening and lyrics features",
    href: "/mixify.html",
    accent: "#8B5CF6",
    textLight: "#6D28D9",
    textDark: "#C4B5FD",
  },
  {
    name: "Mixify Web Player",
    category: "Web / Music",
    description: "Browser playback, playlists and music discovery",
    href: "/mixify-web.html",
    accent: "#0BAF91",
    textLight: "#047F6A",
    textDark: "#74F2D2",
  },
  {
    name: "Watchify",
    category: "Real-time / Web",
    description: "Synchronized playback, rooms and live chat",
    href: "/watchify.html",
    accent: "#0D9488",
    textLight: "#0F766E",
    textDark: "#5EEAD4",
  },
  {
    name: "Children Choice Books",
    category: "Website / Infrastructure",
    description: "Site updates, hosting and MySQL maintenance",
    href: "/children-choice-books.html",
    accent: "#EA580C",
    textLight: "#C2410C",
    textDark: "#FDBA74",
  },
];

function RightSideContent() {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const isDark = theme === "dark";

  return (
    <div className="min-w-0">
      <div className="mb-5 flex items-center gap-2.5">
        <FiServer size={21} style={{ color: themeColors.primaryColor }} aria-hidden="true" />
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: themeColors.text }}>
          How I work
        </h3>
      </div>

      <div
        className="relative overflow-hidden rounded-2xl border p-5 sm:p-6"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
      >
        <span
          className="absolute left-5 top-0 h-[3px] w-16 rounded-b-full"
          style={{ backgroundColor: themeColors.primaryColor }}
          aria-hidden="true"
        />
        <p
          className="max-w-lg text-sm leading-7"
          style={{ color: themeColors.summeryText }}
        >
          I like to understand the whole experience — from the first click to the server,
          database and application logic that make it work.
        </p>
        <div className="mt-5 space-y-4">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <div key={principle.title} className="flex gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${themeColors.primaryColor}12`, color: themeColors.primaryColor }}
                >
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold" style={{ color: themeColors.text }}>
                    {principle.title}
                  </h4>
                  <p className="mt-1 text-[13px] leading-[1.65]" style={{ color: themeColors.summeryText }}>
                    {principle.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-4 mt-8">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: themeColors.text }}>
          Work you can explore
        </h3>
        <p className="mt-1.5 text-sm" style={{ color: themeColors.summeryText }}>
          A few projects that bring these skills together.
        </p>
      </div>
      <div className="grid gap-3">
        {projects.map((project) => {
          const linkColor = isDark ? project.textDark : project.textLight;
          return (
            <a
              key={project.name}
              href={project.href}
              className="about-project-card group flex min-w-0 items-center justify-between gap-3 rounded-2xl border p-4 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5"
              style={{
                backgroundColor: themeColors.cardBg,
                borderColor: themeColors.border,
                "--project-accent": project.accent,
                "--project-glow": `${project.accent}22`,
              }}
              aria-label={`Explore ${project.name} project`}
            >
              <div className="min-w-0">
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.15em]"
                  style={{ color: linkColor }}
                >
                  {project.category}
                </span>
                <h4 className="mt-1 text-base font-bold" style={{ color: themeColors.text }}>
                  {project.name}
                </h4>
                <p
                  className="mt-1 text-[13px] leading-5"
                  style={{ color: themeColors.summeryText }}
                >
                  {project.description}
                </p>
              </div>
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                style={{ backgroundColor: `${project.accent}14`, color: linkColor }}
                aria-hidden="true"
              >
                <FiArrowUpRight size={20} />
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-7">
        <h3 className="text-sm font-bold" style={{ color: themeColors.text }}>
          Currently learning
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Advanced Server Administration", "Database Optimization"].map((goal) => (
            <span
              key={goal}
              className="rounded-full border px-3 py-1.5 text-xs font-medium"
              style={{
                color: themeColors.primaryColor,
                borderColor: `${themeColors.primaryColor}30`,
                backgroundColor: `${themeColors.primaryColor}0D`,
              }}
            >
              {goal}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(RightSideContent);
