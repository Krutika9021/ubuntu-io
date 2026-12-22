import { AppId, DESKTOP_APPS } from '../../data/portfolioData';
import { OsIcon } from './OsIcons';

interface DockProps {
  openWindowIds: Set<AppId>;
  activeWindowId: AppId | null;
  allAppsOpen: boolean;
  onLaunchApp: (id: AppId) => void;
  onToggleAllApps: () => void;
}

export function Dock({
  openWindowIds,
  activeWindowId,
  allAppsOpen,
  onLaunchApp,
  onToggleAllApps,
}: DockProps) {
  const pinnedApps = DESKTOP_APPS.filter((a) => a.pinnedToDock);

  return (
    <aside
      aria-label="Application dock"
      className="no-print w-14 sm:w-[60px] shrink-0 bg-[#141115]/80 backdrop-blur-md border-r border-white/10 flex flex-col items-center justify-between py-2.5 z-40 select-none"
    >
      <div className="flex flex-col items-center gap-1.5">
        {pinnedApps.map((app) => {
          const isOpen = openWindowIds.has(app.id);
          const isActive = activeWindowId === app.id;

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => onLaunchApp(app.id)}
              title={app.shortTitle}
              aria-label={app.shortTitle}
              className={`group relative w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-white/16 ring-1 ring-white/20'
                  : 'hover:bg-white/10'
              }`}
            >
              {isOpen && (
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-1/2 -translate-y-1/2 rounded-full bg-[#E95420] transition-all ${
                    isActive ? 'w-1.5 h-3.5' : 'w-1.5 h-1.5'
                  }`}
                />
              )}
              <OsIcon id={app.id} size="md" className="scale-[0.88] group-hover:scale-95 transition-transform" />

              {/* Tooltip */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 bg-[#1c1a1e] text-zinc-100 text-[11.5px] font-medium px-2.5 py-1 rounded-md border border-white/15 shadow-lg whitespace-nowrap z-50">
                {app.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onToggleAllApps}
        title="Show Applications"
        aria-label="Show Applications"
        aria-pressed={allAppsOpen}
        className={`group relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
          allAppsOpen ? 'bg-white/20' : 'hover:bg-white/10'
        }`}
      >
        <OsIcon id="apps" size="md" className="bg-transparent ring-0 shadow-none" />
        <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 bg-[#1c1a1e] text-zinc-100 text-[11.5px] font-medium px-2.5 py-1 rounded-md border border-white/15 shadow-lg whitespace-nowrap z-50">
          Show Applications
        </span>
      </button>
    </aside>
  );
}
