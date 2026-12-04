import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import EducationTimeLine from "./EducationTimeLine";
import RightSideContent from "./RightSideContent";

function AboutSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden px-5 pt-16 pb-14 sm:px-8 md:pt-20 md:pb-16 lg:px-12"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div
        className="pointer-events-none absolute -left-36 top-40 h-80 w-80 rounded-full opacity-[0.06] blur-[95px]"
        style={{ backgroundColor: themeColors.primaryColor }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-8 h-80 w-80 rounded-full opacity-[0.05] blur-[95px]"
        style={{ backgroundColor: "#8B5CF6" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-9 max-w-3xl md:mb-12"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          <p
            className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] sm:text-xs"
            style={{ color: themeColors.primaryColor }}
          >
            ABOUT / THE JOURNEY SO FAR
          </p>
          <h2
            id="about-heading"
            className="text-4xl font-bold leading-[1.13] tracking-tight sm:text-5xl"
            style={{ color: themeColors.headingText || themeColors.text }}
          >
            About my <span style={{ color: themeColors.primaryColor }}>journey.</span>
          </h2>
          <p
            className="mt-5 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: themeColors.summeryText }}
          >
            From websites and database operations to Android and real-time products,
            I enjoy connecting what people see with the technology that runs behind it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2 lg:gap-8">
          <EducationTimeLine />
          <RightSideContent />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
