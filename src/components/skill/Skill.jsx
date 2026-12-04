import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiCode, FiSmartphone, FiRadio, FiServer } from "react-icons/fi";

/*
 * Keep the proof alongside the skills. Each capability points to work
 * where visitors can see the technology used, not a self-rated percentage.
 * Letter marks are deliberately used for brand names without reliable icon
 * assets (notably Softr and FFmpeg), rather than showing an unrelated logo.
 */
const skillGroups = [
  {
    id: "web",
    number: "01",
    eyebrow: "DESIGN & BUILD",
    title: "Web Development",
    description:
      "Building and maintaining real-world websites, from clean interfaces and responsive pages to everyday content updates.",
    icon: FiCode,
    accent: "#398DEE",
    textAccent: "#1D4ED8",
    technologies: [
      { name: "Softr", mark: "So" },
      { name: "HTML5", mark: "H5" },
      { name: "CSS3", mark: "C3" },
      { name: "JavaScript", mark: "JS" },
      { name: "React", mark: "Re" },
    ],
    note: "Website development & maintenance",
    href: "/children-choice-books.html",
    projectLabel: "Children Choice Books",
  },
  {
    id: "android",
    number: "02",
    eyebrow: "NATIVE & OPEN SOURCE",
    title: "Android Development",
    description:
      "Maintaining Mixify and adding playback refinements, lyrics, share cards, custom lock-screen experiences and room invitations.",
    icon: FiSmartphone,
    accent: "#8B5CF6",
    textAccent: "#6D28D9",
    technologies: [
      { name: "Android", mark: "An" },
      { name: "Kotlin", mark: "Kt" },
      { name: "Jetpack Compose", mark: "JC" },
      { name: "Gradle", mark: "Gr" },
      { name: "Android Studio", mark: "AS" },
    ],
    note: "Open-source music experience",
    href: "/mixify.html",
    projectLabel: "Mixify",
  },
  {
    id: "realtime",
    number: "03",
    eyebrow: "CONNECTED EXPERIENCES",
    title: "Backend & Real-Time",
    description:
      "Building synchronized Watchify watch parties with live chat, room controls, shared queues and media integrations.",
    icon: FiRadio,
    accent: "#14A58B",
    textAccent: "#047857",
    technologies: [
      { name: "Node.js", mark: "N" },
      { name: "Express.js", mark: "Ex" },
      { name: "Socket.IO", mark: "IO" },
      { name: "JavaScript", mark: "JS" },
      { name: "FFmpeg", mark: "FF" },
    ],
    note: "Real-time watch-party platform",
    href: "/watchify.html",
    projectLabel: "Watchify",
  },
  {
    id: "infrastructure",
    number: "04",
    eyebrow: "THE SYSTEMS BEHIND IT",
    title: "Hosting & Databases",
    description:
      "Managing cPanel & WHM servers in CloudLinux, plus MySQL schemas, queries, backups and troubleshooting through phpMyAdmin.",
    icon: FiServer,
    accent: "#EA580C",
    textAccent: "#C2410C",
    technologies: [
      { name: "cPanel", mark: "cP" },
      { name: "WHM", mark: "WH" },
      { name: "CloudLinux", mark: "CL" },
      { name: "MySQL", mark: "My" },
      { name: "phpMyAdmin", mark: "pM" },
    ],
    note: "Publishing website infrastructure",
    href: "/children-choice-books.html",
    projectLabel: "Children Choice Books",
  },
];

