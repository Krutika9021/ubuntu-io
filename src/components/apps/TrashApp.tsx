import { Award, FileText, Folder, RotateCcw, Trash2 } from 'lucide-react';
import { TrashItem } from '../../data/portfolioData';

interface TrashAppProps {
  items: TrashItem[];
  onEmptyTrash: () => void;
  onRestoreAll: () => void;
}

export function TrashApp({ items, onEmptyTrash, onRestoreAll }: TrashAppProps) {
  return (
    <div className="h-full flex flex-col bg-[#1b1a1d] text-zinc-100">
      <div className="px-4 py-2.5 bg-[#252328] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <span className="text-xs text-zinc-300">
          {items.length > 0
            ? `${items.length} item${items.length === 1 ? '' : 's'} in Trash`
            : 'Trash is empty'}
        </span>

        {items.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRestoreAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear
            </button>
            <button
              type="button"
              onClick={onEmptyTrash}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E95420] hover:bg-[#ff6630] text-xs font-semibold text-white transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Empty Trash
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-5 os-scroll">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-400">
            <Trash2 className="w-10 h-10 text-zinc-600 mb-3" />
            <p className="text-sm font-medium text-zinc-300">Trash is empty</p>
            <p className="text-xs text-zinc-500 mt-1">
              Deleted desktop items will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {items.map((item) => {
              const Icon =
                item.type === 'badge'
                  ? Award
                  : item.type === 'folder'
                  ? Folder
                  : FileText;
              return (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-0 flex items-start gap-3"
                >
                  <Icon className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-mono font-medium text-zinc-100 truncate">
                        {item.name}
                      </p>
                      <span className="text-[10.5px] text-zinc-500 shrink-0">
                        {item.deletedDate}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {item.deletedReason}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
