import { cn } from "@/lib/utils";

type HamburgerButtonProps = {
  className: string;
  open: boolean;
  navigationHandler: () => void;
};

const HamburgerButton = ({
  className,
  open,
  navigationHandler,
}: HamburgerButtonProps) => {
  const line =
    "absolute left-0 h-1 w-8 bg-white transition-all duration-500 ease-in-out";

  return (
    <button
      type="button"
      aria-label="Menu"
      aria-expanded={open}
      onClick={navigationHandler}
      className={cn("relative z-20 h-12 w-8 cursor-pointer", className)}
    >
      <span
        className={cn(line, open ? "top-[22px] rotate-45" : "top-[14px]")}
      />
      <span className={cn(line, "top-[22px]", open && "opacity-0")} />
      <span
        className={cn(line, open ? "top-[22px] -rotate-45" : "top-[30px]")}
      />
    </button>
  );
};

export default HamburgerButton;
