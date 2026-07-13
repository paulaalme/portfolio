import { useEffect, useState } from "react";
import { Navbar } from "./components/portfolio/Navbar";
import { LandingPage } from "./components/portfolio/LandingPage";
import { CaseStudy } from "./components/portfolio/CaseStudy";
import { projects } from "./data/projects";

type Route = { page: "home" } | { page: "case"; id: string };

export default function App() {
  const [route, setRoute] = useState<Route>({ page: "home" });

  // Scroll to top whenever we open a case study.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [route]);

  const openProject = (id: string) => setRoute({ page: "case", id });

  const goHome = () => setRoute({ page: "home" });

  const scrollToSection = (sectionId: string) => {
    if (route.page !== "home") {
      setRoute({ page: "home" });
      // wait for landing page to mount before scrolling
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeProject =
    route.page === "case" ? projects.find((p) => p.id === route.id) : undefined;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onNavigate={scrollToSection} onHome={goHome} />

      {route.page === "home" || !activeProject ? (
        <LandingPage onOpenProject={openProject} />
      ) : (
        <CaseStudy
          project={activeProject}
          onBack={goHome}
          onOpenProject={openProject}
        />
      )}
    </div>
  );
}
