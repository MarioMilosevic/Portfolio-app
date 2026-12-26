import { scrollToSection } from "@/lib/utils";
import resume from "../../../../resume/MarioMilosevicUpdatedCV.pdf";

const SECTIONS = [
  ["Home", "home"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Freetime projects", "projects"],
  ["Explore", "explore"],
];

const CONTACT = [
  ["Email me", "mailto:mariomilosevic887@gmail.com"],
  ["LinkedIn", "https://www.linkedin.com/in/mario-milosevic/"],
  ["GitHub", "https://github.com/MarioMilosevic"],
  ["Resume", resume],
];

const EXPLORE = [
  ["GameVerse", "https://game-verse-sigma.vercel.app/"],
  ["X-shoppers", "https://x-shoppers-dream-e-commerce.vercel.app/"],
];

const linkClass = "cursor-pointer py-1 text-left hover:text-sky-300";
const titleClass =
  "mb-2 text-xs font-bold uppercase tracking-widest text-sky-300";

const Footer = () => {
  const external = ([label, href]: string[]) => (
    <a
      key={label}
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      className={linkClass}
    >
      {label}
    </a>
  );

  return (
    <footer className="flex flex-col gap-10 text-sm">
      <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
        <nav aria-label="Useful links" className="flex flex-col items-start">
          <h3 className={titleClass}>Useful links</h3>
          {SECTIONS.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className={linkClass}
            >
              {label}
            </button>
          ))}
        </nav>
        <nav aria-label="Contact" className="flex flex-col items-start">
          <h3 className={titleClass}>Contact</h3>
          {CONTACT.map(external)}
        </nav>
        <nav aria-label="Explore" className="flex flex-col items-start">
          <h3 className={titleClass}>Explore</h3>
          {EXPLORE.map(external)}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className={linkClass}
          >
            Back to top
          </button>
        </nav>
      </div>
      <p className="border-t border-white/10 pt-6 text-center text-slate-400">
        Copyright © {new Date().getFullYear()} - Designed and developed by me
      </p>
    </footer>
  );
};

export default Footer;
