export interface SkillGroup {
  id: string;
  label: string;
  items: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  linkLabel?: string;
  linkUrl?: string;
  tech: string;
  date: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  gpa: string;
  institution: string;
  dates: string;
  coursework?: string;
  honors?: string;
}

export interface CertificationItem {
  name: string;
  url?: string;
}

export interface ResumeData {
  name: string;
  phone: string;
  email: string;
  githubDisplay: string;
  githubUrl: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  portfolioDisplay?: string;
  portfolioUrl?: string;
  location: string;
  summary: string;
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  achievements: string[];
  certifications: CertificationItem[];
  showStandaloneAchievements?: boolean;
}

export interface VerificationToggle {
  id: string;
  label: string;
  detail: string;
  category: 'keyword' | 'skill-align' | 'context';
  defaultEnabled: boolean;
}

export interface ChangeEntry {
  id: string;
  section: string;
  title: string;
  before: string;
  after: string;
  reason: string;
}

export const ORIGINAL_RESUME: ResumeData = {
  name: 'Krutika Salve',
  phone: '+91-9021640696',
  email: 'krutikasalve24@gmail.com',
  githubDisplay: 'GitHub',
  githubUrl: 'https://github.com/Krutika9021',
  linkedinDisplay: 'LinkedIn',
  linkedinUrl: 'https://linkedin.com/in/krutika-salve-590844233',
  location: 'Pune, India',
  summary:
    'Software engineer (B.E. IT, CGPA 9.21) with hands-on experience in designing, coding, debugging, automated testing and source control for backend and integration software. Built Java and Python services that connect APIs, databases and data feeds, with JUnit, Mockito and Testcontainers tests, Docker containers and GitHub Actions CI. Works to specifications and acceptance criteria, follows coding standards and code review, and has solid C/C++ and Linux fundamentals.',
  skills: [
    {
      id: 'languages',
      label: 'Languages',
      items: 'Java, Python, C, C++, SQL, PL/SQL',
    },
    {
      id: 'backend',
      label: 'Backend & APIs',
      items: 'Spring Boot, Spring Security, Spring Cloud Gateway, Spring Data JPA, REST APIs, Microservices, Kafka, Redis, JWT, FastAPI, React (basics)',
    },
    {
      id: 'testing',
      label: 'Testing & Quality',
      items: 'JUnit, Mockito, MockMvc, Testcontainers, Vitest, pytest, code review, root-cause analysis, secure coding (authentication, authorization, tenant isolation)',
    },
    {
      id: 'databases',
      label: 'Databases',
      items: 'PostgreSQL, MySQL, Oracle (SQL, PL/SQL), MongoDB, DuckDB; query optimization',
    },
    {
      id: 'devops',
      label: 'DevOps & Cloud',
      items: 'Git, GitHub Actions, Jenkins, GitLab CI/CD, Docker, Kubernetes, Terraform, Azure, AWS (basics), Linux, Prometheus, Grafana',
    },
    {
      id: 'practices',
      label: 'Practices & Other',
      items: 'Agile/Scrum, CI/CD, unit and integration testing, technical documentation, Postman, Databricks, PySpark, RAG; Claude Code, Cursor',
    },
  ],
  experience: [
    {
      id: 'intellias',
      role: 'Software Engineering Trainee',
      company: 'Intellias Global',
      location: 'Hybrid, Pune',
      dates: 'Dec 2025 – May 2026',
      bullets: [
        'Extended the open-source GraphHopper routing engine (Java) to run on Overture Maps data (Parquet/GeoJSON, DuckDB) without modifying its core: refactored the OSM reader behind a DataReader interface, built the road-segment and access-restriction model, and wrote car, bus, bike, foot and maxdimension parsers.',
        'Authored 30 pull requests, including GeoParquet parsing, graph-construction integration tests and refactors that replaced duplicated logic with shared code; validated zero regression on OSM routing (identical routes and graph).',
        'Wrote JUnit/Mockito tests for every new class and reviewed 30+ pull requests in sprint-based peer code review.',
      ],
    },
    {
      id: 'inorg',
      role: 'Software Trainee',
      company: 'Inorg Global',
      location: 'Remote, Part-time',
      dates: 'Jan 2026 – Apr 2026',
      bullets: [
        'Built a retail sales Lakehouse on Databricks (Unity Catalog, Bronze/Silver/Gold) with reusable PySpark ingestion into Delta tables and Databricks Jobs for automation.',
        'Processed 200K sales records with data-quality checks, a rejected-records table, window-function deduplication and Delta MERGE INTO upserts; modeled a star schema and built 6 Gold tables feeding a Power BI dashboard.',
      ],
    },
    {
      id: 'wisdom',
      role: 'DevOps Intern',
      company: 'Wisdom Sprouts IT Hub',
      location: 'Pune',
      dates: 'Dec 2024 – Feb 2025',
      bullets: [
        'Built CI/CD pipelines (Jenkins, GitHub Actions, GitLab CI) for a Python/Flask service, reducing manual deployment effort by ~40% via Python/Bash scripts.',
        'Provisioned Azure infrastructure with Terraform; deployed containers with Docker and Kubernetes; set up Prometheus and Grafana monitoring.',
      ],
    },
    {
      id: 'mindlabz',
      role: 'Software Engineer Intern',
      company: 'Mindlabz Software Solutions',
      location: 'Pune',
      dates: 'Jul 2022 – Sep 2022',
      bullets: [
        'Developed a Hotel Management System in Advanced Java with JDBC and MySQL; optimized SQL queries and indexing to improve response time by ~20%.',
        'Resolved customer-reported defects via root-cause analysis; set up a GitHub Actions CI/CD pipeline.',
      ],
    },
  ],
  projects: [
    {
      id: 'taskflow',
      name: 'TaskFlow – Multi-Tenant Microservices Platform',
      linkLabel: 'GitHub',
      linkUrl: 'https://github.com/Krutika9021/taskflow-microservices',
      tech: 'Java 21, Spring Boot, Spring Security, PostgreSQL, Kafka, Redis, React, Docker',
      date: 'Oct 2026',
      bullets: [
        'Built 4 Spring Boot services (auth, task, notification, API gateway) with JWT validated at the gateway, tenant isolation enforced in the repository layer (cross-tenant access returns 404), Flyway-managed PostgreSQL databases, Kafka events published after commit, and tenant-scoped Redis caching.',
        'Wrote 25+ JUnit/Mockito/MockMvc tests plus Testcontainers integration tests (JWT validation, cross-tenant access, role checks, cache isolation); GitHub Actions runs them and a Docker Compose smoke test on every push.',
      ],
    },
    {
      id: 'rag',
      name: 'RAG Docs Assistant',
      linkLabel: 'GitHub',
      linkUrl: 'https://github.com/Krutika9021/rag-docs-assistant',
      tech: 'Python, FastAPI, Docker, GitHub Actions',
      date: 'Sep 2026',
      bullets: [
        'Built a Retrieval-Augmented Generation service that chunks documents, embeds them, retrieves top-k chunks by cosine similarity and returns cited answers; includes 13 pytest tests, a Dockerfile and CI.',
      ],
    },
    {
      id: 'dyslexia',
      name: 'Dyslexia Detection System',
      tech: 'Python, FastAPI, scikit-learn, XGBoost, CNN, MediaPipe',
      date: 'Jan 2026',
      bullets: [
        'Built a dyslexia screening system with a FastAPI backend that tracks eye movements in timed reading tests and scores risk as Low, Medium or High with a fusion model.',
      ],
    },
  ],
  education: [
    {
      id: 'be',
      degree: 'B.E., Information Technology',
      gpa: 'CGPA: 9.21 / 10',
      institution: 'International Institute of Information Technology (I²IT), Pune',
      dates: '2023 – 2026',
    },
  ],
  achievements: [
    'Top 20 finalist, Hackquinox hackathon | Solved 500+ problems on LeetCode and GeeksforGeeks',
  ],
  certifications: [
    { name: 'Microsoft Azure DP-900 (2026)' },
    { name: 'OPSWAT Email Security Associate (2025)' },
    { name: 'Palo Alto Networks Cybersecurity Virtual Internship (2024)' },
    { name: 'HackerRank SQL Basic and Intermediate (2024)' },
    { name: 'AICTE Eduskills AI-ML Virtual Internship (2024)' },
  ],
  showStandaloneAchievements: true,
};

