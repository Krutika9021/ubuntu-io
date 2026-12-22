import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Minus, Square, X } from 'lucide-react';
import { AppId } from '../../data/portfolioData';
import { OsIcon } from './OsIcons';

export interface WindowState {
  id: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
}

interface WindowFrameProps {
  win: WindowState;
  isActive: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  onResize: (id: AppId, width: number, height: number) => void;
  children: ReactNode;
}

export function WindowFrame({
  win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}: WindowFrameProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResizeScreen = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResizeScreen);
    return () => window.removeEventListener('resize', onResizeScreen);
  }, []);

  if (win.minimized) return null;

  const effectiveMaximized = win.maximized || isMobile;

  const handleHeaderPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (effectiveMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(win.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleHeaderPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const nextX = Math.max(0, Math.min(window.innerWidth - 180, dragRef.current.origX + dx));
    const nextY = Math.max(0, Math.min(window.innerHeight - 120, dragRef.current.origY + dy));
    onMove(win.id, nextX, nextY);
  };

  const handleHeaderPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      dragRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const handleResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (effectiveMaximized) return;
    e.stopPropagation();
    onFocus(win.id);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    const dx = e.clientX - resizeRef.current.startX;
    const dy = e.clientY - resizeRef.current.startY;
    const nextW = Math.max(320, Math.min(window.innerWidth - 64, resizeRef.current.origW + dx));
    const nextH = Math.max(260, Math.min(window.innerHeight - 40, resizeRef.current.origH + dy));
    onResize(win.id, nextW, nextH);
  };

  const handleResizePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (resizeRef.current) {
      resizeRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const positionClass = effectiveMaximized
    ? 'inset-0 rounded-none'
    : 'rounded-xl';

  return (
    <section
      aria-label={win.title}
      onMouseDown={() => onFocus(win.id)}
      style={
        effectiveMaximized
          ? { zIndex: win.zIndex }
          : {
              left: `${win.x}px`,
              top: `${win.y}px`,
              width: `${win.width}px`,
              height: `${win.height}px`,
              zIndex: win.zIndex,
            }
      }
      className={`os-window absolute flex flex-col overflow-hidden border transition-shadow duration-150 ${positionClass} ${
        isActive
          ? 'border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
          : 'border-white/10 shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
      } bg-[#1e1e20]`}
    >
      {/* Ubuntu Yaru Titlebar */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize(win.id);
        }}
        className={`flex items-center justify-between h-9 px-3 select-none shrink-0 border-b ${
          isActive
            ? 'bg-[#2c2a2e] border-white/10 text-zinc-100'
            : 'bg-[#242226] border-white/5 text-zinc-400'
        } ${effectiveMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <OsIcon id={win.id} size="sm" />
          <span className="text-[12.5px] font-medium truncate tracking-[-0.01em]">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-3">
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={() => onMinimize(win.id)}
            className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200 flex items-center justify-center transition-colors"
          >
            <Minus className="w-3 h-3" />
          </button>
          {!isMobile && (
            <button
              type="button"
              aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              onClick={() => onToggleMaximize(win.id)}
              className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200 flex items-center justify-center transition-colors"
            >
              <Square className="w-2.5 h-2.5" />
            </button>
          )}
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={() => onClose(win.id)}
            className="w-5 h-5 rounded-full bg-[#E95420] hover:bg-[#ff6630] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[#1b1b1d] relative">
        {children}
      </div>

      {/* Resize grip */}
      {!effectiveMaximized && (
        <div
          aria-hidden="true"
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={handleResizePointerUp}
          className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize"
        />
      )}
    </section>
  );
}
