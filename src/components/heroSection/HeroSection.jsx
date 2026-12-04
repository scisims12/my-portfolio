import { useSelector } from "react-redux";
import ScrollingImages from "./ScrollingImages";
import LeftContent from "./LeftContent";

function HeroSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <section className="relative isolate overflow-hidden hero-grid" id="home" aria-label="Introduction"
      style={{ backgroundColor: themeColors.bg }}>
      <div className="pointer-events-none absolute -top-32 -right-28 w-80 h-80 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: themeColors.primaryColor }} aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl pt-28 pb-12 lg:py-28 px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:gap-8">
        <LeftContent />
        <ScrollingImages />
      </div>
    </section>
  );
}

export default HeroSection;
