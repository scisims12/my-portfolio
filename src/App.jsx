import { useSelector } from "react-redux";
import { MotionConfig } from "framer-motion";
import {
  Header,
  HeroSection,
  AboutSection,
  SkillsSection,
  WorkSection,
  ContactSection,
  Footer,
  FloatSocialIcons,
} from "./components/index";

function OpenSource() {
  const { themeColors: t } = useSelector(state => state.themeReducer);
  return <section id="opensource" className="py-12 md:py-20 px-5" style={{backgroundColor:t.bg,color:t.text}}>
    <div className="max-w-screen-xl mx-auto rounded-3xl border p-6 md:p-10" style={{borderColor:t.border,backgroundColor:t.cardBg}}>
      <p className="text-xs font-bold uppercase tracking-widest" style={{color:t.primaryColor}}>GitHub / Open source</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-bold">Building in the open.</h2>
      <p className="mt-3 max-w-2xl" style={{color:t.summeryText}}>Explore my public repositories, contributions and ongoing development work directly on GitHub.</p>
      <div className="grid sm:grid-cols-3 gap-3 mt-6">
        {[["Mixify","Mixify","Android music app"],["Watchify","watchify","Real-time watch parties"],["Portfolio","my-portfolio","React developer website"]].map(([name,repo,description])=><a key={repo} href={"https://github.com/scisims12/"+repo} target="_blank" rel="noreferrer" className="rounded-xl border p-4 hover:opacity-80" style={{borderColor:t.border}}><strong>{name} ↗</strong><p className="mt-1 text-sm" style={{color:t.summeryText}}>{description}</p></a>)}
      </div>
      <a className="inline-flex mt-6 rounded-xl px-5 py-3 font-semibold border" style={{borderColor:t.primaryColor,color:t.primaryColor}} href="https://github.com/scisims12" target="_blank" rel="noreferrer">View GitHub profile & contributions ↗</a>
    </div>
  </section>;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <SkillsSection />
        <OpenSource />
        <ContactSection />
      </main>
      <Footer />
      <FloatSocialIcons />
    </MotionConfig>
  );
}

export default App;
