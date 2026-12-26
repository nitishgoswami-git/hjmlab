import HeroRightSection from "./Components/HeroRightSection";
import Regression from "./Components/Regression";
import AboutSection from "./Components/AboutSection";
import EducationDetails from "./Components/EducationDetails";
import TeamSection from "./Components/TeamSection";
import FooterBg from "./Components/Footer";
import PublicationsSection from "./Components/PublicationsSection";
import DatabasesSection from "./Components/DatabaseSection";
import ResearchAreasSection from "./Components/ResearchAreas";
import Navbar from "./Components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar/>

      {/* 2. Hero Section */}
      <header className="relative overflow-hidden border-b border-muted/80">
        <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cs/20 via-domain/15 to-transparent blur-3xl" />
        <div className="mx-auto grid max-w-[85%] grid-cols-1 divide-y divide-muted/80 border-x border-muted/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <HeroRightSection />
          <Regression />
        </div>
      </header>

      {/* 3. Multi-Column Research Section
      <section id="research" className="border-b border-muted/80">
        <div className="mx-auto grid max-w-[85%] grid-cols-1 divide-y divide-muted/80 border-x border-muted/80 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-cs">01. Computational Modeling</h2>
            <p className="mt-2 text-sm text-muted">
              Developing scalable algorithms to simulate biological and social phenomena.
            </p>
          </div>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-domain">02. Interdisciplinary Data</h2>
            <p className="mt-2 text-sm text-muted">
              Translating noisy domain datasets into structured, reproducible insights.
            </p>
          </div>
        </div>
      </section> */}
      <section>
        <div>
          <ResearchAreasSection/>
        </div>
      </section>
      <section>
        <div id="db">
          <DatabasesSection/>
        </div>
      </section>
      <section>
        <div id="pub">
          <PublicationsSection />
        </div>
      </section>
      {/* 4. Full-Width Borderless About Section */}

      {/* 4. About Section */}
      <section>
        <div className="mx-auto max-w-[85%] border-x border-y border-muted/80 ">
          <AboutSection />
        </div>
      </section>

      {/* 5. Academic Trajectory Section */}
      <section id="research" className="border-b border-muted/80">
        <div className="mx-auto max-w-[85%] border-x  border-muted/80 px-6 py-8">
          <EducationDetails />
        </div>
      </section>

      <section id="team" className="border-b border-muted/80">
        <div className="mx-auto max-w-[85%] border-x  border-muted/80  pb-10 p-1">
          <TeamSection />
        </div>

      </section>



      {/* 6. Footer */}
      <footer id="" className="relative overflow-hidden ">
        <FooterBg />
      </footer>

    </div>
  )
}