function SkillsSection() {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 md:py-24 lg:px-12"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full opacity-[0.07] blur-[90px]"
        style={{ backgroundColor: themeColors.primaryColor }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-4 h-80 w-80 rounded-full opacity-[0.06] blur-[90px]"
        style={{ backgroundColor: "#8B5CF6" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-11 flex flex-col gap-5 md:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p
              className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] sm:text-xs"
              style={{ color: themeColors.primaryColor }}
            >
              CAPABILITIES / 01—04
            </p>
            <h2
              id="skills-heading"
              className="text-4xl font-bold leading-[1.13] tracking-tight sm:text-5xl"
              style={{ color: themeColors.headingText || themeColors.text }}
            >
              Tools I use.{" "}
              <span className="block" style={{ color: themeColors.primaryColor }}>
                Things I build.
              </span>
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed sm:text-base lg:pb-1"
            style={{ color: themeColors.summeryText }}
          >
            From front-end interfaces to Android apps, real-time services and
            production infrastructure. Every discipline connects to work you can explore.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {skillGroups.map((skill, index) => {
            const Icon = skill.icon;
            const readableAccent = theme === "light" ? skill.textAccent : skill.accent;

            return (
              <motion.article
                key={skill.id}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border p-6 sm:p-8"
                style={{
                  backgroundColor: themeColors.cardBg,
                  borderColor: themeColors.border,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
                }}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.46, delay: index * 0.07 }}
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        y: -4,
                        borderColor: skill.accent,
                        boxShadow: `0 18px 42px ${skill.accent}1a`,
                      }
                }
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full opacity-[0.10] blur-3xl transition-opacity duration-300 group-hover:opacity-[0.18]"
                  style={{ backgroundColor: skill.accent }}
                  aria-hidden="true"
                />
                <div
                  className="absolute left-8 top-0 h-[3px] w-16 rounded-b-full"
                  style={{ backgroundColor: skill.accent }}
                  aria-hidden="true"
                />

                <div className="relative mb-6 flex items-start justify-between gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${skill.accent}17`,
                      color: readableAccent,
                      border: `1px solid ${skill.accent}30`,
                    }}
                  >
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <div className="text-right">
                    <span
                      className="block text-[10px] font-bold uppercase tracking-[0.15em]"
                      style={{ color: themeColors.summeryText }}
                    >
                      {skill.eyebrow}
                    </span>
                    <span
                      className="mt-1 block font-mono text-xs"
                      style={{ color: readableAccent }}
                    >
                      {skill.number} / 04
                    </span>
                  </div>
                </div>

                <h3
                  className="relative mb-3 text-2xl font-bold tracking-tight sm:text-[27px]"
                  style={{ color: themeColors.text }}
                >
                  {skill.title}
                </h3>
                <p
                  className="relative mb-7 max-w-lg text-sm leading-7"
                  style={{ color: themeColors.summeryText }}
                >
                  {skill.description}
                </p>

                <div className="relative mb-7">
                  <h4
                    className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: themeColors.summeryText }}
                  >
                    Toolset
                  </h4>
                  <ul className="flex flex-wrap gap-2.5" aria-label={`${skill.title} technologies`}>
                    {skill.technologies.map((technology) => (
                      <li
                        key={technology.name}
                        className="flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-medium sm:text-[13px]"
                        style={{
                          borderColor: themeColors.border,
                          backgroundColor: themeColors.cardSecondary || themeColors.bg,
                          color: themeColors.text,
                        }}
                      >
                        <span
                          className="flex h-6 min-w-6 items-center justify-center rounded-md px-1 font-mono text-[10px] font-bold"
                          style={{
                            color: readableAccent,
                            backgroundColor: `${skill.accent}17`,
                          }}
                          aria-hidden="true"
                        >
                          {technology.mark}
                        </span>
                        {technology.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="relative mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-5"
                  style={{ borderColor: themeColors.border }}
                >
                  <div className="min-w-0">
                    <span
                      className="block text-[10px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: themeColors.summeryText }}
                    >
                      See it in action
                    </span>
                    <span
                      className="mt-1 block text-sm font-semibold"
                      style={{ color: themeColors.text }}
                    >
                      {skill.note}
                    </span>
                  </div>
                  <a
                    href={skill.href}
                    aria-label={`Explore ${skill.projectLabel} case study`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      color: readableAccent,
                      backgroundColor: `${skill.accent}12`,
                    }}
                  >
                    {skill.projectLabel}
                    <FiArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
