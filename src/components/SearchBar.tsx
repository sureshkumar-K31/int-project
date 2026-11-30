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
  placeholder = 'What do you want to do? (e.g. attendance, fees, LMS, RMS ticket)...',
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
    <div className={`relative w-full ${isHero ? 'max-w-3xl mx-auto' : 'w-full'}`}>
      <div className={`relative flex items-center bg-white border border-[var(--color-border)] rounded-2xl transition-all shadow-sm hover:border-[var(--color-primary)]/60 focus-within:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary)]/20 ${isHero ? 'p-1.5 sm:p-2' : 'p-1'}`}>
        <Search
          className={`shrink-0 text-[var(--color-primary)] ml-3 pointer-events-none ${
            isHero ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-4 w-4'
          }`}
        />
        <input
          ref={inputRef}
          type="text"
          value={currentQuery}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full bg-transparent border-0 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/60 focus:outline-none font-normal ${
            isHero
              ? 'px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base'
              : 'px-2.5 py-1.5 text-sm'
          }`}
        />

        {currentQuery.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer mr-1"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {isHero && (
          <button
            type="button"
            onClick={() => onSearch(currentQuery)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[var(--color-primary-dark)] transition-all shadow-xs cursor-pointer whitespace-nowrap"
          >
            <span>Search</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
