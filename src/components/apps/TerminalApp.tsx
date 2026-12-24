import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { ResumeData } from '../../data/resumeData';
import { AppId, buildTerminalDirs } from '../../data/portfolioData';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'error';
  cwd?: string;
  text: string;
}

interface TerminalAppProps {
  resumeData: ResumeData;
  onOpenApp: (id: AppId) => void;
  onCreateFolder: (name: string) => void;
  onCloseSelf: () => void;
}

const WELCOME_TEXT = `Welcome to KrutikaOS Terminal
Type "help" to list commands, or try: ls, cat about.txt, skills, projects, resume`;

export function TerminalApp({
  resumeData,
  onOpenApp,
  onCreateFolder,
  onCloseSelf,
}: TerminalAppProps) {
  const [cwd, setCwd] = useState('~');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number | null>(null);
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, kind: 'output', text: WELCOME_TEXT },
  ]);

  const terminalDirs = useMemo(() => buildTerminalDirs(resumeData), [resumeData]);

  const idRef = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
    });
  }, [lines]);

  const pushLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: idRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    pushLines([{ kind: 'command', cwd, text: trimmed }]);

    if (!trimmed) return;
    setHistory((prev) => [...prev, trimmed]);
    setHistIdx(null);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rest = parts.slice(1).join(' ');

    switch (cmd) {
      case 'clear':
        setLines([]);
        return;

      case 'help':
        pushLines([
          {
            kind: 'output',
            text: [
              'Available commands:',
              '  ls [dir]           List directory contents',
              '  cd <dir>           Change directory (projects, skills, experience, education, .., ~)',
              '  cat <file>         Print live file contents',
              '  pwd                Show current directory',
              '  whoami             Show Krutika profile summary',
              '  skills             List live technical skills',
              '  experience         List live work experience roles',
              '  projects           List featured & live GitHub repos',
              '  certs              List verified certifications',
              '  contact            Show email, GitHub & LinkedIn links',
              '  mkdir <name>       Create a new folder on the desktop',
              '  echo <text>        Print text to terminal',
              '  open <app>         Launch app (about, resume, projects, browser, todo, music, contact, calculator, settings, trash)',
              '  resume             Open Krutika_Salve_Resume.pdf',
              '  code               Open Projects & Live GitHub Explorer',
              '  sudo               Try it and see',
              '  clear              Clear terminal output',
              '  exit               Close terminal window',
            ].join('\n'),
          },
        ]);
        return;

      case 'pwd':
        pushLines([{ kind: 'output', text: cwd.replace('~', '/home/krutika') }]);
        return;

      case 'ls': {
        const target = rest ? resolveDir(cwd, rest) : cwd;
        const dir = terminalDirs[target];
        if (!dir) {
          pushLines([{ kind: 'error', text: `ls: cannot access '${rest}': No such directory` }]);
          return;
        }
        const entries = Object.entries(dir).map(([k, v]) =>
          v === '__DIR__' ? `${k}/` : k
        );
        pushLines([{ kind: 'output', text: entries.join('  ') }]);
        return;
      }

      case 'cd': {
        if (!rest || rest === '~') {
          setCwd('~');
          return;
        }
        const next = resolveDir(cwd, rest);
        if (!terminalDirs[next]) {
          pushLines([{ kind: 'error', text: `cd: ${rest}: No such directory` }]);
          return;
        }
        setCwd(next);
        return;
      }

      case 'cat': {
        if (!rest) {
          pushLines([{ kind: 'error', text: 'cat: missing file operand' }]);
          return;
        }
        const dir = terminalDirs[cwd];
        const value = dir?.[rest];
        if (!value) {
          pushLines([{ kind: 'error', text: `cat: ${rest}: No such file in ${cwd}` }]);
          return;
        }
        if (value === '__DIR__') {
          pushLines([{ kind: 'error', text: `cat: ${rest}: Is a directory` }]);
          return;
        }
        pushLines([{ kind: 'output', text: value }]);
        return;
      }

      case 'whoami':
        pushLines([
          {
            kind: 'output',
            text: `${resumeData.name} — Software Engineer (B.E. IT, CGPA 9.21 / 10)\n${resumeData.location} · 500+ DSA problems solved`,
          },
        ]);
        return;

      case 'skills':
        pushLines([
          {
            kind: 'output',
            text: resumeData.skills
              .map((s) => `${s.label}:\n  ${s.items}`)
              .join('\n\n'),
          },
        ]);
        return;

      case 'experience':
        pushLines([
          {
            kind: 'output',
            text: resumeData.experience
              .map((e) => `${e.role} @ ${e.company} (${e.dates})\n  ${e.location}`)
              .join('\n\n'),
          },
        ]);
        return;

      case 'projects':
        pushLines([
          {
            kind: 'output',
            text: [
              'Flagship repositories:',
              '  - taskflow-microservices  (Java 21, Spring Boot, Kafka, Redis, Docker)',
              '  - rag-docs-assistant      (Python, FastAPI, TF-IDF, NumPy, offline fallback)',
              '  - Dyslexia                (Python, FastAPI, scikit-learn, Gradient Boosting, WebGazer)',
              '  - cpp-tcp-server          (C++, TCP Networking)',
              '',
              'Earlier builds:',
              '  - Wheather-App            (Vue 2, Axios)',
              '  - WhatsApp_Automator      (Python, Selenium)',
              '',
              'Tip: run "code" and switch to "All GitHub Repos" to browse live repos.',
            ].join('\n'),
          },
        ]);
        return;

      case 'certs':
        pushLines([
          {
            kind: 'output',
            text: resumeData.certifications
              .map((c) => `- ${c.name}${c.url ? `\n  ${c.url}` : ''}`)
              .join('\n'),
          },
        ]);
        return;

      case 'contact':
        pushLines([
          {
            kind: 'output',
            text: `Email:    ${resumeData.email}\nPhone:    ${resumeData.phone}\nGitHub:   ${resumeData.githubUrl}\nLinkedIn: ${resumeData.linkedinUrl}${resumeData.portfolioUrl ? `\nPortfolio: ${resumeData.portfolioUrl}` : ''}`,
          },
        ]);
        return;

      case 'echo':
        pushLines([{ kind: 'output', text: rest }]);
        return;

      case 'mkdir': {
        if (!rest) {
          pushLines([{ kind: 'error', text: 'mkdir: missing operand' }]);
          return;
        }
        const safeName = rest.replace(/[/\\:*?"<>|]/g, '').trim() || 'New Folder';
        onCreateFolder(safeName);
        pushLines([{ kind: 'output', text: `Created desktop folder: ${safeName}` }]);
        return;
      }

      case 'resume':
        onOpenApp('resume');
        pushLines([{ kind: 'output', text: 'Opening Krutika_Salve_Resume.pdf...' }]);
        return;

      case 'code':
        onOpenApp('projects');
        pushLines([{ kind: 'output', text: 'Launching Code Explorer...' }]);
        return;

      case 'open': {
        const appMap: Record<string, AppId> = {
          about: 'about',
          resume: 'resume',
          projects: 'projects',
          code: 'projects',
          terminal: 'terminal',
          browser: 'browser',
          chrome: 'browser',
          todo: 'todo',
          notes: 'todo',
          music: 'music',
          audio: 'music',
          contact: 'contact',
          calculator: 'calculator',
          calc: 'calculator',
          settings: 'settings',
          trash: 'trash',
          github: 'github',
          linkedin: 'linkedin',
        };
        const target = appMap[rest.toLowerCase()];
        if (!target) {
          pushLines([
            {
              kind: 'error',
              text: `open: unknown app '${rest}'. Try: about, resume, projects, browser, todo, music, contact, calculator, settings, trash`,
            },
          ]);
          return;
        }
        onOpenApp(target);
        pushLines([{ kind: 'output', text: `Opened ${target}.` }]);
        return;
      }

      case 'sudo':
        pushLines([
          {
            kind: 'output',
            text: 'Permission granted: you are welcome to browse Krutika’s resume and projects.',
          },
        ]);
        return;

      case 'exit':
        onCloseSelf();
        return;

      default:
        pushLines([
          {
            kind: 'error',
            text: `Command '${cmd}' not found. Type "help" for available commands.`,
          },
        ]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx === null) return;
      const nextIdx = histIdx + 1;
      if (nextIdx >= history.length) {
        setHistIdx(null);
        setInput('');
      } else {
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full bg-[#300a24] text-[#f4f4f5] font-mono text-[12.5px] leading-relaxed p-4 flex flex-col cursor-text"
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1.5 os-scroll pr-1">
        {lines.map((line) => {
          if (line.kind === 'command') {
            return (
              <div key={line.id} className="break-words">
                <span className="text-[#8ae234] font-semibold">krutika@i2it</span>
                <span className="text-zinc-300">:</span>
                <span className="text-[#729fcf] font-semibold">{line.cwd}</span>
                <span className="text-zinc-300">$ </span>
                <span className="text-white">{line.text}</span>
              </div>
            );
          }
          return (
            <pre
              key={line.id}
              className={`whitespace-pre-wrap font-mono text-[12px] ${
                line.kind === 'error' ? 'text-[#ff8f8f]' : 'text-zinc-200'
              }`}
            >
              {line.text}
            </pre>
          );
        })}

        <form onSubmit={handleSubmit} className="flex items-center gap-0 pt-0.5">
          <span className="text-[#8ae234] font-semibold shrink-0">krutika@i2it</span>
          <span className="text-zinc-300 shrink-0">:</span>
          <span className="text-[#729fcf] font-semibold shrink-0">{cwd}</span>
          <span className="text-zinc-300 shrink-0">$&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal command input"
            className="flex-1 min-w-0 bg-transparent text-white focus:outline-none caret-[#E95420]"
          />
        </form>
      </div>
    </div>
  );
}

function resolveDir(cwd: string, target: string): string {
  if (target === '..' || target === '../') {
    return '~';
  }
  if (target.startsWith('~/')) {
    return target.replace(/\/$/, '');
  }
  const clean = target.replace(/\/$/, '');
  return cwd === '~' ? `~/${clean}` : `${cwd}/${clean}`;
}
