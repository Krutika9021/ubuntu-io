import { ATS_EDITED_RESUME, ResumeData } from './resumeData';
import avatarImg from '../assets/images/krutika_dev_avatar_1797952002125.jpg';
import duskWallpaper from '../assets/images/ubuntu_dusk_wallpaper_1797951999355.jpg';
import mountainWallpaper from '../assets/images/ubuntu_mountain_wallpaper_1797951999619.jpg';
import auroraWallpaper from '../assets/images/ubuntu_aurora_wallpaper_1797952000051.jpg';
import amberWallpaper from '../assets/images/ubuntu_amber_wallpaper_1797952001583.jpg';

export type AppId =
  | 'about'
  | 'resume'
  | 'projects'
  | 'terminal'
  | 'contact'
  | 'browser'
  | 'todo'
  | 'music'
  | 'calculator'
  | 'settings'
  | 'trash'
  | 'github'
  | 'linkedin';

export interface WallpaperOption {
  id: string;
  name: string;
  subtitle: string;
  src: string;
}

export interface DesktopAppConfig {
  id: AppId;
  title: string;
  shortTitle: string;
  description: string;
  pinnedToDock: boolean;
  showOnDesktop: boolean;
  externalUrl?: string;
  defaultSize: { width: number; height: number };
  defaultPos: { x: number; y: number };
  frequent?: boolean;
}

export interface ProjectExplorerFile {
  id: string;
  name: string;
  language: string;
  summary: string;
  highlights: string[];
  snippet: string;
}

export interface ProjectExplorerRepo {
  id: string;
  folderName: string;
  title: string;
  date: string;
  category: 'Flagship' | 'Earlier Build';
  repoUrl?: string;
  techStack: string;
  overview: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  files: ProjectExplorerFile[];
}

export interface TrashItem {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'badge';
  deletedReason: string;
  deletedDate: string;
}

export interface CustomFolder {
  id: string;
  name: string;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export const GITHUB_USERNAME = 'Krutika9021';

export const PROFILE_AVATAR_URL = avatarImg;

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: 'ubuntu-dusk',
    name: 'Aubergine Silk',
    subtitle: 'Default · Jammy-inspired dusk',
    src: duskWallpaper,
  },
  {
    id: 'ubuntu-mountain',
    name: 'Indigo Ridge',
    subtitle: 'Quiet midnight peaks',
    src: mountainWallpaper,
  },
  {
    id: 'ubuntu-aurora',
    name: 'Emerald Glass',
    subtitle: 'Deep charcoal aurora waves',
    src: auroraWallpaper,
  },
  {
    id: 'ubuntu-amber',
    name: 'Copper Dunes',
    subtitle: 'Warm espresso desert',
    src: amberWallpaper,
  },
];

