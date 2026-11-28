
import { Link } from 'react-router-dom';
import { PackageCheck } from 'lucide-react';

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-emerald-700 p-2">
            <PackageCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            MaalCheck
          </span>
        </Link>

        <span className="hidden text-sm text-slate-500 sm:block">
          Smart delivery verification
        </span>
      </div>
    </header>
  );
}

export default Header;
