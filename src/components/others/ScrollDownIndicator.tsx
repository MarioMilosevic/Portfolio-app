type ScrollDownIndicatorProps = {
  onScroll: () => void;
};

const ScrollDownIndicator = ({ onScroll }: ScrollDownIndicatorProps) => {
  return (
    <button
      type="button"
      className="absolute bottom-8 right-1/2 z-20 flex translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-slate-300 transition-all duration-200 hover:-translate-y-1"
      onClick={onScroll}
      aria-label="Scroll down"
    >
      <span className="text-sm tracking-[0.2em] md:text-base">SCROLL</span>
      {[0, 0.2, 0.4].map((delay) => (
        <span
          key={delay}
          className="chevron"
          style={{ animationDelay: `${delay}s` }}
        >
          <span className="block h-2 w-2 rotate-45 border-b border-r border-white md:h-3 md:w-3" />
        </span>
      ))}
    </button>
  );
};

export default ScrollDownIndicator;
