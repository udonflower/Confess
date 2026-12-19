interface HeaderProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (pageIndex: number) => void;
}

export function Header({ currentPage, totalPages, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F1]/92 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#881337] rounded-sm"
        >
          For You
        </button>

        <nav
          aria-label="Page navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <button
            type="button"
            onClick={() => onNavigate(0)}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1C1917] ${
              currentPage === 0 ? 'text-[#1C1917] underline underline-offset-4 decoration-[#881337]' : ''
            }`}
          >
            Opening
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1C1917] ${
              currentPage >= 1 && currentPage <= 6
                ? 'text-[#1C1917] underline underline-offset-4 decoration-[#881337]'
                : ''
            }`}
          >
            Six Reasons
          </button>
          <button
            type="button"
            onClick={() => onNavigate(totalPages - 1)}
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1C1917] ${
              currentPage === totalPages - 1
                ? 'text-[#1C1917] underline underline-offset-4 decoration-[#881337]'
                : ''
            }`}
          >
            Final Question
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(totalPages - 1)}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#F8F6F1] bg-[#881337] hover:bg-[#6F0F2C] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#881337]"
          >
            Say Yes
          </button>
        </div>
      </div>
    </header>
  );
}
