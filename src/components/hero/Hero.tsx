import Section from "@/components/others/Section";
import ScrollDownIndicator from "@/components/others/ScrollDownIndicator";
import resume from "../../../resume/MarioMilosevicUpdatedCV.pdf";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { scrollToSection } from "@/lib/utils";
import { forwardRef } from "react";

const iconClass =
  "flex size-12 items-center justify-center rounded-full border border-white/20 bg-slate-900/60 text-white transition hover:-translate-y-0.5 hover:border-sky-300";

const Hero = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  (_, ref) => {
    return (
      <Section
        id="home"
        className="max-w-full pt-0 pb-0 md:pt-0 md:pb-0 px-0"
        ref={ref}
      >
        <div
          className="relative flex min-h-svh w-full items-center justify-center bg-cover bg-center px-6"
          style={{
            backgroundImage: "url(/images/background/background1.webp)",
          }}
        >
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />

          <div className="relative z-10 flex w-full max-w-[666px] flex-col items-center gap-5 text-center md:items-start md:text-left">
            <h1
              className="fade-up text-5xl font-extrabold tracking-tight text-slate-50 md:text-7xl"
              style={{ animationDelay: "0.5s" }}
            >
              Mario Milošević
            </h1>
            <p
              className="fade-up text-lg font-medium uppercase tracking-[0.22em] text-[#a5d8f3] md:text-xl"
              style={{ animationDelay: "0.7s" }}
            >
              Fullstack Developer
            </p>
            <div
              className="fade-up mt-3 flex items-center gap-3"
              style={{ animationDelay: "0.9s" }}
            >
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center rounded-full bg-slate-50 px-7 font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                Resume
              </a>
              <a
                href="https://github.com/MarioMilosevic"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={iconClass}
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/mario-milosevic/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={iconClass}
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>

          <ScrollDownIndicator onScroll={() => scrollToSection("about")} />
        </div>
      </Section>
    );
  },
);

Hero.displayName = "Hero";

export default Hero;