export const DESKTOP_APPS: DesktopAppConfig[] = [
  {
    id: 'about',
    title: 'About Krutika',
    shortTitle: 'About Krutika',
    description: 'Profile, experience, education, skills, and certifications',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 880, height: 600 },
    defaultPos: { x: 112, y: 42 },
    frequent: true,
  },
  {
    id: 'resume',
    title: 'Krutika_Salve_Resume.pdf',
    shortTitle: 'Resume.pdf',
    description: '1-page printable Software Engineer resume and LaTeX source',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 900, height: 660 },
    defaultPos: { x: 108, y: 30 },
    frequent: true,
  },
  {
    id: 'projects',
    title: 'Code Explorer — Projects & GitHub',
    shortTitle: 'Projects',
    description: 'Featured architecture notes plus live GitHub repo sync',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 960, height: 610 },
    defaultPos: { x: 124, y: 44 },
    frequent: true,
  },
  {
    id: 'terminal',
    title: 'Terminal — krutika@i2it: ~',
    shortTitle: 'Terminal',
    description: 'Interactive bash shell to explore Krutika’s profile and projects',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 720, height: 470 },
    defaultPos: { x: 168, y: 74 },
    frequent: true,
  },
  {
    id: 'browser',
    title: 'Chrome — Profile Bookmarks',
    shortTitle: 'Browser',
    description: 'Quick-launch bookmarks for GitHub, LinkedIn, certs, and key repos',
    pinnedToDock: true,
    showOnDesktop: false,
    defaultSize: { width: 840, height: 550 },
    defaultPos: { x: 146, y: 58 },
    frequent: true,
  },
  {
    id: 'todo',
    title: 'Notes & Tasks',
    shortTitle: 'Tasks',
    description: 'Lightweight personal task list stored locally in your browser',
    pinnedToDock: false,
    showOnDesktop: false,
    defaultSize: { width: 520, height: 460 },
    defaultPos: { x: 210, y: 78 },
  },
  {
    id: 'music',
    title: 'Focus Audio',
    shortTitle: 'Focus Audio',
    description: 'Synthesized ambient soundscapes for deep coding sessions',
    pinnedToDock: false,
    showOnDesktop: false,
    defaultSize: { width: 460, height: 460 },
    defaultPos: { x: 230, y: 86 },
  },
  {
    id: 'contact',
    title: 'Message Krutika — Gedit',
    shortTitle: 'Contact Me',
    description: 'Draft and send a real email or copy contact links',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 700, height: 510 },
    defaultPos: { x: 184, y: 66 },
    frequent: true,
  },
  {
    id: 'calculator',
    title: 'Calculator',
    shortTitle: 'Calculator',
    description: 'Scientific calculator with memory and keyboard input',
    pinnedToDock: false,
    showOnDesktop: false,
    defaultSize: { width: 344, height: 492 },
    defaultPos: { x: 240, y: 80 },
  },
  {
    id: 'settings',
    title: 'Settings — Appearance',
    shortTitle: 'Settings',
    description: 'Choose desktop wallpaper and adjust display brightness',
    pinnedToDock: true,
    showOnDesktop: false,
    defaultSize: { width: 740, height: 500 },
    defaultPos: { x: 150, y: 70 },
  },
  {
    id: 'trash',
    title: 'Trash',
    shortTitle: 'Trash',
    description: 'Desktop recycle bin',
    pinnedToDock: true,
    showOnDesktop: true,
    defaultSize: { width: 560, height: 380 },
    defaultPos: { x: 200, y: 92 },
  },
  {
    id: 'github',
    title: 'GitHub',
    shortTitle: 'GitHub',
    description: 'Open github.com/Krutika9021 in a new tab',
    pinnedToDock: true,
    showOnDesktop: true,
    externalUrl: ATS_EDITED_RESUME.githubUrl,
    defaultSize: { width: 0, height: 0 },
    defaultPos: { x: 0, y: 0 },
    frequent: true,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    shortTitle: 'LinkedIn',
    description: 'Open linkedin.com/in/krutika-salve in a new tab',
    pinnedToDock: false,
    showOnDesktop: true,
    externalUrl: ATS_EDITED_RESUME.linkedinUrl,
    defaultSize: { width: 0, height: 0 },
    defaultPos: { x: 0, y: 0 },
  },
];

