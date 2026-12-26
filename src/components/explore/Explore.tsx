import Section from "@/components/others/Section";
import Skills from "@/components/explore/skills/Skills";
import GetInTouch from "@/components/explore/getInTouch/GetInTouch";
import Footer from "@/components/explore/footer/Footer";
import { useIntersecting } from "@/hooks/useIntersecting";
import { forwardRef, RefObject } from "react";

const Explore = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  (_, ref) => {
    useIntersecting(ref as RefObject<HTMLDivElement>);

    return (
      <Section id="explore" ref={ref} title="My skills" className="invisible">
        <div className="flex flex-col gap-16">
          <Skills />
          <GetInTouch />
          <Footer />
        </div>
      </Section>
    );
  },
);

Explore.displayName = "Explore";

export default Explore;
