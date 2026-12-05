import { useState } from "react";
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
  const [graphFailed, setGraphFailed] = useState(false);
  return <section id="opensource" className="py-12 md:py-20 px-5" style={{backgroundColor:t.bg,color:t.text}}>
    <div className="max-w-screen-xl mx-auto rounded-3xl border p-6 md:p-10" style={{borderColor:t.border,backgroundColor:t.cardBg}}>
      <p className="text-xs font-bold uppercase tracking-widest" style={{color:t.primaryColor}}>GitHub / Open source</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-bold">Building in the open.</h2>
      <p className="mt-3 max-w-2xl" style={{color:t.summeryText}}>Explore my public repositories, contributions and ongoing development work directly on GitHub.</p>
      <div className="mt-6 rounded-xl border p-4 overflow-x-auto" style={{borderColor:t.border}}>
        <h3 className="font-semibold mb-3">GitHub contribution activity</h3>
        {!graphFailed && <img src="https://ghchart.rshah.org/239a3b/scisims12" alt="Public GitHub contribution calendar for scisims12" loading="lazy" decoding="async" className="w-full min-w-[600px]" onError={()=>setGraphFailed(true)} />}
        <a href="https://github.com/scisims12#contribution-activity" target="_blank" rel="noreferrer" className="text-sm underline" style={{color:t.primaryColor}}>{graphFailed ? "Calendar unavailable — view activity on GitHub" : "View contribution details on GitHub"}</a>
        <p className="mt-2 text-xs" style={{color:t.summeryText}}>Calendar provided by an external public GitHub chart service; may be delayed.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {[["Mixify","https://github.com/MixifyTeam/Mixify","Android music app"],["Mixify Web","https://github.com/scisims12/Mixify-Web","Browser music player"],["Watchify","watchify","Real-time watch parties"],["Portfolio","my-portfolio","React developer website"]].map(([name,repo,description])=><a key={repo} href={repo.startsWith("https://") ? repo : "https://github.com/scisims12/"+repo} target="_blank" rel="noreferrer" className="rounded-xl border p-4 hover:opacity-80" style={{borderColor:t.border}}><strong>{name} ↗</strong><p className="mt-1 text-sm" style={{color:t.summeryText}}>{description}</p></a>)}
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
