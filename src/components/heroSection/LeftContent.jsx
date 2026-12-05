import { memo } from "react";
import { useSelector } from "react-redux";

const focusAreas = [
  { number: "01", label: "WEB", detail: "Interfaces & experiences" },
  { number: "02", label: "SYSTEMS", detail: "Hosting, WHM & MySQL" },
  { number: "03", label: "ANDROID", detail: "Apps & open source" },
];

function LeftContent() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <div className="w-full lg:w-1/2 order-2 lg:order-1 py-5 lg:py-14 text-center lg:text-left relative z-10">
      <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase"
        style={{ color: themeColors.primaryColor, backgroundColor: themeColors.cardBg, border: "1px solid " + themeColors.border }}>
        <span className="hero-signal-dot" style={{ backgroundColor: themeColors.primaryColor }} aria-hidden="true" />
        Priyanshu Sharma / Developer
      </div>

      <h1 className="mt-6 font-bold tracking-tight text-[2.2rem] leading-[1.08] sm:text-5xl xl:text-[3.6rem]"
        style={{ color: themeColors.text }}>
        I build what you see.
        <span className="block mt-2" style={{ color: themeColors.primaryColor }}>
          And power what you don’t.
        </span>
      </h1>

      <p className="mt-5 font-semibold text-sm sm:text-base" style={{color:themeColors.text}}>SQL Database Administrator · Web &amp; Android Developer</p>
      <p className="mt-3 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed"
        style={{ color: themeColors.summeryText }}>
        I’m a website developer and SQL database administrator who connects clean interfaces with the hosting, servers and data behind them. I also build for Android.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
        <a href="#projects" className="portfolio-action inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, " + themeColors.primaryColor + ", " + themeColors.secondary + ")" }}>
          Explore my work <span aria-hidden="true">↗</span>
        </a>
        <a href="#contact" className="portfolio-action inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition-colors"
          style={{ color: themeColors.text, backgroundColor: themeColors.cardBg, border: "1px solid " + themeColors.border }}>
          Let’s talk <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="hero-console mt-7 max-w-xl mx-auto lg:mx-0 text-left overflow-hidden rounded-2xl"
        style={{ backgroundColor: themeColors.cardBg, border: "1px solid " + themeColors.border, boxShadow: "0 16px 38px rgba(0,0,0,0.08)" }}>
        <div className="flex items-center justify-between gap-3 px-5 py-3 text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold"
          style={{ borderBottom: "1px solid " + themeColors.border, color: themeColors.summeryText }}>
          <span>~/what-i-work-on</span>
          <span style={{ color: themeColors.primaryColor }}>Selected capabilities</span>
        </div>
        <ul className="divide-y" style={{ borderColor: themeColors.border }}>
          {focusAreas.map((area) => (
            <li key={area.number} className="flex items-center gap-3 px-5 py-3 sm:py-3.5"
              style={{ borderColor: themeColors.border }}>
              <span className="text-xs font-mono tabular-nums" style={{ color: themeColors.primaryColor }}>
                {area.number}
              </span>
              <strong className="text-xs sm:text-sm tracking-wider w-[94px] shrink-0" style={{ color: themeColors.text }}>
                {area.label}
              </strong>
              <span className="text-xs sm:text-sm" style={{ color: themeColors.summeryText }}>{area.detail}</span>
              <span className="ml-auto hidden sm:inline" style={{ color: themeColors.primaryColor }} aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default memo(LeftContent);
