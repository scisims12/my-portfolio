import { useState } from "react";
import { useSelector } from "react-redux";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";
import faqs from "../../data/faqs.json";

function FAQSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden px-5 py-16 sm:px-8 md:py-20 lg:px-12"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.24]"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColors.primaryColor}17 1px, transparent 1px), linear-gradient(to bottom, ${themeColors.primaryColor}17 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full blur-[90px]"
        style={{ backgroundColor: `${themeColors.primaryColor}0A` }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl">
        <div className="mb-9 text-center md:mb-11">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: themeColors.primaryColor }}>
            GOOD TO KNOW / FAQs
          </p>
          <h2 id="faq-heading" className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: themeColors.headingText || themeColors.text }}>
            Technical <span style={{ color: themeColors.primaryColor }}>Insights</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base" style={{ color: themeColors.summeryText }}>
            Answers about my development work, Mixify, Watchify, databases and infrastructure.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;
            const buttonId = `faq-question-${index}`;
            return (
              <article
                key={faq.question}
                className="studio-faq-item overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-200"
                style={{
                  backgroundColor: themeColors.cardBg,
                  borderColor: themeColors.border,
                  "--studio-accent": themeColors.primaryColor,
                  "--studio-shadow": `${themeColors.primaryColor}12`,
                }}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-semibold leading-snug sm:px-6 sm:text-base"
                    style={{ color: themeColors.text }}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FiHelpCircle size={17} className="shrink-0" style={{ color: themeColors.primaryColor }} aria-hidden="true" />
                      {faq.question}
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{ color: themeColors.primaryColor, backgroundColor: `${themeColors.primaryColor}10` }}
                    >
                      <FiChevronDown size={17} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={buttonId}
                      key="answer"
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.22 }}
                      className="overflow-hidden"
                    >
                      <p
                        className="mx-5 mb-5 border-t pt-4 text-sm leading-7 sm:mx-6 sm:text-[15px]"
                        style={{ borderColor: themeColors.border, color: themeColors.summeryText }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
