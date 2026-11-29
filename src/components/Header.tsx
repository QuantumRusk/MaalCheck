
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Languages, PackageCheck, UserRound } from 'lucide-react';

const languageOptions = [
  { value: 'Hindi', label: 'हिन्दी' },
  { value: 'Marathi', label: 'मराठी' },
  { value: 'English', label: 'English' },
] as const;

type Language = (typeof languageOptions)[number]['value'];

function Header() {
  const [selectedLanguage, setSelectedLanguage] =
    useState<Language>('English');
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLanguageMenuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !languageMenuRef.current?.contains(event.target)
      ) {
        setIsLanguageMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLanguageMenuOpen]);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-emerald-700 p-2">
            <PackageCheck className="h-5 w-5 text-white" />
          </div>
          <span
            className="text-xl font-bold tracking-tight text-slate-900"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            MaalCheck
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <div
            className="relative"
            ref={languageMenuRef}
            onMouseEnter={() => setIsLanguageMenuOpen(true)}
            onMouseLeave={() => setIsLanguageMenuOpen(false)}
          >
            <button
              type="button"
              aria-label="Choose language"
              aria-haspopup="menu"
              aria-expanded={isLanguageMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setIsLanguageMenuOpen(true)}
              onFocus={() => setIsLanguageMenuOpen(true)}
            >
              <Languages className="h-5 w-5" />
            </button>

            {isLanguageMenuOpen && (
              <div
                className="absolute right-0 top-full z-50 min-w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
                role="menu"
                aria-label="Language"
              >
                {languageOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selectedLanguage === value}
                    className="flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                    onClick={() => {
                      setSelectedLanguage(value);
                      setIsLanguageMenuOpen(false);
                    }}
                  >
                    <span>{label}</span>
                    {selectedLanguage === value && (
                      <Check className="h-4 w-4 text-emerald-700" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-slate-700">
            <span className="text-sm font-medium sm:text-base">Raju Bhaiya</span>
            <UserRound aria-hidden="true" className="h-5 w-5 text-slate-600" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
