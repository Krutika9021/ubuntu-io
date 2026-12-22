import { ResumeData } from '../data/resumeData';

export interface KeywordCheckItem {
  keyword: string;
  found: boolean;
  patterns: string[];
}

export interface KeywordBucket {
  name: string;
  items: KeywordCheckItem[];
  matched: number;
  total: number;
}

export interface ParseabilityCheck {
  label: string;
  passed: boolean;
  note: string;
}

export interface AtsReport {
  score: number;
  buckets: KeywordBucket[];
  parseability: ParseabilityCheck[];
  matchedKeywords: number;
  totalKeywords: number;
  parseabilityPassed: number;
  parseabilityTotal: number;
}

const KEYWORD_GROUPS: { name: string; entries: { keyword: string; patterns: string[] }[] }[] = [
  {
    name: 'Core CS & SWE',
    entries: [
      { keyword: 'Data Structures & Algorithms', patterns: ['data structures', 'dsa'] },
      { keyword: 'Object-Oriented Programming', patterns: ['object-oriented', 'oop'] },
      { keyword: 'SDLC', patterns: ['sdlc', 'software development life cycle'] },
      { keyword: 'Version Control', patterns: ['version control'] },
      { keyword: 'Agile / Scrum', patterns: ['agile', 'scrum'] },
      { keyword: 'SOLID / Design Patterns', patterns: ['solid principles', 'design patterns'] },
      { keyword: 'System Design / OS / DBMS', patterns: ['system design', 'operating systems', 'dbms'] },
    ],
  },
  {
    name: 'Backend & APIs',
    entries: [
      { keyword: 'Java', patterns: ['java'] },
      { keyword: 'Python', patterns: ['python'] },
      { keyword: 'Spring Boot', patterns: ['spring boot'] },
      { keyword: 'REST APIs', patterns: ['rest api', 'rest apis', 'rest service'] },
      { keyword: 'Microservices', patterns: ['microservices', 'microservice'] },
      { keyword: 'Event-Driven Architecture', patterns: ['event-driven'] },
      { keyword: 'Kafka', patterns: ['kafka'] },
      { keyword: 'Redis', patterns: ['redis'] },
      { keyword: 'RBAC', patterns: ['rbac'] },
      { keyword: 'Flask & JDBC', patterns: ['flask', 'jdbc'] },
      { keyword: 'Maven / Gradle', patterns: ['maven', 'gradle'] },
      { keyword: 'Hibernate', patterns: ['hibernate'] },
      { keyword: 'OpenAPI / Swagger', patterns: ['openapi', 'swagger'] },
    ],
  },
  {
    name: 'Data, Build & Cloud',
    entries: [
      { keyword: 'SQL & PostgreSQL', patterns: ['postgresql'] },
      { keyword: 'Flyway', patterns: ['flyway'] },
      { keyword: 'ETL / Data Pipelines', patterns: ['etl', 'data pipeline'] },
      { keyword: 'Data Modeling', patterns: ['data modeling', 'star schema'] },
      { keyword: 'Docker & Kubernetes', patterns: ['docker', 'kubernetes'] },
      { keyword: 'CI/CD', patterns: ['ci/cd', 'github actions', 'jenkins', 'gitlab ci'] },
      { keyword: 'Infrastructure as Code (IaC)', patterns: ['iac', 'infrastructure as code'] },
      { keyword: 'Bash / Shell Scripting', patterns: ['bash', 'shell scripting'] },
      { keyword: 'JavaScript / TypeScript', patterns: ['javascript', 'typescript'] },
    ],
  },
  {
    name: 'Testing & Quality',
    entries: [
      { keyword: 'JUnit / Mockito / Testcontainers', patterns: ['junit', 'mockito', 'testcontainers'] },
      { keyword: 'pytest', patterns: ['pytest'] },
      { keyword: 'Regression Testing', patterns: ['regression testing', 'regression'] },
      { keyword: 'Code Review', patterns: ['code review'] },
      { keyword: 'Root-Cause Analysis', patterns: ['root-cause analysis', 'root cause'] },
      { keyword: 'Observability / Monitoring', patterns: ['observability', 'prometheus', 'grafana'] },
    ],
  },
];

