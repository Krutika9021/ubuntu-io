import type { ReactNode } from 'react';
import {
  Calculator,
  CheckSquare,
  Code2,
  FileText,
  Folder,
  Globe,
  Grid,
  Headphones,
  Mail,
  Settings,
  Terminal,
  Trash2,
  UserRound,
} from 'lucide-react';
import { AppId } from '../../data/portfolioData';

interface AppIconProps {
  id: AppId | 'folder' | 'apps';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-5 h-5 rounded-md', icon: 'w-3 h-3' },
  md: { box: 'w-10 h-10 rounded-xl', icon: 'w-5 h-5' },
  lg: { box: 'w-12 h-12 rounded-xl', icon: 'w-6 h-6' },
};

export function OsIcon({ id, size = 'md', className = '' }: AppIconProps) {
  const dims = SIZE_MAP[size];

  if (id === 'github') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#181717] text-white shadow-sm ring-1 ring-white/15 shrink-0 ${dims.box} ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className={dims.icon} fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      </span>
    );
  }

  if (id === 'linkedin') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#0A66C2] text-white shadow-sm ring-1 ring-white/20 shrink-0 ${dims.box} ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className={dims.icon} fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </span>
    );
  }

  if (id === 'apps') {
    return (
      <span
        className={`inline-flex items-center justify-center text-white/90 hover:text-white shrink-0 ${dims.box} ${className}`}
        aria-hidden="true"
      >
        <Grid className={dims.icon} />
      </span>
    );
  }

  const palette: Record<Exclude<AppId | 'folder' | 'apps', 'github' | 'linkedin' | 'apps'>, { bg: string; icon: ReactNode }> = {
    about: {
      bg: 'bg-gradient-to-br from-[#E95420] to-[#B83214] ring-white/20',
      icon: <UserRound className={dims.icon} />,
    },
    resume: {
      bg: 'bg-gradient-to-br from-[#FAF9F7] to-[#E7E3DF] text-[#77216F] ring-black/10',
      icon: <FileText className={dims.icon} />,
    },
    projects: {
      bg: 'bg-gradient-to-br from-[#1B73BA] to-[#0E4A80] ring-white/20',
      icon: <Code2 className={dims.icon} />,
    },
    terminal: {
      bg: 'bg-gradient-to-br from-[#3B1835] to-[#240B1F] ring-white/20',
      icon: <Terminal className={dims.icon} />,
    },
    browser: {
      bg: 'bg-gradient-to-br from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] ring-white/20',
      icon: <Globe className={dims.icon} />,
    },
    todo: {
      bg: 'bg-gradient-to-br from-[#E14A42] to-[#A62822] ring-white/20',
      icon: <CheckSquare className={dims.icon} />,
    },
    music: {
      bg: 'bg-gradient-to-br from-[#1DB954] to-[#117A37] ring-white/20',
      icon: <Headphones className={dims.icon} />,
    },
    contact: {
      bg: 'bg-gradient-to-br from-[#2C8E7A] to-[#1D6356] ring-white/20',
      icon: <Mail className={dims.icon} />,
    },
    calculator: {
      bg: 'bg-gradient-to-br from-[#4D4D52] to-[#2B2B30] ring-white/15',
      icon: <Calculator className={dims.icon} />,
    },
    settings: {
      bg: 'bg-gradient-to-br from-[#6E6A73] to-[#46424B] ring-white/20',
      icon: <Settings className={dims.icon} />,
    },
    trash: {
      bg: 'bg-gradient-to-br from-[#5B5860] to-[#3A373E] ring-white/15',
      icon: <Trash2 className={dims.icon} />,
    },
    folder: {
      bg: 'bg-gradient-to-br from-[#F08C4B] to-[#C85322] ring-white/20',
      icon: <Folder className={dims.icon} />,
    },
  };

  const style = palette[id] ?? {
    bg: 'bg-gradient-to-br from-[#E95420] to-[#77216F] ring-white/20',
    icon: <Globe className={dims.icon} />,
  };

  return (
    <span
      className={`inline-flex items-center justify-center text-white shadow-md ring-1 shrink-0 ${dims.box} ${style.bg} ${className}`}
      aria-hidden="true"
    >
      {style.icon}
    </span>
  );
}