export const PROJECT_EXPLORER_REPOS: ProjectExplorerRepo[] = [
  {
    id: 'taskflow',
    folderName: 'taskflow-microservices',
    title: 'TaskFlow — Multi-Tenant Microservices Platform',
    date: 'Oct 2026',
    category: 'Flagship',
    repoUrl: 'https://github.com/Krutika9021/taskflow-microservices',
    techStack:
      'Java 21 · Spring Boot · Spring Security · Spring Cloud Gateway · PostgreSQL · Flyway · Apache Kafka · Redis · Prometheus · Grafana · Docker · React 18',
    overview:
      'An event-driven platform composed of four Spring Boot services (auth, task, notification, and API gateway). JWT auth, RBAC, and fixed-window rate limiting (429 + Retry-After) execute at the gateway; repository-layer tenant isolation returns 404 on cross-tenant lookups; Prometheus and Grafana monitor live metrics via Actuator/Micrometer.',
    highlights: [
      '4 Spring Boot microservices with Spring Cloud Gateway routing, JWT/RBAC enforcement, OPTIONS preflight handling, and fixed-window rate limiting (429 + Retry-After)',
      'Repository-layer multi-tenant isolation returning HTTP 404 on cross-tenant access attempts',
      'Flyway-managed PostgreSQL migrations, post-commit Kafka events, tenant-scoped Redis caching with DB failover, and Prometheus/Grafana observability',
      '42 automated Java tests (JUnit 5, Mockito, MockMvc, Testcontainers across 13 classes) plus 5 React/Vitest tests validating JWT, rate limiting, Kafka, RBAC, and Redis failover',
      'Automated GitHub Actions CI running tests and a Docker Compose smoke test on every push',
    ],
    metrics: [
      { label: 'Services', value: '4' },
      { label: 'Automated Tests', value: '47' },
      { label: 'Isolation Rule', value: '404' },
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'System architecture and verification strategy',
        highlights: [
          'Services: auth-service, task-service, notification-service, api-gateway',
          'Database: PostgreSQL with Flyway migrations',
          'Messaging & cache: post-commit Kafka events + tenant-scoped Redis keys',
        ],
        snippet: `# TaskFlow — Multi-Tenant Microservices Platform

## Architecture
- api-gateway          JWT validation + RBAC route guards
- auth-service         User registration, login, role claims
- task-service         CRUD tasks with repository-layer tenant isolation
- notification-service Consumes post-commit Kafka task events

## Reliability & Testing
- Fixed-window gateway rate limiting (429 + Retry-After, taskflow_ratelimit_rejected_total)
- Flyway versioned PostgreSQL migrations + Prometheus/Grafana dashboards
- Tenant-scoped Redis caching with DB failover
- 42 JUnit 5 / Mockito / MockMvc / Testcontainers tests (13 Java test classes) + 5 React/Vitest tests
- GitHub Actions CI + Docker Compose smoke test`,
      },
      {
        id: 'security',
        name: 'TENANT_ISOLATION.md',
        language: 'Design Note',
        summary: 'Why cross-tenant requests return 404 instead of 403',
        highlights: [
          'Prevents tenant ID enumeration across organizations',
          'Enforced in repository queries alongside gateway JWT claims',
          'Covered by automated Testcontainers integration assertions',
        ],
        snippet: `# Tenant Isolation Rules

1. Gateway validates JWT signature and forwards authenticated tenantId & role headers.
2. Repository queries always scope reads/writes by tenantId.
3. Missing or foreign-tenant task IDs return 404 Not Found to avoid leaking existence.
4. Redis cache keys include the tenant prefix so cache hits never cross boundaries.
5. Kafka domain events are emitted only after database transaction commit.`,
      },
      {
        id: 'ci',
        name: 'ci-checklist.yml',
        language: 'YAML',
        summary: 'Push-time checks executed in GitHub Actions',
        highlights: [
          'Runs JUnit, Mockito, MockMvc, and Testcontainers suites',
          'Executes a Docker Compose smoke test before passing',
        ],
        snippet: `name: TaskFlow CI
on: [push, pull_request]

jobs:
  verify:
    steps:
      - name: Java JUnit / MockMvc / Testcontainers tests (42 cases)
        run: ./mvnw test
      - name: Testcontainers integration tests
        run: ./mvnw verify
      - name: Docker Compose smoke test
        run: docker compose up -d --build && ./scripts/smoke-test.sh`,
      },
    ],
  },
  {
    id: 'rag',
    folderName: 'rag-docs-assistant',
    title: 'RAG Docs Assistant',
    date: 'Sep 2026',
    category: 'Flagship',
    repoUrl: 'https://github.com/Krutika9021/rag-docs-assistant',
    techStack:
      'Python · FastAPI · scikit-learn (TF-IDF) · optional sentence-transformers · NumPy · pytest · Docker · GitHub Actions',
    overview:
      'A Retrieval-Augmented Generation REST API that chunks and indexes documents using scikit-learn TF-IDF by default (with optional sentence-transformers semantic embeddings via EMBEDDER=st), ranks top-k chunks with L2-normalized NumPy cosine similarity, and returns cited answers via LLM or a zero-key offline extractive fallback.',
    highlights: [
      'Default TF-IDF retrieval (ngram_range=(1,2), sublinear_tf) with optional sentence-transformers (all-MiniLM-L6-v2) via EMBEDDER=st',
      'L2-normalized NumPy cosine similarity store (vectors.npy + metadata.json) returning top-k cited chunks',
      'Offline extractive fallback (ExtractiveLLM, min_score=0.05) when ANTHROPIC_API_KEY is unset; Anthropic Claude SDK supported when configured',
      '13 automated pytest tests (tests/test_rag.py) covering chunking, retrieval ranking, and FastAPI endpoints',
      'Non-root Python 3.12-slim Dockerfile with /health HEALTHCHECK and GitHub Actions CI (pytest + docker build on main/PRs)',
    ],
    metrics: [
      { label: 'pytest Tests', value: '13' },
      { label: 'Similarity', value: 'NumPy' },
      { label: 'Fallback', value: 'Offline' },
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'Pipeline flow, retrieval modes, offline fallback, and CI verification',
        highlights: [
          'TF-IDF default (optional sentence-transformers) -> NumPy cosine top-k -> cited answer',
          'Runs fully offline via ExtractiveLLM fallback when no API key is set',
        ],
        snippet: `# RAG Docs Assistant

## Pipeline
1. Ingest & split source documents into overlapping text chunks.
2. Vectorize with scikit-learn TF-IDF by default (optional sentence-transformers via EMBEDDER=st).
3. Score query against L2-normalized NumPy vectors (vectors.npy + metadata.json).
4. Return cited answers via Anthropic Claude SDK or offline ExtractiveLLM fallback (min_score=0.05).

## Verification
- 13 pytest tests passed (tests/test_rag.py)
- Non-root python:3.12-slim Dockerfile with /health HEALTHCHECK
- GitHub Actions CI (pytest -q -> docker build) on push to main and PRs`,
      },
      {
        id: 'endpoints',
        name: 'api-contract.md',
        language: 'API',
        summary: 'Verified FastAPI routes exposed by app/main.py',
        highlights: [
          'Clean separation between ingestion, reindexing, retrieval, and health checks',
        ],
        snippet: `## REST Endpoints (FastAPI)

POST /ask          -> Question (min 3 chars), k (1–10), cited answer
POST /ingest/text  -> Ingest raw text into the document index
POST /reindex      -> Rebuild TF-IDF / embedding vector index
GET  /health       -> Service readiness & healthcheck`,
      },
    ],
  },
  {
    id: 'dyslexia',
    folderName: 'Dyslexia',
    title: 'Dyslexia Detection System',
    date: 'Jan 2026',
    category: 'Flagship',
    repoUrl: 'https://github.com/Krutika9021/Dyslexia',
    techStack: 'Python · FastAPI · scikit-learn · Gradient Boosting · React · Express · PostgreSQL · WebGazer',
    overview:
      'A multi-service screening platform combining browser-based WebGazer gaze tracking (React + TypeScript) with an Express API, PostgreSQL persistence, and a FastAPI ML service. Extracts ocular-motor features (fixations, saccades, regressions, scanpath entropy, reading speed) into a leak-free 13-feature scikit-learn Gradient Boosting Classifier (120 trees) with transparent rule-based fallbacks, X-Admin-Token auth, CORS allowlists, and async DB writes.',
    highlights: [
      'End-to-end architecture: React (WebGazer) → Express (/api/dyslexia/analyze, /sessions) → FastAPI (/save-data, /list-results, /result/{file}, /my-result/{session_id}) → PostgreSQL',
      'Leak-free 13-feature Gradient Boosting pipeline (n_estimators=120, lr=0.08): accuracy and errors_count excluded from model inputs and used only in transparent hard rules',
      'Chose Gradient Boosting over deeper neural models to avoid overfitting on small tabular eye-tracking datasets; evaluation harness included in src/evaluate.py (grouped CV)',
      'Production-minded hardening: X-Admin-Token auth, env-based CORS allowlist, fail-closed DB config, and run_in_executor offloading for sync psycopg2 writes',
    ],
    metrics: [
      { label: 'Model Trees', value: '120' },
      { label: 'ML Features', value: '13' },
      { label: 'Tracking', value: 'WebGazer' },
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'Verified architecture, API endpoints, ML methodology, and security hardening',
        highlights: [
          'React (WebGazer) → Express API → FastAPI ML service → PostgreSQL',
          '13 leak-free features feeding scikit-learn GradientBoostingClassifier (120 trees)',
          'ETDD70 clinical dataset flagged honestly as pending upload (no fabricated metrics)',
        ],
        snippet: `# AI-Powered Dyslexia Screening System

## Architecture
React + Vite (WebGazer gaze capture in CameraTracker.tsx)
  → Express API (:5000) /api/dyslexia/analyze, /api/dyslexia/sessions
  → FastAPI ML Service (:8000) /save-data, /list-results, /result/{file}, /my-result/{session_id}
  → process_gaze.py (13 leak-free ocular-motor features)
  → GradientBoostingClassifier (120 trees, lr=0.08) + transparent hard rules
  → PostgreSQL + local session/result storage

## Model Choice & Integrity
- Chose Gradient Boosting over deeper models (e.g., CNNs) to avoid overfitting
  on small tabular eye-tracking datasets.
- accuracy and errors_count excluded from ML inputs to prevent label leakage;
  applied only via transparent safety-net hard rules.
- Evaluation harness committed in src/evaluate.py (hold-out + grouped CV).
- Trained on synthetic 1,500-row dataset; clinical ETDD70 dataset not yet
  present in this repo (no clinical metrics reported until added).

## Security & Reliability
- X-Admin-Token header auth + ADMIN_TOKEN env var (fail-closed)
- Env-based CORS_ORIGINS allowlist across Express and FastAPI
- Fail-closed PostgreSQL config (no hardcoded credentials)
- Async event loop protected via run_in_executor for DB writes

Repository: https://github.com/Krutika9021/Dyslexia`,
      },
    ],
  },
  {
    id: 'cpp-tcp-server',
    folderName: 'cpp-tcp-server',
    title: 'C++ TCP Server',
    date: 'GitHub Repo',
    category: 'Flagship',
    repoUrl: 'https://github.com/Krutika9021/cpp-tcp-server',
    techStack: 'C++ · TCP Networking',
    overview:
      'Systems programming repository implementing a TCP server in C++. View the live README, commit date, stars, and language breakdown directly in the All GitHub Repos tab.',
    highlights: [
      'Direct repository link: github.com/Krutika9021/cpp-tcp-server',
      'Live README and metadata available in the All GitHub Repos tab',
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'Live repository metadata synced from GitHub',
        highlights: [
          'C++ TCP networking project',
          'Open All GitHub Repos tab to view the full live README.md',
        ],
        snippet: `# C++ TCP Server

Repository: https://github.com/Krutika9021/cpp-tcp-server

Switch to the "All GitHub Repos" tab in Code Explorer to load the
live README.md, commit timestamp, stars, and language directly from GitHub.`,
      },
    ],
  },
  {
    id: 'weather',
    folderName: 'Wheather-App',
    title: 'Weather App',
    date: 'Dec 2022',
    category: 'Earlier Build',
    repoUrl: 'https://github.com/Krutika9021/Wheather-App',
    techStack: 'JavaScript · Vue 2 · Axios · REST Weather API',
    overview:
      'An early diploma-era frontend project fetching live weather forecasts by city using Axios and Vue 2.',
    highlights: [
      'City-based weather search powered by external REST API requests via Axios',
      'Lightweight component layout built in Vue 2 during diploma studies',
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'Diploma-era JavaScript/Vue 2 weather lookup utility',
        highlights: ['Vue 2 + Axios REST client'],
        snippet: `# Weather App (Dec 2022)

A simple weather lookup web app built with Vue 2 and Axios.
Repository: https://github.com/Krutika9021/Wheather-App`,
      },
    ],
  },
  {
    id: 'whatsapp',
    folderName: 'WhatsApp_Automator',
    title: 'WhatsApp Automator',
    date: 'Apr 2023',
    category: 'Earlier Build',
    repoUrl: 'https://github.com/Krutika9021/WhatsApp_Automator',
    techStack: 'Python · Selenium',
    overview:
      'An automation script written in Python and Selenium to schedule and send repetitive WhatsApp Web messages.',
    highlights: [
      'Browser automation built with Python Selenium',
      'Explored DOM element waits and session handling during diploma coursework',
    ],
    files: [
      {
        id: 'readme',
        name: 'README.md',
        language: 'Markdown',
        summary: 'Python Selenium message automation experiment',
        highlights: ['Python + Selenium WebDriver automation'],
        snippet: `# WhatsApp Automator (Apr 2023)

Python script using Selenium to automate WhatsApp Web message sending.
Repository: https://github.com/Krutika9021/WhatsApp_Automator`,
      },
    ],
  },
];

