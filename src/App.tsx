
import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home as HomeIcon,
  PlusCircle,
  GitCompareArrows,
  History as HistoryIcon,
} from 'lucide-react';

import Header from './components/Header';
import Loading from './components/Loading';
import Home from './pages/Home';
import NewDelivery from './pages/NewDelivery';
import Comparison from './pages/Comparison';
import History from './pages/History';

const navigation = [
  { nameKey: 'nav.home', path: '/', icon: HomeIcon },
  { nameKey: 'nav.newDelivery', path: '/new-delivery', icon: PlusCircle },
  { nameKey: 'nav.comparison', path: '/comparison', icon: GitCompareArrows },
  { nameKey: 'nav.history', path: '/history', icon: HistoryIcon },
];

function CopyrightFooter() {
  const { t } = useTranslation();
  const [isAtBottom, setIsAtBottom] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const updateBottomState = () => {
      const pageHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      setIsAtBottom(
        window.innerHeight + window.scrollY >= pageHeight - 2,
      );
    };

    updateBottomState();
    window.addEventListener('scroll', updateBottomState, { passive: true });
    window.addEventListener('resize', updateBottomState);

    return () => {
      window.removeEventListener('scroll', updateBottomState);
      window.removeEventListener('resize', updateBottomState);
    };
  }, [pathname]);

  if (!isAtBottom) {
    return null;
  }

  return (
    <footer className="fixed inset-x-0 bottom-16.25 z-40 flex h-9 items-center justify-center border-t border-slate-200 bg-white px-4 text-xs text-slate-500">
      {t('app.footer')}
    </footer>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Header />

        <main className="mx-auto max-w-6xl px-4 py-8 pb-28 sm:px-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-delivery" element={<NewDelivery />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>

        <CopyrightFooter />

        <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-2xl grid-cols-4">
            {navigation.map(({ nameKey, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-1 py-3 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-emerald-700'
                      : 'text-slate-500 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{t(nameKey)}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {isLoading && <Loading onComplete={() => setIsLoading(false)} />}
      </div>
    </BrowserRouter>
  );
}

export default App;
