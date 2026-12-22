import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { INITIAL_TODOS, TodoItem } from '../../data/portfolioData';

interface TodoAppProps {
  todos: TodoItem[];
  onChangeTodos: (next: TodoItem[]) => void;
}

export function TodoApp({ todos, onChangeTodos }: TodoAppProps) {
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onChangeTodos([
      { id: `todo-${Date.now()}`, text, done: false },
      ...todos,
    ]);
    setDraft('');
  };

  const toggle = (id: string) => {
    onChangeTodos(
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const remove = (id: string) => {
    onChangeTodos(todos.filter((t) => t.id !== id));
  };

  const visible = todos.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="h-full flex flex-col bg-[#1b1a1d] text-zinc-100">
      {/* Header */}
      <div className="px-5 py-4 bg-[#252328] border-b border-white/10 shrink-0">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-base font-bold text-white">Notes &amp; Tasks</h2>
          <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
            {remaining} remaining
          </span>
        </div>

        <form onSubmit={handleAdd} className="mt-3 flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a task (saved locally)..."
            aria-label="New task"
            className="flex-1 min-w-0 rounded-lg bg-[#171619] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E95420]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#E95420] hover:bg-[#ff6630] text-xs font-semibold text-white transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </form>
      </div>

      {/* Filter bar */}
      <div className="px-5 py-2 border-b border-white/10 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-4">
          {(['all', 'active', 'done'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`capitalize pb-0.5 border-b-2 transition-colors ${
                filter === tab
                  ? 'border-[#E95420] text-white font-medium'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {todos.length > 0 && (
          <button
            type="button"
            onClick={() => onChangeTodos(INITIAL_TODOS)}
            className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4 os-scroll">
        <div className="divide-y divide-white/10">
          {visible.map((item) => (
            <div
              key={item.id}
              className="py-3 flex items-start gap-3 group"
            >
              <button
                type="button"
                aria-label={item.done ? 'Mark incomplete' : 'Mark complete'}
                onClick={() => toggle(item.id)}
                className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  item.done
                    ? 'bg-[#E95420] border-[#E95420] text-white'
                    : 'border-zinc-500 hover:border-white'
                }`}
              >
                {item.done && <Check className="w-3 h-3" />}
              </button>
              <span
                className={`flex-1 text-xs leading-relaxed ${
                  item.done ? 'line-through text-zinc-500' : 'text-zinc-200'
                }`}
              >
                {item.text}
              </span>
              <button
                type="button"
                aria-label="Delete task"
                onClick={() => remove(item.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-[#ff8f8f] transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="text-center text-xs text-zinc-500 py-10">
            No tasks in this view.
          </p>
        )}
      </div>
    </div>
  );
}
