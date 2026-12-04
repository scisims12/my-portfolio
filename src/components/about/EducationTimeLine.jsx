import { memo } from "react";
import { useSelector } from "react-redux";
import { FiBriefcase, FiBookOpen } from "react-icons/fi";
import { education, experience } from "../../data/myInfo.json";
import EducationCard from "./EducationCard";

function EducationTimeLine() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <div className="min-w-0">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl"
          style={{ color: themeColors.text }}
        >
          <FiBriefcase size={21} style={{ color: themeColors.primaryColor }} aria-hidden="true" />
          Work experience
        </h3>
        <span
          className="rounded-full border px-3 py-1 text-[11px] font-semibold"
          style={{
            borderColor: themeColors.border,
            color: themeColors.summeryText,
            backgroundColor: themeColors.cardBg,
          }}
        >
          {experience.length} roles
        </span>
      </div>

      <ol
        className="relative ml-3 border-l pb-1"
        style={{ borderColor: `${themeColors.primaryColor}45` }}
        aria-label="Professional work experience"
      >
        {experience.map((item, index) => (
          <li key={`${item.title}-${item.duration}`} className="relative pb-4 pl-7 last:pb-0">
            <span
              className="absolute -left-[11px] top-5 flex h-[21px] w-[21px] items-center justify-center rounded-full border-[3px]"
              style={{
                borderColor: themeColors.bg,
                backgroundColor: index === 0 ? themeColors.primaryColor : themeColors.borderHighlight,
                boxShadow: `0 0 0 1px ${themeColors.border}`,
              }}
              aria-hidden="true"
            >
              {index === 0 && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </span>
            <EducationCard item={item} />
          </li>
        ))}
      </ol>

      <div className="mb-4 mt-8 flex items-center gap-2.5">
        <FiBookOpen size={21} style={{ color: themeColors.primaryColor }} aria-hidden="true" />
        <h3
          className="text-xl font-bold tracking-tight sm:text-2xl"
          style={{ color: themeColors.text }}
        >
          Education
        </h3>
      </div>
      <div className="space-y-4">
        {education.map((item) => (
          <EducationCard key={item.title} item={item} isEducation />
        ))}
      </div>
    </div>
  );
}

export default memo(EducationTimeLine);