export const ATS_EDITED_RESUME: ResumeData = {
  name: 'Krutika Salve',
  phone: '+91-9021640696',
  email: 'krutikasalve24@gmail.com',
  githubDisplay: 'github.com/Krutika9021',
  githubUrl: 'https://github.com/Krutika9021',
  linkedinDisplay: 'linkedin.com/in/krutika-salve',
  linkedinUrl: 'https://www.linkedin.com/in/krutika-salve',
  portfolioDisplay: 'Portfolio',
  portfolioUrl: 'https://portfolio-sandy-phi-89.vercel.app/',
  location: 'Pune, India',
  summary:
    'Software Engineer (B.E. IT, CGPA 9.21) with hands-on experience across the SDLC in designing, coding, debugging, automated testing, and version control for backend and event-driven integration software. Built Java and Python microservices connecting REST APIs, relational databases, and ETL data pipelines with JUnit, Mockito, and Testcontainers, Docker, and CI/CD. Strong grounding in Data Structures & Algorithms (500+ problems solved), Object-Oriented Programming (OOP), C/C++, and Linux.',
  skills: [
    {
      id: 'languages',
      label: 'Languages',
      items: 'Java (Java 21), Python, JavaScript, SQL, PL/SQL, C, C++, Bash / Shell Scripting',
    },
    {
      id: 'backend',
      label: 'Backend & APIs',
      items: 'Spring Boot, Spring Security, Spring Cloud Gateway, Spring Data JPA, Hibernate, Maven, JDBC, FastAPI, Flask, REST APIs, OpenAPI / Swagger, Microservices, Event-Driven Architecture, Apache Kafka, Redis, JWT, RBAC',
    },
    {
      id: 'testing',
      label: 'Testing & Quality',
      items: 'JUnit, Mockito, MockMvc, Testcontainers, pytest, Unit, Integration & Regression Testing, Code Review, Root-Cause Analysis, Secure Coding (Authentication, Authorization, Tenant Isolation)',
    },
    {
      id: 'databases',
      label: 'Databases & Data',
      items: 'PostgreSQL, MySQL, Oracle (SQL, PL/SQL), MongoDB, DuckDB, Flyway, Query Optimization, ETL / ELT Data Pipelines, Data Modeling (Star Schema), Databricks, PySpark, Delta Lake, Power BI',
    },
    {
      id: 'devops',
      label: 'DevOps & Cloud',
      items: 'Git, GitHub Actions, Jenkins, GitLab CI/CD, Docker, Docker Compose, Kubernetes, Terraform, Infrastructure as Code (IaC), Azure, Linux, Prometheus, Grafana',
    },
    {
      id: 'practices',
      label: 'CS & Practices',
      items: 'Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), SOLID Principles, Agile/Scrum, SDLC, Version Control, Technical Documentation, Postman, RAG, GeoParquet / Parquet, GeoJSON',
    },
    {
      id: 'familiar',
      label: 'Also Familiar With',
      items: 'React (basics), AWS (basics)',
    },
  ],
  experience: [
    {
      id: 'intellias',
      role: 'Software Engineering Trainee',
      company: 'Intellias Global',
      location: 'Hybrid, Pune · Full-time',
      dates: 'Dec 2025 - May 2026',
      bullets: [
        'Extended the open-source GraphHopper routing engine (Java) to ingest Overture Maps data (Parquet/GeoJSON, DuckDB) without modifying core code: refactored the OSM reader behind a DataReader interface using OOP abstraction, built road-segment and access-restriction models, and wrote car, bus, bike, foot, and max-dimension parsers.',
        'Authored 30 pull requests covering GeoParquet parsing, graph-construction integration tests, and shared refactors; validated zero regression on OSM routing (Berlin graph: 364,972 nodes, 390,915 edges, ~6-7s build time; 9.2 km and 31.1 km routes identical).',
        'Benchmarked Overture routing graphs (130,641 nodes, 128,513 edges, ~11s build vs. ~17s for OSM) with comparable query latency (131 ms vs. 129 ms); wrote JUnit/Mockito unit tests for every new class and reviewed 30+ PRs in Agile peer code review.',
      ],
    },
    {
      id: 'inorg',
      role: 'Software Trainee',
      company: 'Inorg Global',
      location: 'Remote, Part-time · concurrent with Intellias',
      dates: 'Jan 2026 - Apr 2026',
      bullets: [
        'Built an automated retail sales Lakehouse and ETL pipeline on Databricks (Unity Catalog, Bronze/Silver/Gold) with reusable PySpark ingestion into Delta tables and scheduled Databricks Jobs.',
        'Processed 200K sales records with data-quality checks, rejected-records quarantine table, window-function deduplication, and Delta MERGE INTO upserts; implemented star-schema data modeling with 6 Gold tables feeding a Power BI dashboard.',
      ],
    },
    {
      id: 'wisdom',
      role: 'DevOps Intern',
      company: 'Wisdom Sprouts IT Hub',
      location: 'Pune',
      dates: 'Dec 2024 - Feb 2025',
      bullets: [
        'Built CI/CD pipelines (Jenkins, GitHub Actions, GitLab CI) for a Python/Flask REST service, reducing manual deployment effort by ~40% through Python and Bash shell scripting.',
        'Provisioned Azure Infrastructure as Code (IaC) with Terraform; deployed containerized services using Docker and Kubernetes with Prometheus and Grafana observability dashboards.',
      ],
    },
    {
      id: 'mindlabz',
      role: 'Software Engineer Intern',
      company: 'Mindlabz Software Solutions',
      location: 'Pune · Diploma Internship',
      dates: 'Jul 2022 - Sep 2022',
      bullets: [
        'Developed a Hotel Management System in Java with JDBC and MySQL; performed SQL query optimization and indexing to improve response time by ~20%.',
        'Resolved customer-reported defects through root-cause analysis and configured a GitHub Actions CI/CD pipeline.',
      ],
    },
  ],
  projects: [
    {
      id: 'taskflow',
      name: 'TaskFlow - Multi-Tenant Microservices Platform',
      linkLabel: 'github.com/Krutika9021/taskflow-microservices',
      linkUrl: 'https://github.com/Krutika9021/taskflow-microservices',
      tech: 'Java 21, Spring Boot, Spring Security, Spring Cloud Gateway, PostgreSQL, Kafka, Redis, Prometheus, Grafana, Docker, React',
      date: 'Oct 2026',
      bullets: [
        'Built an event-driven architecture of 4 Spring Boot microservices (auth, task, notification, API gateway) with JWT + RBAC, fixed-window rate limiting (429 + Retry-After), repository-layer tenant isolation (cross-tenant access returns 404), Flyway PostgreSQL migrations, post-commit Kafka events, tenant-scoped Redis caching, and Prometheus/Grafana monitoring.',
        'Wrote 42 automated Java tests (JUnit 5, Mockito, MockMvc, Testcontainers across 13 test classes) plus 5 React/Vitest tests covering JWT/OPTIONS preflight, rate limiting, Kafka events, cross-tenant isolation, RBAC, and Redis failover; automated CI + Docker Compose smoke test in GitHub Actions.',
      ],
    },
    {
      id: 'rag',
      name: 'RAG Docs Assistant',
      linkLabel: 'github.com/Krutika9021/rag-docs-assistant',
      linkUrl: 'https://github.com/Krutika9021/rag-docs-assistant',
      tech: 'Python, FastAPI, scikit-learn (TF-IDF), NumPy, Docker, GitHub Actions, pytest',
      date: 'Sep 2026',
      bullets: [
        'Built a Retrieval-Augmented Generation (RAG) REST API (/ask, /ingest/text, /reindex, /health) with TF-IDF retrieval (optional sentence-transformers embeddings), L2-normalized NumPy cosine similarity search, and cited answers via LLM or an offline extractive fallback.',
        'Added 13 automated pytest tests (chunking, retrieval, API routes); containerized with non-root Python 3.12 Docker image and healthcheck, verified via GitHub Actions CI (pytest + Docker build on main/PRs).',
      ],
    },
    {
      id: 'dyslexia',
      name: 'Dyslexia Detection System',
      linkLabel: 'github.com/Krutika9021/Dyslexia',
      linkUrl: 'https://github.com/Krutika9021/Dyslexia',
      tech: 'Python, FastAPI, scikit-learn, Gradient Boosting, React, Express, PostgreSQL, WebGazer',
      date: 'Jan 2026',
      bullets: [
        'Built a multi-service screening platform (React + WebGazer gaze capture -> Express API -> FastAPI ML service -> PostgreSQL) with async DB offloading (run_in_executor), X-Admin-Token authentication, and env-based CORS allowlists.',
        'Engineered an ocular-motor feature pipeline (13 leak-free features: fixations, saccades, regressions, scanpath entropy, reading speed) feeding a scikit-learn Gradient Boosting Classifier (120 trees) with transparent rule-based fallbacks and grouped-CV evaluation (src/evaluate.py).',
      ],
    },
  ],
  education: [
    {
      id: 'be',
      degree: 'B.E., Information Technology',
      gpa: 'CGPA: 9.21 / 10',
      institution: 'International Institute of Information Technology (I2IT), Pune',
      dates: '2023 - 2026',
      coursework: 'Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks',
      honors: 'Solved 500+ DSA problems (LeetCode, GeeksforGeeks) · Top 20 finalist, Hackquinox hackathon',
    },
    {
      id: 'diploma',
      degree: 'Diploma, Information Technology',
      gpa: '83%',
      institution: 'Government Polytechnic, Pune',
      dates: '2020 - 2023',
    },
  ],
  achievements: [
    'Solved 500+ Data Structures & Algorithms problems on LeetCode and GeeksforGeeks | Top 20 finalist, Hackquinox hackathon',
  ],
  certifications: [
    {
      name: 'Microsoft Azure Data Fundamentals (DP-900) - Microsoft (2026)',
      url: 'https://learn.microsoft.com/en-us/users/krutikasalve-2150/credentials/25210bc2f5c48aa3',
    },
    {
      name: 'Cybersecurity Virtual Internship - Palo Alto Networks / AICTE-EduSkills (Jan-Mar 2025)',
      url: 'https://drive.google.com/file/d/1eKaL3Rlk3Bg8cz1TrmhudEDBqYaeTo37/view?usp=sharing',
    },
    {
      name: 'AI-ML Virtual Internship - Google for Developers / AICTE-EduSkills (Oct-Dec 2024)',
      url: 'https://drive.google.com/file/d/1uV1RoKr1nAVGCwcTDNv7B3OmeH4y-DpY/view?usp=sharing',
    },
  ],
  showStandaloneAchievements: false,
};

