import { useState, useRef, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchBarProps {
  query?: string;
  onQueryChange?: (q: string) => void;
  onSearch: (q: string) => void;
  placeholder?: string;
  variant?: 'hero' | 'compact';
  compact?: boolean;
  initialQuery?: string;
}

function SearchBar({
  query: controlledQuery,
  onQueryChange,
  onSearch,
  placeholder = 'What do you want to do? (e.g. check attendance, pay fees, LMS notes, RMS ticket)...',
  variant = 'compact',
  compact,
  initialQuery = '',
}: SearchBarProps) {
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = controlledQuery !== undefined;
  const currentQuery = isControlled ? controlledQuery : internalQuery;

  useEffect(() => {
    if (!isControlled && initialQuery !== undefined) {
      setInternalQuery(initialQuery);
    }
  }, [initialQuery, isControlled]);

  const isHero = !compact && variant === 'hero';

  const handleChange = (val: string) => {
    if (!isControlled) {
      setInternalQuery(val);
    }
    if (onQueryChange) {
      onQueryChange(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch(currentQuery);
    }
  };

  const handleClear = () => {
    handleChange('');
    if (onSearch) {
      onSearch('');
    }
    inputRef.current?.focus();
  };

  return (
    <div className={`relative w-full ${isHero ? 'max-w-5xl mx-auto' : 'w-full'}`}>
      <div className={`relative flex items-center bg-white border-2 border-[var(--color-border)] rounded-2xl sm:rounded-3xl transition-all shadow-md hover:border-[var(--color-primary)]/70 focus-within:border-[var(--color-primary)] focus-within:ring-4 focus-within:ring-[var(--color-primary)]/20 ${isHero ? 'p-2 sm:p-2.5' : 'p-1.5'}`}>
        <Search
          className={`shrink-0 text-[var(--color-primary)] ml-3 sm:ml-4 pointer-events-none ${
            isHero ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-5 w-5 sm:h-6 sm:w-6'
          }`}
        />
        <input
          ref={inputRef}
          type="text"
          value={currentQuery}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full bg-transparent border-0 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/60 focus:outline-none font-medium ${
            isHero
              ? 'px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-xl'
              : 'px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base'
          }`}
        />

        {currentQuery.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors p-2 rounded-xl hover:bg-gray-100 cursor-pointer mr-1"
            aria-label="Clear search"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        )}

        {isHero && (
          <button
            type="button"
            onClick={() => onSearch(currentQuery)}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl sm:rounded-2xl bg-[var(--color-primary)] px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-black text-white hover:bg-[var(--color-primary-dark)] transition-all shadow-sm cursor-pointer"
          >
            <span className="hidden sm:inline">Search Tasks</span>
            <span className="sm:hidden">Go</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
