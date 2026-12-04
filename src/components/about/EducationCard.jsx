import { memo } from "react";
import { useSelector } from "react-redux";
import { FiChevronDown, FiMapPin } from "react-icons/fi";

function EducationCard({ item, isEducation = false }) {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const [firstDetail, ...otherDetails] = item.description || [];

  return (
    <article
      className="min-w-0 rounded-2xl border p-4 transition-shadow duration-200 sm:p-5"
      style={{
        backgroundColor: themeColors.cardBg,
        borderColor: themeColors.border,
        boxShadow: "0 10px 26px rgba(0,0,0,0.035)",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h4
          className="min-w-0 flex-1 text-base font-bold leading-snug sm:text-[17px]"
          style={{ color: themeColors.text }}
        >
          {item.title}
        </h4>
        <span
          className="shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold sm:text-[11px]"
          style={{
            color: themeColors.primaryColor,
            backgroundColor: `${themeColors.primaryColor}0E`,
            borderColor: `${themeColors.primaryColor}28`,
          }}
        >
          {item.duration}
        </span>
      </div>

      <p
        className="mt-2 flex items-start gap-2 text-xs font-medium leading-5 sm:text-[13px]"
        style={{ color: themeColors.summeryText }}
      >
        <FiMapPin className="mt-0.5 shrink-0" size={14} style={{ color: themeColors.primaryColor }} aria-hidden="true" />
        <span>{item.location}</span>
      </p>

      {item.details && (
        <p
          className="mt-1.5 text-xs leading-5"
          style={{ color: themeColors.summeryText }}
        >
          {item.details}
        </p>
      )}

      {firstDetail && (
        <p
          className="mt-3 text-[13px] leading-[1.65]"
          style={{ color: themeColors.summeryText }}
        >
          {firstDetail}
        </p>
      )}

      {otherDetails.length > 0 && (
        <details className="group mt-3 border-t pt-3" style={{ borderColor: themeColors.border }}>
          <summary
            className="flex cursor-pointer list-none items-center gap-2 text-xs font-semibold focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
            style={{ color: themeColors.primaryColor }}
          >
            <span>View role details</span>
            <FiChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul
            className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed"
            style={{ color: themeColors.summeryText }}
          >
            {otherDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </details>
      )}

      {isEducation && !item.details && !firstDetail && (
        <p className="mt-2 text-xs" style={{ color: themeColors.summeryText }}>
          Academic background
        </p>
      )}
    </article>
  );
}

export default memo(EducationCard);