export function flattenResumeText(data: ResumeData): string {
  const parts: string[] = [
    data.name,
    data.phone,
    data.email,
    data.githubDisplay,
    data.linkedinDisplay,
    data.portfolioDisplay || '',
    data.location,
    data.summary,
    ...data.skills.flatMap((s) => [s.label, s.items]),
    ...data.experience.flatMap((e) => [e.role, e.company, e.location, e.dates, ...e.bullets]),
    ...data.projects.flatMap((p) => [p.name, p.linkLabel || '', p.tech, p.date, ...p.bullets]),
    ...data.education.flatMap((ed) => [
      ed.degree,
      ed.gpa,
      ed.institution,
      ed.dates,
      ed.coursework || '',
      ed.honors || '',
    ]),
    ...data.achievements,
    ...data.certifications.map((c) => c.name),
  ];
  return parts.join(' ').toLowerCase();
}

export function runAtsCheck(data: ResumeData, hasSeparateCertsSection = true): AtsReport {
  const text = flattenResumeText(data);

  const buckets: KeywordBucket[] = KEYWORD_GROUPS.map((group) => {
    const items: KeywordCheckItem[] = group.entries.map((entry) => ({
      keyword: entry.keyword,
      patterns: entry.patterns,
      found: entry.patterns.some((p) => text.includes(p.toLowerCase())),
    }));
    const matched = items.filter((i) => i.found).length;
    return { name: group.name, items, matched, total: items.length };
  });

  const matchedKeywords = buckets.reduce((sum, b) => sum + b.matched, 0);
  const totalKeywords = buckets.reduce((sum, b) => sum + b.total, 0);

  const hasVisibleGithub = data.githubDisplay.includes('github.com/');
  const hasVisibleLinkedin = data.linkedinDisplay.includes('linkedin.com/');
  const hasAsciiInst = !data.education.some((e) => e.institution.includes('²'));
  const hasAsciiDates = !data.experience.some((e) => e.dates.includes('–'));
  const hasSeparateCerts = hasSeparateCertsSection && data.certifications.length > 0;
  const hasQuantifiedImpact = /\b(\d+%|\d+\+|\d+K|200K|30|25\+|13|500\+)\b/i.test(
    data.experience.flatMap((e) => e.bullets).concat(data.projects.flatMap((p) => p.bullets)).join(' ')
  );
  const skillsInSkillsSection = ['flask', 'flyway', 'bash', 'jdbc', 'power bi'].every((t) =>
    data.skills.map((s) => s.items.toLowerCase()).join(' ').includes(t)
  );

  const parseability: ParseabilityCheck[] = [
    {
      label: 'Visible plain-text GitHub & LinkedIn URLs',
      passed: hasVisibleGithub && hasVisibleLinkedin,
      note: hasVisibleGithub && hasVisibleLinkedin ? 'Readable even if links are stripped.' : 'Uses anchor text only.',
    },
    {
      label: 'ASCII-safe institution name (I2IT)',
      passed: hasAsciiInst,
      note: hasAsciiInst ? 'No superscript characters.' : 'Contains Unicode superscript (²).',
    },
    {
      label: 'Standard hyphen date ranges (-)',
      passed: hasAsciiDates,
      note: hasAsciiDates ? 'Consistent ASCII hyphens.' : 'Contains typographic en-dashes (–).',
    },
    {
      label: 'Dedicated Certifications section',
      passed: hasSeparateCerts,
      note: hasSeparateCerts ? 'Separated from Achievements.' : 'Combined with Achievements.',
    },
    {
      label: 'Bullet tools mirrored in Technical Skills',
      passed: skillsInSkillsSection,
      note: skillsInSkillsSection ? 'Flask, Flyway, Bash, JDBC, Power BI indexed.' : 'Some bullet tools missing from Skills.',
    },
    {
      label: 'Quantified engineering impact metrics',
      passed: hasQuantifiedImpact,
      note: hasQuantifiedImpact ? 'Includes numeric outcomes across roles/projects.' : 'Needs quantified results.',
    },
  ];

  const parseabilityPassed = parseability.filter((p) => p.passed).length;
  const parseabilityTotal = parseability.length;

  // Transparent weighted calculation (70 pts keyword coverage + 30 pts parseability/structure)
  const keywordScore = Math.round((matchedKeywords / totalKeywords) * 70);
  const parseScore = Math.round((parseabilityPassed / parseabilityTotal) * 30);
  const score = Math.min(100, keywordScore + parseScore);

  return {
    score,
    buckets,
    parseability,
    matchedKeywords,
    totalKeywords,
    parseabilityPassed,
    parseabilityTotal,
  };
}
