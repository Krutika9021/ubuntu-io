import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AppId, DESKTOP_APPS } from '../../data/portfolioData';
import { OsIcon } from './OsIcons';

interface AllAppsOverlayProps {
  open: boolean;
  onClose: () => void;
  onLaunchApp: (id: AppId) => void;
}

export function AllAppsOverlay({ open, onClose, onLaunchApp }: AllAppsOverlayProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'frequent'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESKTOP_APPS.filter((app) => {
      if (category === 'frequent' && !app.frequent) return false;
      if (!q) return true;
      return (
        app.shortTitle.toLowerCase().includes(q) ||
        app.title.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Applications launcher"
      className="no-print fixed inset-0 z-[90] bg-[#1b0b1a]/82 backdrop-blur-xl flex flex-col items-center pt-16 pb-10 px-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close applications"
        onClick={onClose}
        className="absolute top-12 right-6 p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="w-full max-w-md relative">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type to search apps..."
          className="w-full rounded-full bg-white/12 border border-white/20 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
        />
      </div>

      {/* App grid */}
      <div className="mt-10 w-full max-w-3xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 flex-1 overflow-y-auto content-start">
        {filtered.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => {
              onLaunchApp(app.id);
              onClose();
            }}
            className="flex flex-col items-center gap-2.5 p-4 rounded-2xl hover:bg-white/12 transition-colors text-center group"
          >
            <OsIcon id={app.id} size="lg" className="group-hover:scale-105 transition-transform" />
            <span className="text-xs font-medium text-zinc-100 leading-tight">
              {app.shortTitle}
            </span>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-center text-sm text-zinc-400 py-10">
            No matching applications.
          </p>
        )}
      </div>

      {/* Frequent / All switcher */}
      <div className="flex items-center gap-6 pt-4 border-t border-white/10">
        {(['frequent', 'all'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setCategory(tab)}
            className={`text-xs font-medium pb-1 border-b-2 transition-colors ${
              category === tab
                ? 'border-[#E95420] text-white'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            {tab === 'frequent' ? 'Frequent' : 'All'}
          </button>
        ))}
      </div>
    </div>
  );
}
