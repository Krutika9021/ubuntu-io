import { useState } from 'react';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Printer,
  UserRound,
} from 'lucide-react';
import { ResumeData } from '../../data/resumeData';
import {
  AppId,
  INTELLIAS_BENCHMARKS,
  PROFILE_AVATAR_URL,
  PROJECT_EXPLORER_REPOS,
} from '../../data/portfolioData';

type SectionId =
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'resume';

interface AboutAppProps {
  resumeData: ResumeData;
  onOpenApp: (id: AppId) => void;
  onPrintResume: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof UserRound }[] = [
  { id: 'about', label: 'About Me', icon: UserRound },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'resume', label: 'Resume PDF', icon: FileText },
];

export function AboutApp({ resumeData, onOpenApp, onPrintResume }: AboutAppProps) {
  const [section, setSection] = useState<SectionId>('about');

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[#1a181c] text-zinc-100">
      {/* Sidebar */}
      <nav
        aria-label="About sections"
        className="sm:w-48 shrink-0 bg-[#231f26] border-b sm:border-b-0 sm:border-r border-white/10 p-2 sm:p-3 flex sm:flex-col gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors text-left ${
                active
                  ? 'bg-[#E95420] text-white'
                  : 'text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Main content */}
      <div className="flex-1 min-w-0 overflow-y-auto p-6 sm:p-8 os-scroll">
        {section === 'about' && (
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src={PROFILE_AVATAR_URL}
                alt={resumeData.name}
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover ring-2 ring-[#E95420]/70 shadow-lg shrink-0 bg-[#2b1227]"
              />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {resumeData.name}
                </h1>
                <p className="text-sm text-[#f4a285] font-medium mt-1">
                  Software Engineer · Backend, Microservices &amp; Data Pipelines
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400 mt-2">
                  <MapPin className="w-3.5 h-3.5" />
                  {resumeData.location} · B.E. IT, I²IT Pune (CGPA 9.21 / 10)
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">
              {resumeData.summary}
            </p>

            {/* Quick metrics (clean typography, no pill clutter) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
              <div>
                <div className="text-xl font-bold text-white tabular-nums">9.21</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">B.E. IT CGPA</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white tabular-nums">500+</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">DSA Problems</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white tabular-nums">30 PRs</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">Intellias Global</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white tabular-nums">4 Roles</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">SWE · Data · DevOps</div>
              </div>
            </div>

            {/* Primary actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenApp('resume')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E95420] hover:bg-[#ff6630] text-white text-xs font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                View Resume.pdf
              </button>
              <button
                type="button"
                onClick={() => onOpenApp('projects')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-zinc-100 text-xs font-medium transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                Browse Projects
              </button>
              <a
                href={resumeData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={resumeData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                LinkedIn
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}

        {section === 'experience' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Experience</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Full-time, concurrent part-time, DevOps, and diploma internship roles.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {resumeData.experience.map((exp) => (
                <article key={exp.id} className="py-5 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-[#f4a285] mt-0.5">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="text-[11.5px] font-mono text-zinc-400 tabular-nums">
                      {exp.dates}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 list-disc pl-4 text-xs leading-relaxed text-zinc-300">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                  {exp.id === 'intellias' && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-[11px] border border-white/10 rounded-lg overflow-hidden">
                        <thead className="bg-white/5 text-zinc-300">
                          <tr>
                            <th className="py-2 px-3 font-medium">Dataset</th>
                            <th className="py-2 px-3 font-medium">Nodes</th>
                            <th className="py-2 px-3 font-medium">Edges</th>
                            <th className="py-2 px-3 font-medium">Build</th>
                            <th className="py-2 px-3 font-medium">Verification</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-zinc-300 font-mono">
                          {INTELLIAS_BENCHMARKS.map((row) => (
                            <tr key={row.dataset}>
                              <td className="py-2 px-3 font-sans text-zinc-200">
                                {row.dataset}
                              </td>
                              <td className="py-2 px-3 tabular-nums">{row.nodes}</td>
                              <td className="py-2 px-3 tabular-nums">{row.edges}</td>
                              <td className="py-2 px-3">{row.buildTime}</td>
                              <td className="py-2 px-3 font-sans">{row.queryLatency}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {section === 'education' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Education</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Academic background, core CS coursework, and problem solving.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {resumeData.education.map((edu) => (
                <article key={edu.id} className="py-5 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-[#f4a285] tabular-nums block">
                        {edu.dates}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-300">
                        {edu.gpa}
                      </span>
                    </div>
                  </div>
                  {edu.coursework && (
                    <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
                      <strong className="text-zinc-200">Coursework:</strong>{' '}
                      {edu.coursework}
                    </p>
                  )}
                  {edu.honors && (
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      <strong className="text-zinc-200">Honors:</strong>{' '}
                      {edu.honors}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {section === 'skills' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Technical Skills</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Core languages, backend systems, databases, testing, and cloud tools.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {resumeData.skills.map((group) => (
                <div key={group.id} className="py-4 first:pt-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#f4a285]">
                    {group.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-200 leading-relaxed">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'projects' && (
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white">Projects</h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Flagship backend/ML systems plus earlier diploma builds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenApp('projects')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
              >
                Open Code Explorer
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {PROJECT_EXPLORER_REPOS.map((repo) => (
                <article key={repo.id} className="py-4 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {repo.title}
                    </h3>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {repo.category} · {repo.date}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#f4a285] mt-1">
                    {repo.techStack}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed mt-2">
                    {repo.overview}
                  </p>
                  {repo.repoUrl && (
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs text-sky-400 hover:text-sky-300 hover:underline"
                    >
                      {repo.repoUrl.replace('https://', '')}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {section === 'certifications' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Certifications</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Verified certifications and virtual internship credentials.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {resumeData.certifications.map((cert) => (
                <div key={cert.name} className="py-4 first:pt-0 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">{cert.name}</p>
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 mt-1 text-xs text-sky-400 hover:text-sky-300 hover:underline"
                      >
                        Verify credential
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <p className="text-[11.5px] text-zinc-500 mt-1">
                        AICTE-EduSkills virtual internship certificate
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'resume' && (
          <div className="max-w-xl space-y-5">
            <h2 className="text-xl font-bold text-white">Resume</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              View the 1-page Software Engineer resume, save a clean PDF copy, or download the LaTeX source.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenApp('resume')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E95420] hover:bg-[#ff6630] text-white text-xs font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" />
                Open Resume.pdf
              </button>
              <button
                type="button"
                onClick={onPrintResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-zinc-100 text-xs font-medium transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print / Save 1-Page PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
