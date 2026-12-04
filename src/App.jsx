import { MotionConfig } from "framer-motion";
import {
  Header,
  HeroSection,
  AboutSection,
  SkillsSection,
  WorkSection,
  FAQSection,
  ContactSection,
  Footer,
  FloatSocialIcons,
} from "./components/index";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatSocialIcons />
    </MotionConfig>
  );
}

export default App;
