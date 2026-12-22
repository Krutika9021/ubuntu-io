import { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  ChevronDown,
  LayoutList,
  Lock,
  Power,
  Settings,
  Sun,
  Volume2,
  Wifi,
} from 'lucide-react';
import { AppId } from '../../data/portfolioData';

interface TopBarProps {
  activeWindowTitle?: string;
  brightness: number;
  onChangeBrightness: (value: number) => void;
  onOpenApp: (id: AppId) => void;
  onToggleActivities: () => void;
  onSwitchToSimpleView: () => void;
  onLock: () => void;
  onPowerOff: () => void;
}

function formatUbuntuClock(date: Date): string {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const day = date.getDate();
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${weekday} ${month} ${day}  ${time}`;
}

export function TopBar({
  activeWindowTitle,
  brightness,
  onChangeBrightness,
  onOpenApp,
  onToggleActivities,
  onSwitchToSimpleView,
  onLock,
  onPowerOff,
}: TopBarProps) {
  const [now, setNow] = useState(() => new Date());
  const [statusOpen, setStatusOpen] = useState(false);
  const [volume, setVolume] = useState(72);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!statusOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStatusOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [statusOpen]);

  return (
    <header className="no-print h-8 px-3 flex items-center justify-between bg-[#131315]/95 backdrop-blur-md text-zinc-100 text-[12px] font-medium border-b border-white/10 select-none relative z-50">
      {/* Left: Activities + active window title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleActivities}
          className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          Activities
        </button>
        {activeWindowTitle && (
          <span className="hidden lg:inline text-zinc-400 truncate max-w-[240px]">
            {activeWindowTitle}
          </span>
        )}
      </div>

      {/* Center: Date & Time */}
      <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 whitespace-nowrap tabular-nums text-zinc-100">
        {formatUbuntuClock(now)}
      </div>

      {/* Right: Simple View toggle + Status tray */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onSwitchToSimpleView}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/10 hover:bg-[#E95420] text-zinc-100 text-[11px] font-medium transition-colors whitespace-nowrap"
        >
          <LayoutList className="w-3 h-3" />
          Simple View
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label="System menu"
            aria-expanded={statusOpen}
            onClick={() => setStatusOpen((prev) => !prev)}
            className={`flex items-center gap-2.5 px-2.5 py-0.5 rounded transition-colors ${
              statusOpen ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
          >
            <Wifi className="w-3.5 h-3.5 text-zinc-200" />
            <Volume2 className="w-3.5 h-3.5 text-zinc-200" />
            <BatteryCharging className="w-3.5 h-3.5 text-zinc-200" />
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

        {statusOpen && (
          <div className="absolute right-0 top-9 w-72 rounded-xl bg-[#242226]/98 backdrop-blur-md border border-white/15 shadow-2xl p-3.5 text-zinc-100 z-[9999]">
            <div className="space-y-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-zinc-300 shrink-0" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  aria-label="Volume"
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-[#E95420] cursor-pointer"
                />
                <span className="text-[11px] font-mono text-zinc-400 w-7 text-right tabular-nums">
                  {volume}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Sun className="w-4 h-4 text-zinc-300 shrink-0" />
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={brightness}
                  aria-label="Screen brightness"
                  onChange={(e) => onChangeBrightness(Number(e.target.value))}
                  className="w-full accent-[#E95420] cursor-pointer"
                />
                <span className="text-[11px] font-mono text-zinc-400 w-7 text-right tabular-nums">
                  {brightness}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-0.5 text-[12.5px]">
              <button
                type="button"
                onClick={() => {
                  setStatusOpen(false);
                  onOpenApp('settings');
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <Settings className="w-4 h-4 text-zinc-300" />
                Settings &amp; Wallpaper
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatusOpen(false);
                  onLock();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <Lock className="w-4 h-4 text-zinc-300" />
                Lock Screen
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatusOpen(false);
                  onPowerOff();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#E95420]/20 text-[#ffb199] hover:text-white transition-colors text-left"
              >
                <Power className="w-4 h-4" />
                Power Off
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
}
