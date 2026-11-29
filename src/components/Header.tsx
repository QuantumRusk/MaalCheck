
import { Link } from 'react-router-dom';
import { PackageCheck, UserRound } from 'lucide-react';
import LanguageSelector from './LanguageSelector';

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex h-16 w-full items-center justify-between px-2 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-1 sm:gap-2">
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

        <div className="flex items-center gap-1 sm:gap-6">
          <LanguageSelector />

          <div className="flex items-center gap-1 text-slate-700">
            <span className="text-sm font-medium sm:text-base">Raju Bhaiya</span>
            <UserRound aria-hidden="true" className="h-5 w-5 text-slate-600" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
