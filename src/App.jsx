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
    <>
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
    </>
  );
}

export default App;