export const AUTO_APPLIED_CHANGES: ChangeEntry[] = [
  {
    id: 'intellias-benchmarks',
    section: 'Experience',
    title: 'Added real Intellias graph & latency benchmarks',
    before: 'Generic "identical routes and graph" with no scale or runtime metrics',
    after: 'Berlin OSM regression (364,972 nodes, 390,915 edges, ~6-7s build; 9.2 km & 31.1 km identical) + Overture (130,641 nodes, 128,513 edges, ~11s vs ~17s build; 131 ms vs 129 ms latency)',
    reason: 'Taken directly from your MobilityMinds Demo presentation — concrete engineering proof.',
  },
  {
    id: 'education-diploma',
    section: 'Education',
    title: 'Added Diploma & confirmed CS coursework',
    before: 'Only B.E. IT (2023-2026); OS/DBMS/CN missing',
    after: 'Added Relevant Coursework (DSA, OS, DBMS, Computer Networks) + Diploma, Government Polytechnic, Pune (2020-2023)',
    reason: 'Closes the last core CS keyword gap and fully explains your 2022 Mindlabz internship timeline.',
  },
  {
    id: 'overlap-flag',
    section: 'Experience',
    title: 'Clarified full-time vs. concurrent part-time roles',
    before: 'Intellias (Hybrid, Pune) and Inorg (Remote, Part-time) overlapped without explicit framing',
    after: 'Intellias (Hybrid, Pune · Full-time) and Inorg (Remote, Part-time · concurrent with Intellias)',
    reason: 'Eliminates any ambiguity around the 4-month Jan-Apr 2026 overlap.',
  },
  {
    id: 'confirmed-skills',
    section: 'Technical Skills',
    title: 'Applied confirmed stack updates & dropped Vitest',
    before: 'Missing Maven, Hibernate, OpenAPI/Swagger, SOLID, JavaScript; listed Vitest & inline (basics)',
    after: 'Added Maven, Hibernate, OpenAPI / Swagger, SOLID Principles, JavaScript; dropped Vitest; moved React (basics) & AWS (basics) to "Also Familiar With"',
    reason: 'Reflects your exact verified skills and keeps core backend/DevOps lines strong.',
  },
  {
    id: 'rag-details',
    section: 'Projects',
    title: 'Added exact RAG stack & offline fallback detail',
    before: 'Generic "embeds them, retrieves top-k chunks"',
    after: 'sentence-transformers embeddings, NumPy-based cosine similarity search, LLM with offline fallback mode + 13 pytest tests, Docker, GitHub Actions CI',
    reason: 'Replaces vague wording with concrete, searchable technical architecture.',
  },
  {
    id: 'verified-links',
    section: 'Links & Certifications',
    title: 'Cleaned up certifications & updated verified issuers/dates',
    before: 'OPSWAT (expired Dec 2025); Palo Alto listed as 2024; generic AI-ML label',
    after: 'Removed OPSWAT; linked Azure DP-900; Palo Alto (Jan-Mar 2025); Google for Developers AI-ML (Oct-Dec 2024); Dyslexia GitHub repo',
    reason: 'Matches your exact attached certificates with zero ref ID clutter.',
  },
  {
    id: 'folded-achievements',
    section: 'Structure',
    title: 'Folded thin Achievements section into Education Honors',
    before: 'Standalone 2-line Achievements section at the bottom; 1-bullet RAG & Dyslexia entries',
    after: 'Honors line under B.E. IT + expanded 2-bullet breakdowns for RAG Docs and Dyslexia projects',
    reason: 'Reclaims bottom vertical space for fuller engineering detail on 1 single page.',
  },
];