export const INITIAL_TRASH_ITEMS: TrashItem[] = [];

export const INITIAL_TODOS: TodoItem[] = [];

export interface VirtualDir {
  [entry: string]: string; // value is content preview for `cat`, or '__DIR__'
}

export function buildTerminalDirs(resumeData: ResumeData): Record<string, VirtualDir> {
  return {
    '~': {
      'about.txt':
        `${resumeData.name} — Software Engineer (B.E. IT, CGPA 9.21 / 10)\nLocation: ${resumeData.location}\nEmail: ${resumeData.email}\nGitHub: ${resumeData.githubUrl}\nLinkedIn: ${resumeData.linkedinUrl}${resumeData.portfolioUrl ? `\nPortfolio: ${resumeData.portfolioUrl}` : ''}\n\n${resumeData.summary}`,
      'resume.txt':
        `Use "resume" to open Krutika_Salve_Resume.pdf (1-page printable PDF & LaTeX source).`,
      projects: '__DIR__',
      experience: '__DIR__',
      skills: '__DIR__',
      education: '__DIR__',
      certifications: '__DIR__',
    },
    '~/projects': {
      ...Object.fromEntries(
        PROJECT_EXPLORER_REPOS.map((repo) => [
          `${repo.folderName}.md`,
          `${repo.title} (${repo.date})\nTech: ${repo.techStack}\n${repo.repoUrl ? `Repo: ${repo.repoUrl}\n` : ''}\n${repo.overview}\n\nHighlights:\n${repo.highlights.map((h) => `  - ${h}`).join('\n')}`,
        ])
      ),
      ...Object.fromEntries(
        resumeData.projects.map((p) => [
          `resume-${p.id}.txt`,
          `${p.name} (${p.date})\nTech: ${p.tech}\n${p.linkUrl ? `Repo: ${p.linkUrl}\n` : ''}\n${p.bullets.map((b) => `  - ${b}`).join('\n')}`,
        ])
      ),
    },
    '~/experience': Object.fromEntries(
      resumeData.experience.map((exp) => [
        `${exp.id}.txt`,
        `${exp.role} | ${exp.company} (${exp.location})\n${exp.dates}\n\n${exp.bullets.map((b) => `  - ${b}`).join('\n')}`,
      ])
    ),
    '~/skills': Object.fromEntries(
      resumeData.skills.map((sg) => [
        `${sg.id}.txt`,
        `${sg.label}:\n  ${sg.items}`,
      ])
    ),
    '~/education': Object.fromEntries(
      resumeData.education.map((edu) => [
        `${edu.id}.txt`,
        `${edu.degree}${edu.gpa ? ` (${edu.gpa})` : ''}\n${edu.institution}\n${edu.dates}${edu.coursework ? `\nCoursework: ${edu.coursework}` : ''}${edu.honors ? `\nHonors: ${edu.honors}` : ''}`,
      ])
    ),
    '~/certifications': {
      'certifications.txt': resumeData.certifications
        .map((c) => `- ${c.name}${c.url ? `\n  ${c.url}` : ''}`)
        .join('\n'),
    },
  };
}

export const INTELLIAS_BENCHMARKS = [
  {
    dataset: 'Berlin OSM (Regression)',
    nodes: '364,972',
    edges: '390,915',
    buildTime: '~6-7s',
    queryLatency: '9.2 km & 31.1 km identical',
  },
  {
    dataset: 'Overture Maps vs. OSM',
    nodes: '130,641',
    edges: '128,513',
    buildTime: '~11s vs. ~17s OSM',
    queryLatency: '131 ms vs. 129 ms',
  },
];
