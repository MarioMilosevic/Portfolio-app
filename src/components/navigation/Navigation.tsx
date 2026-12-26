import NavigationButton from "@/components/navigation/NavigationButton";
import AnimatedHamburgerButton from "@/components/navigation/AnimatedHamburgerButton";
import { NAVIGATION_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import { useState } from "react";
import clsx from "clsx";

type NavigationProps = {
  activeLink: number;
  setActiveLink: (id: number) => void;
};

const Navigation = ({ activeLink, setActiveLink }: NavigationProps) => {
  const [navigationOpen, setNavigationOpen] = useState<boolean>(false);

  const navigationButtonHandler = (index: number, id: string) => {
    if (navigationOpen) {
      setNavigationOpen(false);
    }
    scrollToSection(id);
    setActiveLink(index);
  };

  return (
    <nav
      aria-label="Main"
      className="fixed left-0 top-0 z-30 flex w-full flex-col items-center px-3 py-3 max-md:bg-slate-900"
    >
      <AnimatedHamburgerButton
        open={navigationOpen}
        navigationHandler={() => setNavigationOpen((prev) => !prev)}
        className="block self-end md:hidden relative cursor-pointer"
      />
      <ul
        className={clsx(
          "flex w-full flex-col gap-1 md:w-auto md:flex-row md:rounded-full md:border md:border-white/10 md:bg-slate-900/70 md:p-1.5 md:shadow-xl md:backdrop-blur-lg",
          "max-md:absolute max-md:left-0 max-md:top-full max-md:origin-top max-md:bg-slate-900 max-md:p-3 max-md:transition-all max-md:duration-300",
          !navigationOpen && "max-md:invisible max-md:scale-y-0",
        )}
      >
        {NAVIGATION_LINKS.map((link, index) => (
          <NavigationButton
            key={link}
            isActive={activeLink === index}
            onNavigationClick={() => navigationButtonHandler(index, link)}
          >
            {link}
          </NavigationButton>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
