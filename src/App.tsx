import { useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import {
  ATS_EDITED_RESUME,
  ResumeData,
  ResumeExtras,
  applyVerificationToggles,
} from './data/resumeData';
import {
  AppId,
  CustomFolder,
  DESKTOP_APPS,
  INITIAL_TODOS,
  INITIAL_TRASH_ITEMS,
  TodoItem,
  TrashItem,
  WALLPAPERS,
} from './data/portfolioData';
import { TopBar } from './components/os/TopBar';
import { Dock } from './components/os/Dock';
import { WindowFrame, WindowState } from './components/os/WindowFrame';
import { AllAppsOverlay } from './components/os/AllAppsOverlay';
import { ContextMenu } from './components/os/ContextMenu';
import {
  BootScreen,
  LockScreen,
  PowerOffScreen,
} from './components/os/LockAndPowerScreens';
import { OsIcon } from './components/os/OsIcons';
import { AboutApp } from './components/apps/AboutApp';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { BrowserApp } from './components/apps/BrowserApp';
import { TodoApp } from './components/apps/TodoApp';
import { FocusAudioApp } from './components/apps/FocusAudioApp';
import { ContactApp } from './components/apps/ContactApp';
import { CalculatorApp } from './components/apps/CalculatorApp';
import { SettingsApp } from './components/apps/SettingsApp';
import { TrashApp } from './components/apps/TrashApp';
import { ResumeStudioApp } from './components/apps/ResumeStudioApp';
import { SimplePortfolioView } from './components/SimplePortfolioView';
import { ResumeSheet } from './components/ResumeSheet';

const RESUME_STORAGE_KEY = 'krutika-resume-studio-v13';
const OS_STORAGE_KEY = 'krutika-ubuntu-os-v3';

interface SavedResumeState {
  baseResume: ResumeData;
  toggles: Record<string, boolean>;
  extras: ResumeExtras;
}

interface SavedOsState {
  wallpaperId: string;
  brightness: number;
  trashItems: TrashItem[];
  customFolders: CustomFolder[];
  todos: TodoItem[];
}

const DEFAULT_EXTRAS: ResumeExtras = {
  mindlabzContext: '',
  dyslexiaMetric: '',
  dyslexiaUrl: '',
  ragStack: '',
  portfolioUrl: '',
  certUrls: {},
};

function loadResumeState(): SavedResumeState | null {
  try {
    const raw = localStorage.getItem(RESUME_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedResumeState;
    if (!parsed?.baseResume?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

function loadOsState(): Partial<SavedOsState> {
  try {
    const raw = localStorage.getItem(OS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<SavedOsState>;
  } catch {
    return {};
  }
}

function createWindowState(id: AppId, zIndex: number): WindowState {
  const cfg = DESKTOP_APPS.find((a) => a.id === id);
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 760;
  const width = Math.min(cfg?.defaultSize.width ?? 820, Math.max(320, vw - 104));
  const height = Math.min(cfg?.defaultSize.height ?? 560, Math.max(300, vh - 76));
  const x = Math.max(16, Math.min(cfg?.defaultPos.x ?? 80, Math.max(16, vw - 60 - width)));
  const y = Math.max(14, Math.min(cfg?.defaultPos.y ?? 36, Math.max(14, vh - 32 - height)));

  return {
    id,
    title: cfg?.title ?? id,
    x,
    y,
    width,
    height,
    zIndex,
    minimized: false,
    maximized: false,
  };
}

export default function App() {
  const initialResume = useMemo(() => loadResumeState(), []);
  const initialOs = useMemo(() => loadOsState(), []);

  // Resume state (loaded cleanly from saved edits or verified default)
  const [baseResume] = useState<ResumeData>(
    () => initialResume?.baseResume ?? ATS_EDITED_RESUME
  );
  const [toggles] = useState<Record<string, boolean>>(
    () => initialResume?.toggles ?? {}
  );
  const [extras] = useState<ResumeExtras>(
    () => initialResume?.extras ?? DEFAULT_EXTRAS
  );

  // Ubuntu OS state
  const [wallpaperId, setWallpaperId] = useState(
    () => initialOs.wallpaperId ?? WALLPAPERS[0].id
  );
  const [brightness, setBrightness] = useState(
    () => initialOs.brightness ?? 100
  );
  const [trashItems, setTrashItems] = useState<TrashItem[]>(
    () => initialOs.trashItems ?? INITIAL_TRASH_ITEMS
  );
  const [customFolders, setCustomFolders] = useState<CustomFolder[]>(
    () => initialOs.customFolders ?? []
  );
  const [todos, setTodos] = useState<TodoItem[]>(
    () => initialOs.todos ?? INITIAL_TODOS
  );

  const [windows, setWindows] = useState<WindowState[]>(() => [
    createWindowState('about', 20),
  ]);
  const [selectedDesktopId, setSelectedDesktopId] = useState<string | null>(null);
  const [allAppsOpen, setAllAppsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'desktop' | 'simple'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    const param = new URLSearchParams(window.location.search).get('view');
    return param === 'simple' ? 'simple' : 'desktop';
  });
  const [booting, setBooting] = useState(() => {
    if (typeof window === 'undefined') return true;
    return new URLSearchParams(window.location.search).get('view') !== 'simple';
  });
  const [locked, setLocked] = useState(false);
  const [poweredOff, setPoweredOff] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const zCounterRef = useRef(21);

  useEffect(() => {
    try {
      const payload: SavedResumeState = { baseResume, toggles, extras };
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [baseResume, toggles, extras]);

  useEffect(() => {
    try {
      const payload: SavedOsState = {
        wallpaperId,
        brightness,
        trashItems,
        customFolders,
        todos,
      };
      localStorage.setItem(OS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [wallpaperId, brightness, trashItems, customFolders, todos]);

  const effectiveResume = useMemo(
    () => applyVerificationToggles(baseResume, toggles, extras),
    [baseResume, toggles, extras]
  );

  const activeWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0];

  const nextZ = () => {
    const z = zCounterRef.current++;
    return z;
  };

  const openApp = (id: AppId) => {
    const cfg = DESKTOP_APPS.find((a) => a.id === id);
    if (cfg?.externalUrl) {
      const link = document.createElement('a');
      link.href = cfg.externalUrl;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.click();
      return;
    }

    setAllAppsOpen(false);
    setContextMenu(null);

    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) =>
          w.id === id ? { ...w, minimized: false, zIndex: nextZ() } : w
        );
      }
      return [...prev, createWindowState(id, nextZ())];
    });
  };

  const focusWindow = (id: AppId) => {
    setWindows((prev) => {
      const maxZ = prev.reduce((m, w) => Math.max(m, w.zIndex), 0);
      const target = prev.find((w) => w.id === id);
      if (!target || target.zIndex === maxZ) return prev;
      return prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ() } : w));
    });
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  };

  const toggleMaximize = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized, zIndex: nextZ() } : w
      )
    );
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  };

  const resizeWindow = (id: AppId, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, width, height } : w))
    );
  };

  const createDesktopFolder = (name?: string) => {
    const label =
      name?.trim() ||
      `New Folder${customFolders.length > 0 ? ` ${customFolders.length + 1}` : ''}`;
    setCustomFolders((prev) => [
      ...prev,
      { id: `folder-${Date.now()}`, name: label },
    ]);
  };

  const handleDesktopContextMenu = (e: ReactMouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.os-window')) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handlePrintResume = () => {
    const prevTitle = document.title;
    document.title = 'Krutika_Salve_Resume';
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    setTimeout(() => {
      window.print();
      setTimeout(restore, 1000);
    }, 60);
  };

  const visibleWindows = windows.filter((w) => !w.minimized);
  const topWindow = visibleWindows.reduce<WindowState | null>(
    (best, w) => (!best || w.zIndex > best.zIndex ? w : best),
    null
  );
  const openWindowIds = new Set(windows.map((w) => w.id));
  const desktopApps = DESKTOP_APPS.filter((a) => a.showOnDesktop);

  if (viewMode === 'simple') {
    return (
      <>
        <SimplePortfolioView
          resumeData={effectiveResume}
          onSwitchToDesktop={() => {
            setViewMode('desktop');
            setBooting(false);
          }}
          onPrintResume={handlePrintResume}
        />
        <div className="print-only-root hidden">
          <ResumeSheet data={effectiveResume} />
        </div>
      </>
    );
  }

  return (
    <>
      {/* Desktop Environment (hidden when printing PDF) */}
      <div
        className="no-print h-screen w-screen overflow-hidden flex flex-col bg-[#1b0b1a] relative select-none"
        style={{ filter: `brightness(${brightness}%)` }}
        onClick={() => {
          setContextMenu(null);
          setSelectedDesktopId(null);
        }}
      >
        <TopBar
          activeWindowTitle={topWindow?.title}
          brightness={brightness}
          onChangeBrightness={setBrightness}
          onOpenApp={openApp}
          onToggleActivities={() => setAllAppsOpen((prev) => !prev)}
          onSwitchToSimpleView={() => setViewMode('simple')}
          onLock={() => setLocked(true)}
          onPowerOff={() => setPoweredOff(true)}
        />

        <div className="flex-1 min-h-0 flex relative overflow-hidden">
          <Dock
            openWindowIds={openWindowIds}
            activeWindowId={topWindow?.id ?? null}
            allAppsOpen={allAppsOpen}
            onLaunchApp={openApp}
            onToggleAllApps={() => setAllAppsOpen((prev) => !prev)}
          />

          {/* Wallpaper & Desktop Canvas */}
          <main
            onContextMenu={handleDesktopContextMenu}
            className="flex-1 min-w-0 relative overflow-hidden"
          >
            <img
              src={activeWallpaper.src}
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-black/15 via-transparent to-black/35 pointer-events-none"
            />

            {/* Desktop Shortcut Icons */}
            <div className="relative z-10 p-4 flex flex-col flex-wrap gap-2 h-full content-start items-start pointer-events-none">
              {desktopApps.map((app) => {
                const selected = selectedDesktopId === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDesktopId(app.id);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openApp(app.id);
                    }}
                    className={`pointer-events-auto w-[88px] py-2 px-1.5 rounded-xl flex flex-col items-center gap-1.5 text-center transition-colors ${
                      selected
                        ? 'bg-[#E95420]/35 ring-1 ring-[#E95420]/70'
                        : 'hover:bg-white/12'
                    }`}
                  >
                    <OsIcon id={app.id} size="lg" />
                    <span className="text-[11.5px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] leading-tight line-clamp-2">
                      {app.shortTitle}
                    </span>
                  </button>
                );
              })}

              {customFolders.map((folder) => {
                const selected = selectedDesktopId === folder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDesktopId(folder.id);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openApp('projects');
                    }}
                    className={`pointer-events-auto w-[88px] py-2 px-1.5 rounded-xl flex flex-col items-center gap-1.5 text-center transition-colors ${
                      selected
                        ? 'bg-[#E95420]/35 ring-1 ring-[#E95420]/70'
                        : 'hover:bg-white/12'
                    }`}
                  >
                    <OsIcon id="folder" size="lg" />
                    <span className="text-[11.5px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] leading-tight line-clamp-2">
                      {folder.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Windows */}
            {windows.map((win) => (
              <WindowFrame
                key={win.id}
                win={win}
                isActive={topWindow?.id === win.id}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximize}
                onMove={moveWindow}
                onResize={resizeWindow}
              >
                {win.id === 'about' && (
                  <AboutApp
                    resumeData={effectiveResume}
                    onOpenApp={openApp}
                    onPrintResume={handlePrintResume}
                  />
                )}
                {win.id === 'resume' && (
                  <ResumeStudioApp
                    effectiveResume={effectiveResume}
                    onPrintPdf={handlePrintResume}
                  />
                )}
                {win.id === 'projects' && <ProjectsApp />}
                {win.id === 'terminal' && (
                  <TerminalApp
                    resumeData={effectiveResume}
                    onOpenApp={openApp}
                    onCreateFolder={createDesktopFolder}
                    onCloseSelf={() => closeWindow('terminal')}
                  />
                )}
                {win.id === 'browser' && (
                  <BrowserApp
                    resumeData={effectiveResume}
                    onOpenApp={openApp}
                  />
                )}
                {win.id === 'todo' && (
                  <TodoApp todos={todos} onChangeTodos={setTodos} />
                )}
                {win.id === 'music' && <FocusAudioApp />}
                {win.id === 'contact' && <ContactApp />}
                {win.id === 'calculator' && <CalculatorApp />}
                {win.id === 'settings' && (
                  <SettingsApp
                    wallpaperId={wallpaperId}
                    onSelectWallpaper={setWallpaperId}
                    brightness={brightness}
                    onChangeBrightness={setBrightness}
                  />
                )}
                {win.id === 'trash' && (
                  <TrashApp
                    items={trashItems}
                    onEmptyTrash={() => setTrashItems([])}
                    onRestoreAll={() => setTrashItems(INITIAL_TRASH_ITEMS)}
                  />
                )}
              </WindowFrame>
            ))}

            {contextMenu && (
              <ContextMenu
                x={contextMenu.x}
                y={contextMenu.y}
                onClose={() => setContextMenu(null)}
                onNewFolder={() => createDesktopFolder()}
                onOpenApp={openApp}
              />
            )}
          </main>
        </div>

        <AllAppsOverlay
          open={allAppsOpen}
          onClose={() => setAllAppsOpen(false)}
          onLaunchApp={openApp}
        />

        {booting && <BootScreen onComplete={() => setBooting(false)} />}

        {locked && (
          <LockScreen
            wallpaperSrc={activeWallpaper.src}
            onUnlock={() => setLocked(false)}
          />
        )}
        {poweredOff && (
          <PowerOffScreen
            onPowerOn={() => {
              setPoweredOff(false);
              setBooting(true);
            }}
          />
        )}
      </div>

      {/* Dedicated print-only 1-page ATS resume sheet */}
      <div className="print-only-root hidden">
        <ResumeSheet data={effectiveResume} />
      </div>
    </>
  );
}