export const OPTIONAL_VERIFIED_ADDITIONS: VerificationToggle[] = [
  {
    id: 'drop-familiar',
    label: 'Drop "Also Familiar With" line entirely',
    detail: 'Removes React (basics) and AWS (basics) completely for pure backend / Java SWE JDs.',
    category: 'skill-align',
    defaultEnabled: false,
  },
  {
    id: 'show-achievements',
    label: 'Show standalone Achievements section',
    detail: 'Restores Achievements as its own heading at the bottom instead of folding it under Education.',
    category: 'context',
    defaultEnabled: false,
  },
  {
    id: 'gradle',
    label: 'Gradle',
    detail: 'Enable if you also used Gradle in addition to Maven.',
    category: 'keyword',
    defaultEnabled: false,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    detail: 'Enable if you have hands-on experience with TypeScript alongside JavaScript.',
    category: 'keyword',
    defaultEnabled: false,
  },
  {
    id: 'design-patterns',
    label: 'Design Patterns',
    detail: 'Enable if comfortable discussing interface/factory/strategy patterns in interviews.',
    category: 'keyword',
    defaultEnabled: false,
  },
  {
    id: 'add-lld',
    label: 'Add System Design (LLD) to coursework',
    detail: 'OS, DBMS, Computer Networks, and DSA are already included. Enable only if you want System Design (LLD) added too.',
    category: 'context',
    defaultEnabled: false,
  },
  {
    id: 'include-ai-tools',
    label: 'Include AI coding tools (Claude Code, Cursor)',
    detail: 'Trimmed from the default to focus on core SWE stack. Enable when applying to AI-first engineering teams.',
    category: 'skill-align',
    defaultEnabled: false,
  },
];

