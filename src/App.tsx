import { lazy } from "react";
const Navigation = lazy(() => import("@/components/navigation/Navigation"));
const Hero = lazy(() => import("@/components/hero/Hero"));
const About = lazy(() => import("@/components/about/About"));
const Experience = lazy(() => import("@/components/experience/Experience"));
const Projects = lazy(() => import("@/components/projects/Projects"));
const Recommendations = lazy(
  () => import("@/components/recommendations/Recommendations"),
);
const Explore = lazy(() => import("@/components/explore/Explore"));
import { useRef } from "react";
import { useScrollSpy } from "./hooks/useScrollSpy";

function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const recommendationsRef = useRef<HTMLElement | null>(null);
  const exploreRef = useRef<HTMLElement | null>(null);

  const { activeIndex, setActiveIndex } = useScrollSpy({
    sectionRefs: [
      heroRef,
      aboutRef,
      experienceRef,
      projectsRef,
      recommendationsRef,
      exploreRef,
    ],
    offset: 0,
  });

  return (
    <>
      <Navigation activeLink={activeIndex} setActiveLink={setActiveIndex} />
      <Hero ref={heroRef} />
      <About ref={aboutRef} />
      <Experience ref={experienceRef} />
      {/* <Experience ref={experienceRef} />
      <Projects ref={projectsRef} />
      <Recommendations ref={recommendationsRef} />
      <Explore ref={exploreRef} /> */}
    </>
  );
}

export default App;
