import { ReactNode } from "react";
import clsx from "clsx";

type NavigationButtonProps = {
  children: ReactNode;
  isActive: boolean;
  onNavigationClick: () => void;
};

const NavigationButton = ({
  children,
  isActive,
  onNavigationClick,
}: NavigationButtonProps) => {
  return (
    <li>
      <button
        type="button"
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigationClick}
        className={clsx(
          "w-full cursor-pointer rounded-full px-4 py-3 text-left text-sm font-medium capitalize transition-colors md:w-auto md:text-center md:text-xs lg:text-sm",
          isActive
            ? "bg-slate-50 text-slate-900"
            : "text-slate-300 hover:bg-white/10 hover:text-white",
        )}
      >
        {children}
      </button>
    </li>
  );
};

export default NavigationButton;
