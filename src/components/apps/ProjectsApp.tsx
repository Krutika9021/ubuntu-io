import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileCode2,
  Folder,
  FolderOpen,
  GitFork,
  Globe,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import {
  GITHUB_USERNAME,
  PROJECT_EXPLORER_REPOS,
} from '../../data/portfolioData';

type ExplorerTab = 'featured' | 'github';
type SortMode = 'updated' | 'stars' | 'name';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
  default_branch: string;
  fork: boolean;
}

const CACHE_KEY = `github-repos-${GITHUB_USERNAME}-v1`;
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

function isSafeHttpsUrl(raw: string | null): raw is string {
  if (!raw) return false;
  try {
    const u = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function loadCachedRepos(): GitHubRepo[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; repos: GitHubRepo[] };
    if (!parsed?.repos?.length) return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.repos;
  } catch {
    return null;
  }
}

export function ProjectsApp() {
  const [tab, setTab] = useState<ExplorerTab>('featured');

  // Featured tab state
  const [expandedRepos, setExpandedRepos] = useState<Record<string, boolean>>({
    taskflow: true,
    rag: true,
    'cpp-tcp-server': false,
    dyslexia: false,
    weather: false,
    whatsapp: false,
  });
  const [selectedRepoId, setSelectedRepoId] = useState('taskflow');
  const [selectedFileId, setSelectedFileId] = useState('readme');

  // Live GitHub tab state
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>(() => loadCachedRepos() ?? []);
  const [ghLoading, setGhLoading] = useState(false);
  const [ghError, setGhError] = useState<string | null>(null);
  const [ghQuery, setGhQuery] = useState('');
  const [ghLang, setGhLang] = useState('All');
  const [ghSort, setGhSort] = useState<SortMode>('updated');
  const [hideForks, setHideForks] = useState(false);
  const [selectedGhRepo, setSelectedGhRepo] = useState<GitHubRepo | null>(null);
  const [readmeCache, setReadmeCache] = useState<Record<string, string>>({});
  const [readmeLoading, setReadmeLoading] = useState(false);

  const fetchGitHubRepos = useCallback(async (force = false) => {
    if (!force) {
      const cached = loadCachedRepos();
      if (cached) {
        setGhRepos(cached);
        setGhError(null);
        return;
      }
    }

    setGhLoading(true);
    setGhError(null);
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(
          GITHUB_USERNAME
        )}/repos?per_page=100&sort=updated`,
        {
          headers: { Accept: 'application/vnd.github+json' },
        }
      );
      if (!res.ok) {
        if (res.status === 403) {
          throw new Error('GitHub API rate limit reached. Try again in a minute.');
        }
        throw new Error(`Could not load repositories (HTTP ${res.status}).`);
      }
      const data = (await res.json()) as GitHubRepo[];
      setGhRepos(data);
      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ savedAt: Date.now(), repos: data })
        );
      } catch {
        // ignore sessionStorage quota errors
      }
    } catch (err) {
      setGhError(
        err instanceof Error
          ? err.message
          : 'Failed to reach GitHub. Check your connection and retry.'
      );
    } finally {
      setGhLoading(false);
    }
  }, []);

  useEffect(() => {
    if (tab === 'github' && ghRepos.length === 0 && !ghLoading && !ghError) {
      void fetchGitHubRepos(false);
    }
  }, [tab, ghRepos.length, ghLoading, ghError, fetchGitHubRepos]);

  useEffect(() => {
    if (!selectedGhRepo) return;
    const key = selectedGhRepo.name;
    if (readmeCache[key] !== undefined) return;

    let cancelled = false;
    setReadmeLoading(true);
    fetch(
      `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${encodeURIComponent(
        selectedGhRepo.name
      )}/${encodeURIComponent(selectedGhRepo.default_branch || 'main')}/README.md`
    )
      .then((res) => (res.ok ? res.text() : 'No README.md found for this repository.'))
      .then((text) => {
        if (!cancelled) {
          setReadmeCache((prev) => ({
            ...prev,
            [key]: text.slice(0, 16000),
          }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReadmeCache((prev) => ({
            ...prev,
            [key]: 'Unable to load README preview.',
          }));
        }
      })
      .finally(() => {
        if (!cancelled) setReadmeLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedGhRepo, readmeCache]);

  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    ghRepos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ['All', ...Array.from(set).sort()];
  }, [ghRepos]);

  const filteredGhRepos = useMemo(() => {
    const q = ghQuery.trim().toLowerCase();
    return ghRepos
      .filter((r) => {
        if (hideForks && r.fork) return false;
        if (ghLang !== 'All' && r.language !== ghLang) return false;
        if (!q) return true;
        return (
          r.name.toLowerCase().includes(q) ||
          (r.description ?? '').toLowerCase().includes(q) ||
          (r.language ?? '').toLowerCase().includes(q) ||
          (r.topics ?? []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (ghSort === 'stars') return b.stargazers_count - a.stargazers_count;
        if (ghSort === 'name') return a.name.localeCompare(b.name);
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      });
  }, [ghRepos, ghQuery, ghLang, ghSort, hideForks]);

  const activeRepo =
    PROJECT_EXPLORER_REPOS.find((r) => r.id === selectedRepoId) ??
    PROJECT_EXPLORER_REPOS[0];
  const activeFile =
    activeRepo.files.find((f) => f.id === selectedFileId) ??
    activeRepo.files[0];

  const toggleRepo = (id: string) => {
    setExpandedRepos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectFile = (repoId: string, fileId: string) => {
    setSelectedRepoId(repoId);
    setSelectedFileId(fileId);
    setExpandedRepos((prev) => ({ ...prev, [repoId]: true }));
  };

  const openRepoLive = (folderName: string) => {
    setTab('github');
    const existing = ghRepos.find(
      (r) => r.name.toLowerCase() === folderName.toLowerCase()
    );
    if (existing) {
      setSelectedGhRepo(existing);
    } else if (ghRepos.length === 0) {
      void fetchGitHubRepos(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-zinc-200 font-sans">
      {/* Top Mode Bar */}
      <div className="px-3 h-10 bg-[#252526] border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1" role="tablist" aria-label="Projects view">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'featured'}
            onClick={() => setTab('featured')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'featured'
                ? 'bg-[#E95420] text-white'
                : 'text-zinc-300 hover:bg-white/10'
            }`}
          >
            Featured Architecture ({PROJECT_EXPLORER_REPOS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'github'}
            onClick={() => setTab('github')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'github'
                ? 'bg-[#E95420] text-white'
                : 'text-zinc-300 hover:bg-white/10'
            }`}
          >
            All GitHub Repos{ghRepos.length > 0 ? ` (${ghRepos.length})` : ''}
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {tab === 'github' && (
            <button
              type="button"
              onClick={() => void fetchGitHubRepos(true)}
              disabled={ghLoading}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-[11px] text-zinc-200 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${ghLoading ? 'animate-spin' : ''}`} />
              Sync
            </button>
          )}
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 whitespace-nowrap"
          >
            @{GITHUB_USERNAME}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Featured Explorer View */}
      {tab === 'featured' && (
        <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
          <aside className="sm:w-64 shrink-0 bg-[#252526] border-b sm:border-b-0 sm:border-r border-white/10 flex flex-col max-h-48 sm:max-h-none overflow-y-auto os-scroll">
            <div className="px-3 py-2 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400 border-b border-white/5">
              Curated Repos
            </div>
            <div className="p-1.5 space-y-0.5 text-xs">
              {PROJECT_EXPLORER_REPOS.map((repo) => {
                const expanded = !!expandedRepos[repo.id];
                return (
                  <div key={repo.id}>
                    <button
                      type="button"
                      onClick={() => {
                        toggleRepo(repo.id);
                        setSelectedRepoId(repo.id);
                        setSelectedFileId(repo.files[0].id);
                      }}
                      className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-left transition-colors ${
                        selectedRepoId === repo.id
                          ? 'bg-[#37373d] text-white'
                          : 'text-zinc-300 hover:bg-white/5'
                      }`}
                    >
                      {expanded ? (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                      )}
                      {expanded ? (
                        <FolderOpen className="w-3.5 h-3.5 shrink-0 text-[#f4a285]" />
                      ) : (
                        <Folder className="w-3.5 h-3.5 shrink-0 text-[#f4a285]" />
                      )}
                      <span className="truncate font-mono text-[11.5px]">
                        {repo.folderName}
                      </span>
                    </button>

                    {expanded && (
                      <div className="ml-5 mt-0.5 space-y-0.5">
                        {repo.files.map((file) => {
                          const active =
                            selectedRepoId === repo.id && selectedFileId === file.id;
                          return (
                            <button
                              key={file.id}
                              type="button"
                              onClick={() => selectFile(repo.id, file.id)}
                              className={`w-full flex items-center gap-1.5 px-2 py-1 rounded text-left font-mono text-[11px] transition-colors ${
                                active
                                  ? 'bg-[#094771] text-white'
                                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                              }`}
                            >
                              <FileCode2 className="w-3.5 h-3.5 shrink-0 text-sky-400" />
                              <span className="truncate">{file.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between bg-[#2d2d2d] border-b border-white/10 px-2 h-9 shrink-0 gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 h-9 bg-[#1e1e1e] border-t-2 border-t-[#E95420] text-xs font-mono text-zinc-100 truncate">
                <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                {activeRepo.folderName}/{activeFile.name}
              </span>
              <div className="flex items-center gap-3 pr-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openRepoLive(activeRepo.folderName)}
                  className="text-[11px] text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  Load Live README
                </button>
                {activeRepo.repoUrl && (
                  <a
                    href={activeRepo.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] text-sky-400 hover:text-sky-300 whitespace-nowrap"
                  >
                    GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 os-scroll">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">{activeRepo.title}</h2>
                  <span className="text-[11.5px] font-mono text-zinc-400">
                    {activeRepo.category} · {activeRepo.date}
                  </span>
                </div>
                <p className="text-xs text-[#f4a285] mt-1">{activeRepo.techStack}</p>
                <p className="text-sm text-zinc-300 leading-relaxed mt-3">
                  {activeRepo.overview}
                </p>
              </div>

              {activeRepo.metrics && (
                <div className="grid grid-cols-3 gap-4 py-3.5 border-y border-white/10">
                  {activeRepo.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-base font-bold font-mono text-white">
                        {metric.value}
                      </div>
                      <div className="text-[11px] text-zinc-400">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-lg bg-[#161618] border border-white/10 overflow-hidden">
                <div className="px-3.5 py-2 bg-white/[0.04] border-b border-white/10 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span>{activeFile.name}</span>
                  <span>{activeFile.language}</span>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed text-zinc-200 overflow-x-auto whitespace-pre-wrap">
                  {activeFile.snippet}
                </pre>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Key Engineering Notes
                </h3>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                  {activeRepo.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live GitHub Repos View */}
      {tab === 'github' && (
        <div className="flex-1 min-h-0 flex flex-col">
          {/* Filters */}
          <div className="px-4 py-2.5 bg-[#202022] border-b border-white/10 flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={ghQuery}
                onChange={(e) => setGhQuery(e.target.value)}
                placeholder="Search repos, topics, or language..."
                aria-label="Search GitHub repositories"
                className="w-full rounded-md bg-[#161618] border border-white/15 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E95420]"
              />
            </div>

            <select
              value={ghLang}
              onChange={(e) => setGhLang(e.target.value)}
              aria-label="Filter by language"
              className="rounded-md bg-[#161618] border border-white/15 px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-[#E95420]"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All languages' : lang}
                </option>
              ))}
            </select>

            <select
              value={ghSort}
              onChange={(e) => setGhSort(e.target.value as SortMode)}
              aria-label="Sort repositories"
              className="rounded-md bg-[#161618] border border-white/15 px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-[#E95420]"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="stars">Sort: Most Stars</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>

            <label className="inline-flex items-center gap-1.5 text-[11.5px] text-zinc-300 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={hideForks}
                onChange={(e) => setHideForks(e.target.checked)}
                className="accent-[#E95420]"
              />
              Hide forks
            </label>
          </div>

          <div className="flex-1 min-h-0 flex flex-col md:flex-row">
            {/* Repo list */}
            <div className="flex-1 min-w-0 overflow-y-auto p-4 os-scroll">
              {ghLoading && ghRepos.length === 0 && (
                <p className="text-xs text-zinc-400 py-8 text-center">
                  Syncing public repositories from github.com/{GITHUB_USERNAME}...
                </p>
              )}

              {ghError && (
                <div className="rounded-lg border border-[#E95420]/40 bg-[#E95420]/10 p-4 text-xs text-zinc-200 flex items-center justify-between gap-4">
                  <span>{ghError}</span>
                  <button
                    type="button"
                    onClick={() => void fetchGitHubRepos(true)}
                    className="px-3 py-1.5 rounded bg-[#E95420] text-white font-medium shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {!ghLoading && !ghError && filteredGhRepos.length === 0 && (
                <p className="text-xs text-zinc-400 py-8 text-center">
                  No repositories match your current search or filter.
                </p>
              )}

              <div className="divide-y divide-white/10">
                {filteredGhRepos.map((repo) => {
                  const selected = selectedGhRepo?.id === repo.id;
                  return (
                    <button
                      key={repo.id}
                      type="button"
                      onClick={() => setSelectedGhRepo(repo)}
                      className={`w-full text-left py-3.5 px-3 rounded-lg transition-colors ${
                        selected ? 'bg-white/10' : 'hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-sky-400">
                          {repo.name}
                          {repo.fork ? ' (fork)' : ''}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500 tabular-nums">
                          Updated {formatDate(repo.updated_at)}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                        {repo.description || 'No description added on GitHub yet.'}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-zinc-400">
                        {repo.language && (
                          <span className="text-[#f4a285] font-medium">
                            {repo.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star className="w-3 h-3" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <GitFork className="w-3 h-3" />
                          {repo.forks_count}
                        </span>
                        {repo.topics && repo.topics.length > 0 && (
                          <span className="text-zinc-500 truncate max-w-[260px]">
                            {repo.topics.slice(0, 4).join(' · ')}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live README Detail Drawer */}
            {selectedGhRepo && (
              <aside className="md:w-[46%] shrink-0 border-t md:border-t-0 md:border-l border-white/10 bg-[#171719] flex flex-col max-h-72 md:max-h-none">
                <div className="px-4 py-3 border-b border-white/10 flex items-start justify-between gap-3 shrink-0">
                  <div className="min-w-0">
                    <h3 className="text-sm font-mono font-bold text-white truncate">
                      {selectedGhRepo.name}
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      {selectedGhRepo.language ?? 'Repository'} · branch{' '}
                      {selectedGhRepo.default_branch}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {isSafeHttpsUrl(selectedGhRepo.homepage) && (
                      <a
                        href={
                          selectedGhRepo.homepage.startsWith('http')
                            ? selectedGhRepo.homepage
                            : `https://${selectedGhRepo.homepage}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-[11px] text-zinc-100"
                      >
                        <Globe className="w-3 h-3" />
                        Demo
                      </a>
                    )}
                    <a
                      href={selectedGhRepo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E95420] hover:bg-[#ff6630] text-[11px] font-medium text-white"
                    >
                      Open Repo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 os-scroll">
                  <div className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                    Live README.md Preview
                  </div>
                  {readmeLoading && readmeCache[selectedGhRepo.name] === undefined ? (
                    <p className="text-xs text-zinc-400">Loading README.md...</p>
                  ) : (
                    <pre className="text-[11.5px] font-mono leading-relaxed text-zinc-200 whitespace-pre-wrap break-words">
                      {readmeCache[selectedGhRepo.name] ?? ''}
                    </pre>
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
