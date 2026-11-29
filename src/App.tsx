
import { useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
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
  { name: 'Home', path: '/', icon: HomeIcon },
  { name: 'New Delivery', path: '/new-delivery', icon: PlusCircle },
  { name: 'Comparison', path: '/comparison', icon: GitCompareArrows },
  { name: 'History', path: '/history', icon: HistoryIcon },
];

function App() {
  const [isLoading, setIsLoading] = useState(true);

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

        <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-2xl grid-cols-4">
            {navigation.map(({ name, path, icon: Icon }) => (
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
                <span>{name}</span>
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
