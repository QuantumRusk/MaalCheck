import { useEffect, useRef, useState } from 'react';
import { Check, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import i18n, {
  changeAppLanguage,
  isSupportedLanguage,
  languageNames,
  supportedLanguages,
  type SupportedLanguage,
} from '../i18n';

function LanguageSelector() {
  const { t } = useTranslation();
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const activeLanguage = (i18n.resolvedLanguage ?? i18n.language).split('-')[0];
  const selectedLanguage: SupportedLanguage = isSupportedLanguage(activeLanguage)
    ? activeLanguage
    : 'en';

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
    <div
      className="relative"
      ref={languageMenuRef}
      onMouseEnter={() => setIsLanguageMenuOpen(true)}
      onMouseLeave={() => setIsLanguageMenuOpen(false)}
    >
      <button
        type="button"
        aria-label={t('header.changeLanguage')}
        aria-haspopup="menu"
        aria-expanded={isLanguageMenuOpen}
        className="flex h-10 items-center justify-center gap-1 rounded-lg px-1 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:gap-2 sm:px-2"
        onClick={() => setIsLanguageMenuOpen(true)}
        onFocus={() => setIsLanguageMenuOpen(true)}
      >
        <Languages aria-hidden="true" className="h-5 w-5 shrink-0" />
        <span className="text-xs font-medium sm:text-sm">
          {languageNames[selectedLanguage]}
        </span>
      </button>

      {isLanguageMenuOpen && (
        <div
          className="absolute right-0 top-full z-50 min-w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
          role="menu"
          aria-label={t('header.languageOptions')}
        >
          {supportedLanguages.map((language) => (
            <button
              key={language}
              type="button"
              role="menuitemradio"
              aria-checked={selectedLanguage === language}
              className="flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
              onClick={() => {
                void changeAppLanguage(language);
                setIsLanguageMenuOpen(false);
              }}
            >
              <span>{languageNames[language]}</span>
              {selectedLanguage === language && (
                <Check aria-hidden="true" className="h-4 w-4 text-emerald-700" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;
