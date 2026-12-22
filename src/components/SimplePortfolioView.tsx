import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Monitor,
} from 'lucide-react';
import { ResumeData } from '../data/resumeData';
import {
  INTELLIAS_BENCHMARKS,
  PROFILE_AVATAR_URL,
  PROJECT_EXPLORER_REPOS,
} from '../data/portfolioData';

interface SimplePortfolioViewProps {
  resumeData: ResumeData;
  onSwitchToDesktop: () => void;
  onPrintResume: () => void;
}

export function SimplePortfolioView({
  resumeData,
  onSwitchToDesktop,
  onPrintResume,
}: SimplePortfolioViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="no-print min-h-screen bg-[#f7f6f3] text-[#18181b]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-30 bg-[#f7f6f3]/92 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-sm font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            {resumeData.name}
          </a>

          <nav
            aria-label="Portfolio sections"
            className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-600"
          >
            <a href="#experience" className="hover:text-zinc-950 transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-zinc-950 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-zinc-950 transition-colors">
              Skills
            </a>
            <a href="#education" className="hover:text-zinc-950 transition-colors">
              Education
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSwitchToDesktop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-800 transition-colors whitespace-nowrap"
            >
              <Monitor className="w-3.5 h-3.5 text-zinc-600" />
              Desktop View
            </button>
            <button
              type="button"
              onClick={onPrintResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#c2410c] hover:bg-[#9a3412] text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section className="py-12 sm:py-16 border-b border-zinc-200">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <img
              src={PROFILE_AVATAR_URL}
              alt={resumeData.name}
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-full object-cover ring-1 ring-zinc-300 shadow-sm shrink-0 bg-[#2b1227]"
            />
            <div className="min-w-0">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                {resumeData.name}
              </h1>
              <p className="text-base text-[#c2410c] font-medium mt-1">
                Software Engineer · Backend, Microservices &amp; Data Pipelines
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500 mt-2">
                <MapPin className="w-3.5 h-3.5" />
                {resumeData.location} · B.E. IT, I²IT Pune (CGPA 9.21 / 10)
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-sm sm:text-[15px] leading-relaxed text-zinc-700">
            {resumeData.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={resumeData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white transition-colors"
            >
              GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={resumeData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 transition-colors"
            >
              LinkedIn
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={`mailto:${resumeData.email}`}
              className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {resumeData.email}
            </a>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy email
                </>
              )}
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl font-bold text-zinc-950 tabular-nums">9.21</div>
              <div className="text-xs text-zinc-500 mt-0.5">B.E. IT CGPA</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-950 tabular-nums">500+</div>
              <div className="text-xs text-zinc-500 mt-0.5">DSA Problems Solved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-950 tabular-nums">30 PRs</div>
              <div className="text-xs text-zinc-500 mt-0.5">Authored at Intellias</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-950 tabular-nums">4 Roles</div>
              <div className="text-xs text-zinc-500 mt-0.5">SWE · Data · DevOps</div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-12 border-b border-zinc-200 scroll-mt-14">
          <h2 className="text-lg font-bold tracking-tight text-zinc-950">
            Experience
          </h2>

          <div className="mt-6 divide-y divide-zinc-200">
            {resumeData.experience.map((exp) => (
              <article key={exp.id} className="py-6 first:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950">
                      {exp.role}
                    </h3>
                    <p className="text-xs font-medium text-[#c2410c] mt-0.5">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 tabular-nums">
                    {exp.dates}
                  </span>
                </div>

                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-zinc-700">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                {exp.id === 'intellias' && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs border border-zinc-200 bg-white rounded-md overflow-hidden">
                      <thead className="bg-zinc-100 text-zinc-700">
                        <tr>
                          <th className="py-2 px-3 font-medium">Dataset</th>
                          <th className="py-2 px-3 font-medium">Nodes</th>
                          <th className="py-2 px-3 font-medium">Edges</th>
                          <th className="py-2 px-3 font-medium">Build Time</th>
                          <th className="py-2 px-3 font-medium">Verification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 text-zinc-700 font-mono">
                        {INTELLIAS_BENCHMARKS.map((row) => (
                          <tr key={row.dataset}>
                            <td className="py-2 px-3 font-sans font-medium text-zinc-900">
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
        </section>

        {/* Projects */}
        <section id="projects" className="py-12 border-b border-zinc-200 scroll-mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold tracking-tight text-zinc-950">
              Selected Projects
            </h2>
            <a
              href={`${resumeData.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#c2410c] hover:underline"
            >
              View all repositories on GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {PROJECT_EXPLORER_REPOS.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col pb-6 border-b border-zinc-200"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-zinc-950">
                    {repo.title}
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-500 whitespace-nowrap">
                    {repo.date}
                  </span>
                </div>

                <p className="text-xs text-[#c2410c] font-medium mt-1">
                  {repo.techStack}
                </p>

                <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-700 mt-2.5 flex-1">
                  {repo.overview}
                </p>

                {repo.repoUrl && (
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 hover:text-[#c2410c] mt-3 w-fit transition-colors"
                  >
                    {repo.repoUrl.replace('https://', '')}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-12 border-b border-zinc-200 scroll-mt-14">
          <h2 className="text-lg font-bold tracking-tight text-zinc-950">
            Technical Skills
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
            {resumeData.skills.map((group) => (
              <div key={group.id}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {group.label}
                </h3>
                <p className="mt-1 text-sm text-zinc-800 leading-relaxed">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="py-12 border-b border-zinc-200 scroll-mt-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                Education
              </h2>
              <div className="mt-5 space-y-5">
                {resumeData.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-zinc-950">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-mono text-zinc-500 tabular-nums shrink-0">
                        {edu.dates}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 mt-0.5">
                      {edu.institution} · {edu.gpa}
                    </p>
                    {edu.coursework && (
                      <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                        <strong className="text-zinc-800">Coursework:</strong>{' '}
                        {edu.coursework}
                      </p>
                    )}
                    {edu.honors && (
                      <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                        <strong className="text-zinc-800">Honors:</strong>{' '}
                        {edu.honors}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                Certifications
              </h2>
              <div className="mt-5 divide-y divide-zinc-200">
                {resumeData.certifications.map((cert) => (
                  <div key={cert.name} className="py-3 first:pt-0">
                    <p className="text-sm font-medium text-zinc-900">
                      {cert.name}
                    </p>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#c2410c] hover:underline mt-1"
                      >
                        Verify credential
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            {resumeData.name} · {resumeData.location} ·{' '}
            <a
              href={`mailto:${resumeData.email}`}
              className="text-zinc-700 hover:underline"
            >
              {resumeData.email}
            </a>
          </p>
          <button
            type="button"
            onClick={onSwitchToDesktop}
            className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 font-medium w-fit transition-colors"
          >
            <Monitor className="w-3.5 h-3.5" />
            Switch to Interactive Desktop
          </button>
        </footer>
      </main>
    </div>
  );
}
