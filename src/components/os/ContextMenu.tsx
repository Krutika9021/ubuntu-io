import { FileText, FolderPlus, Image, Terminal, UserRound } from 'lucide-react';
import { AppId } from '../../data/portfolioData';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onNewFolder: () => void;
  onOpenApp: (id: AppId) => void;
}

export function ContextMenu({
  x,
  y,
  onClose,
  onNewFolder,
  onOpenApp,
}: ContextMenuProps) {
  const clampedX = Math.min(x, (typeof window !== 'undefined' ? window.innerWidth : 1000) - 210);
  const clampedY = Math.min(y, (typeof window !== 'undefined' ? window.innerHeight : 700) - 230);

  return (
    <div
      role="menu"
      style={{ left: `${clampedX}px`, top: `${clampedY}px` }}
      className="no-print fixed z-[95] w-52 rounded-xl bg-[#242226]/95 backdrop-blur-md border border-white/15 shadow-2xl p-1.5 text-[12.5px] text-zinc-100 select-none"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => {
          onNewFolder();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/12 transition-colors text-left"
      >
        <FolderPlus className="w-4 h-4 text-zinc-300" />
        New Folder
      </button>
      <div className="my-1 border-t border-white/10" />
      <button
        type="button"
        onClick={() => {
          onOpenApp('about');
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/12 transition-colors text-left"
      >
        <UserRound className="w-4 h-4 text-zinc-300" />
        About Krutika
      </button>
      <button
        type="button"
        onClick={() => {
          onOpenApp('resume');
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/12 transition-colors text-left"
      >
        <FileText className="w-4 h-4 text-zinc-300" />
        Open Resume.pdf
      </button>
      <button
        type="button"
        onClick={() => {
          onOpenApp('terminal');
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/12 transition-colors text-left"
      >
        <Terminal className="w-4 h-4 text-zinc-300" />
        Open in Terminal
      </button>
      <div className="my-1 border-t border-white/10" />
      <button
        type="button"
        onClick={() => {
          onOpenApp('settings');
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/12 transition-colors text-left"
      >
        <Image className="w-4 h-4 text-zinc-300" />
        Change Background
      </button>
    </div>
  );
}
