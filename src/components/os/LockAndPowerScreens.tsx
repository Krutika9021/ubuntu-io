import { useEffect, useState } from 'react';
import { Power } from 'lucide-react';
import { PROFILE_AVATAR_URL } from '../../data/portfolioData';

interface BootScreenProps {
  onComplete: () => void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(58), 260);
    const t2 = window.setTimeout(() => setProgress(88), 640);
    const t3 = window.setTimeout(() => setProgress(100), 960);
    const t4 = window.setTimeout(() => onComplete(), 1250);
    const onKey = () => onComplete();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener('keydown', onKey);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Starting KrutikaOS"
      onClick={onComplete}
      className="no-print fixed inset-0 z-[140] bg-[#160714] text-zinc-100 flex flex-col items-center justify-center gap-6 cursor-pointer select-none"
    >
      <img
        src={PROFILE_AVATAR_URL}
        alt=""
        referrerPolicy="no-referrer"
        className="w-20 h-20 rounded-full object-cover ring-2 ring-[#E95420]/70 shadow-2xl"
      />
      <div className="text-center">
        <p className="text-lg font-semibold tracking-tight text-white">
          KrutikaOS
        </p>
        <p className="text-xs text-zinc-400 mt-0.5">
          Software Engineer Portfolio · Pune, India
        </p>
      </div>
      <div className="w-48 h-1 rounded-full bg-white/15 overflow-hidden">
        <div
          className="h-full bg-[#E95420] rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-[11px] text-zinc-500">Click anywhere to skip</p>
    </div>
  );
}

interface LockScreenProps {
  wallpaperSrc: string;
  onUnlock: () => void;
}

export function LockScreen({ wallpaperSrc, onUnlock }: LockScreenProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    const onKey = () => onUnlock();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [onUnlock]);

  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      role="dialog"
      aria-label="Lock screen"
      onClick={onUnlock}
      className="no-print fixed inset-0 z-[120] flex flex-col items-center justify-center cursor-pointer overflow-hidden select-none bg-[#180a16]"
    >
      <img
        src={wallpaperSrc}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 brightness-50"
      />
      <div className="relative z-10 flex flex-col items-center text-white text-center px-6">
        <div className="text-7xl sm:text-8xl font-light tracking-tight tabular-nums">
          {time}
        </div>
        <div className="text-xl sm:text-2xl font-normal text-zinc-200 mt-2">
          {dateStr}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <img
            src={PROFILE_AVATAR_URL}
            alt="Krutika Salve"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-white/30 shadow-xl"
          />
          <p className="text-sm font-medium text-white">Krutika Salve</p>
          <p className="text-xs text-zinc-300 mt-1">
            Click anywhere or press any key to unlock
          </p>
        </div>
      </div>
    </div>
  );
}

interface PowerOffScreenProps {
  onPowerOn: () => void;
}

export function PowerOffScreen({ onPowerOn }: PowerOffScreenProps) {
  return (
    <div className="no-print fixed inset-0 z-[130] bg-[#0b0a0c] text-zinc-100 flex flex-col items-center justify-center gap-5 select-none">
      <button
        type="button"
        onClick={onPowerOn}
        aria-label="Turn system back on"
        className="w-16 h-16 rounded-full bg-white/10 hover:bg-[#E95420] border border-white/20 flex items-center justify-center transition-colors"
      >
        <Power className="w-7 h-7" />
      </button>
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-200">KrutikaOS Powered Off</p>
        <p className="text-xs text-zinc-500 mt-1">Click the power button to boot back up</p>
      </div>
    </div>
  );
}
