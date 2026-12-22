import { Check, Sun } from 'lucide-react';
import { WALLPAPERS } from '../../data/portfolioData';

interface SettingsAppProps {
  wallpaperId: string;
  onSelectWallpaper: (id: string) => void;
  brightness: number;
  onChangeBrightness: (value: number) => void;
}

export function SettingsApp({
  wallpaperId,
  onSelectWallpaper,
  brightness,
  onChangeBrightness,
}: SettingsAppProps) {
  const activeWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0];

  return (
    <div className="h-full overflow-y-auto bg-[#1b1a1d] text-zinc-100 p-6 space-y-6 os-scroll">
      <div>
        <h2 className="text-lg font-bold text-white">Appearance</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Changes persist automatically in your browser.
        </p>
      </div>

      {/* Live Preview */}
      <div className="relative aspect-[16/7] w-full rounded-xl overflow-hidden border border-white/15 bg-[#140a12]">
        <img
          src={activeWallpaper.src}
          alt={activeWallpaper.name}
          referrerPolicy="no-referrer"
          style={{ filter: `brightness(${brightness}%)` }}
          className="w-full h-full object-cover transition-all duration-200"
        />
        <div className="absolute inset-x-0 top-0 h-5 bg-black/60 backdrop-blur-sm flex items-center justify-between px-3 text-[10px] text-zinc-200">
          <span>Activities</span>
          <span>{activeWallpaper.name}</span>
          <span>100%</span>
        </div>
        <div className="absolute left-0 top-5 bottom-0 w-7 bg-black/55 backdrop-blur-sm flex flex-col items-center gap-1.5 pt-2">
          <span className="w-3.5 h-3.5 rounded bg-[#E95420]" />
          <span className="w-3.5 h-3.5 rounded bg-zinc-200/80" />
          <span className="w-3.5 h-3.5 rounded bg-sky-500/80" />
        </div>
      </div>

      {/* Wallpaper grid */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
          Background
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {WALLPAPERS.map((wp) => {
            const selected = wp.id === activeWallpaper.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onSelectWallpaper(wp.id)}
                className={`group rounded-xl overflow-hidden border text-left transition-all ${
                  selected
                    ? 'border-[#E95420] ring-2 ring-[#E95420]/40'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="relative aspect-[16/10] bg-zinc-900">
                  <img
                    src={wp.src}
                    alt={wp.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {selected && (
                    <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#E95420] text-white flex items-center justify-center shadow">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div className="p-2 bg-[#252328]">
                  <div className="text-[11.5px] font-medium text-white truncate">
                    {wp.name}
                  </div>
                  <div className="text-[10px] text-zinc-400 truncate">
                    {wp.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brightness slider */}
      <div className="pt-2 border-t border-white/10">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="settings-brightness"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-200"
          >
            <Sun className="w-4 h-4 text-[#f4a285]" />
            Screen Brightness
          </label>
          <span className="text-xs font-mono text-zinc-400 tabular-nums">
            {brightness}%
          </span>
        </div>
        <input
          id="settings-brightness"
          type="range"
          min={50}
          max={100}
          value={brightness}
          onChange={(e) => onChangeBrightness(Number(e.target.value))}
          className="w-full accent-[#E95420] cursor-pointer"
        />
      </div>
    </div>
  );
}
