import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Home,
  Lock,
  Search,
} from 'lucide-react';
import { ResumeData } from '../../data/resumeData';
import { AppId, PROJECT_EXPLORER_REPOS } from '../../data/portfolioData';

interface BookmarkItem {
  id: string;
  label: string;
  subtitle: string;
  url: string;
  category: 'Profile' | 'Project' | 'Certification';
  internalApp?: AppId;
}

interface BrowserAppProps {
  resumeData: ResumeData;
  onOpenApp: (id: AppId) => void;
}

export function BrowserApp({ resumeData, onOpenApp }: BrowserAppProps) {
  const [address, setAddress] = useState('krutika://bookmarks');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'Profile' | 'Project' | 'Certification'
  >('All');

  const bookmarks = useMemo<BookmarkItem[]>(() => {
    const items: BookmarkItem[] = [
      {
        id: 'github',
        label: 'GitHub — Krutika9021',
        subtitle: 'All public repositories & contributions',
        url: resumeData.githubUrl,
        category: 'Profile',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn — krutika-salve',
        subtitle: 'Professional profile & career timeline',
        url: resumeData.linkedinUrl,
        category: 'Profile',
      },
      {
        id: 'resume-studio',
        label: 'Resume.pdf',
        subtitle: '1-page Software Engineer resume & LaTeX source',
        url: 'krutika://resume',
        category: 'Profile',
        internalApp: 'resume',
      },
      ...PROJECT_EXPLORER_REPOS.filter((r) => r.repoUrl).map((repo) => ({
        id: repo.id,
        label: repo.title,
        subtitle: repo.techStack,
        url: repo.repoUrl!,
        category: 'Project' as const,
      })),
      ...resumeData.certifications
        .filter((c) => Boolean(c.url))
        .map((c, idx) => ({
          id: `cert-${idx}`,
          label: c.name,
          subtitle: 'Verified credential link',
          url: c.url!,
          category: 'Certification' as const,
        })),
    ];
    return items;
  }, [resumeData]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookmarks.filter((b) => {
      if (activeCategory !== 'All' && b.category !== activeCategory) return false;
      if (!q) return true;
      return (
        b.label.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        b.url.toLowerCase().includes(q)
      );
    });
  }, [bookmarks, query, activeCategory]);

  const handleOpenBookmark = (item: BookmarkItem) => {
    if (item.internalApp) {
      setAddress(item.url);
      onOpenApp(item.internalApp);
      return;
    }
    setAddress(item.url);
  };

  return (
    <div className="h-full flex flex-col bg-[#202124] text-zinc-100">
      {/* Chrome Toolbar */}
      <div className="px-2.5 h-11 bg-[#2b2d30] border-b border-white/10 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setAddress('krutika://bookmarks')}
          aria-label="Back"
          className="p-1.5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          disabled
          aria-label="Forward"
          className="p-1.5 rounded-full text-zinc-600 cursor-default"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setAddress('krutika://bookmarks');
            setQuery('');
            setActiveCategory('All');
          }}
          aria-label="Home"
          className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
        </button>

        {/* Address Bar */}
        <div className="flex-1 min-w-0 flex items-center gap-2 bg-[#1c1d20] border border-white/15 rounded-full px-3.5 py-1 text-xs">
          <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            aria-label="Browser address"
            className="flex-1 min-w-0 bg-transparent text-zinc-200 font-mono text-[11.5px] focus:outline-none"
          />
        </div>
      </div>

      {/* Main Page */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-8 os-scroll">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Krutika’s Bookmarks
            </h2>
            <p className="text-xs text-zinc-400">
              Quick links to profiles, repositories, and credentials. External links open in a new tab.
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter bookmarks..."
              className="w-full rounded-full bg-[#2c2d31] border border-white/15 pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#E95420]"
            />
          </div>

          {/* Category tabs */}
          <div className="flex items-center justify-center gap-5 border-b border-white/10">
            {(['All', 'Profile', 'Project', 'Certification'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`pb-2.5 text-xs font-medium border-b-2 transition-colors ${
                  activeCategory === cat
                    ? 'border-[#E95420] text-white'
                    : 'border-transparent text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Bookmark list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filtered.map((item) =>
              item.internalApp ? (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenBookmark(item)}
                  className="p-4 rounded-xl bg-[#292a2e] hover:bg-[#323338] border border-white/10 text-left transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      {item.label}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                    <span className="block text-[10.5px] font-mono text-[#f4a285] mt-2">
                      Open inside KrutikaOS
                    </span>
                  </div>
                </button>
              ) : (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleOpenBookmark(item)}
                  className="p-4 rounded-xl bg-[#292a2e] hover:bg-[#323338] border border-white/10 text-left transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      {item.label}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                    <span className="block text-[10.5px] font-mono text-sky-400 mt-2 truncate">
                      {item.url.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                </a>
              )
            )}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-xs text-zinc-400 py-8">
              No bookmarks match “{query}”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