export interface ResumeExtras {
  mindlabzContext: string;
  dyslexiaMetric: string;
  dyslexiaUrl: string;
  ragStack: string;
  portfolioUrl: string;
  certUrls: Record<number, string>;
}

export function applyVerificationToggles(
  base: ResumeData,
  enabledIds: Record<string, boolean>,
  extras: ResumeExtras
): ResumeData {
  const data: ResumeData = JSON.parse(JSON.stringify(base));

  const appendToSkill = (id: string, addition: string) => {
    const group = data.skills.find((s) => s.id === id);
    if (!group) return;
    const exists = group.items.toLowerCase().includes(addition.toLowerCase().split(' ')[0]);
    if (!exists) {
      group.items = `${group.items}, ${addition}`;
    }
  };

  if (enabledIds['drop-familiar']) {
    data.skills = data.skills.filter((s) => s.id !== 'familiar');
  }
  if (enabledIds['show-achievements']) {
    data.showStandaloneAchievements = true;
    if (data.education[0]) {
      data.education[0].honors = '';
    }
  } else {
    data.showStandaloneAchievements = false;
  }
  if (enabledIds['gradle']) {
    appendToSkill('backend', 'Gradle');
  }
  if (enabledIds['typescript']) {
    appendToSkill('languages', 'TypeScript');
  }
  if (enabledIds['design-patterns']) {
    appendToSkill('practices', 'Design Patterns');
  }
  if (enabledIds['add-lld'] && data.education[0]) {
    const cw = data.education[0].coursework || '';
    if (!cw.toLowerCase().includes('system design')) {
      data.education[0].coursework = cw ? `${cw}, System Design (LLD)` : 'System Design (LLD)';
    }
  }
  if (enabledIds['include-ai-tools']) {
    appendToSkill('practices', 'Claude Code, Cursor');
  }

  // Portfolio URL
  if (extras.portfolioUrl.trim()) {
    const clean = extras.portfolioUrl.trim().replace(/^https?:\/\//, '');
    data.portfolioDisplay = clean;
    data.portfolioUrl = `https://${clean}`;
  }

  // Certification URLs
  data.certifications = data.certifications.map((cert, idx) => {
    const override = extras.certUrls?.[idx]?.trim();
    if (override) {
      return { ...cert, url: override.startsWith('http') ? override : `https://${override}` };
    }
    return cert;
  });

  // User-provided honest context fields
  if (extras.mindlabzContext.trim()) {
    const ml = data.experience.find((e) => e.id === 'mindlabz');
    if (ml) {
      ml.location = `Pune · ${extras.mindlabzContext.trim()}`;
    }
  }
  if (extras.dyslexiaMetric.trim()) {
    const dx = data.projects.find((p) => p.id === 'dyslexia');
    if (dx && dx.bullets.length > 0) {
      const last = dx.bullets.length - 1;
      dx.bullets[last] = `${dx.bullets[last].replace(/\.$/, '')}; ${extras.dyslexiaMetric.trim().replace(/\.$/, '')}.`;
    }
  }
  if (extras.dyslexiaUrl.trim()) {
    const dx = data.projects.find((p) => p.id === 'dyslexia');
    if (dx) {
      const cleanUrl = extras.dyslexiaUrl.trim().replace(/^https?:\/\//, '');
      dx.linkLabel = cleanUrl;
      dx.linkUrl = `https://${cleanUrl}`;
    }
  }
  if (extras.ragStack.trim()) {
    const rag = data.projects.find((p) => p.id === 'rag');
    if (rag && rag.bullets[0]) {
      rag.bullets[0] = rag.bullets[0].replace(
        'generates vector embeddings,',
        `generates embeddings (${extras.ragStack.trim()}),`
      );
    }
  }

  return data;
}
