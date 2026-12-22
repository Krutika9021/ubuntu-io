import { ResumeData } from '../data/resumeData';

interface ResumeSheetProps {
  data: ResumeData;
  isOriginal?: boolean;
}

export function ResumeSheet({ data, isOriginal = false }: ResumeSheetProps) {
  return (
    <article
      id="resume-sheet"
      aria-label={isOriginal ? 'Original Resume Preview' : 'ATS-Optimized Resume Preview'}
      className="resume-paper rounded-sm shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_28px_rgba(0,0,0,0.05)] border border-zinc-200/80 mx-auto"
    >
      {/* Header */}
      <header className="text-center pb-1">
        <h1 className="text-[17pt] font-bold tracking-[-0.01em] text-[#111111] leading-tight">
          {data.name}
        </h1>
        <p className="text-[8.15pt] text-[#222222] mt-1 leading-snug">
          <span>{data.phone}</span>
          <span className="mx-1.5 text-zinc-400">|</span>
          <a href={`mailto:${data.email}`}>{data.email}</a>
          {isOriginal ? (
            <>
              <span className="mx-1.5 text-zinc-400">|</span>
              <a href={data.githubUrl} target="_blank" rel="noreferrer">
                {data.githubDisplay}
              </a>
              <span className="mx-1.5 text-zinc-400">|</span>
              <a href={data.linkedinUrl} target="_blank" rel="noreferrer">
                {data.linkedinDisplay}
              </a>
              <span className="mx-1.5 text-zinc-400">|</span>
              <span>{data.location}</span>
            </>
          ) : (
            <>
              <span className="mx-1.5 text-zinc-400">|</span>
              <span>{data.location}</span>
              <br />
              <a href={data.githubUrl} target="_blank" rel="noreferrer">
                {data.githubDisplay}
              </a>
              <span className="mx-1.5 text-zinc-400">|</span>
              <a href={data.linkedinUrl} target="_blank" rel="noreferrer">
                {data.linkedinDisplay}
              </a>
              {data.portfolioUrl && data.portfolioDisplay && (
                <>
                  <span className="mx-1.5 text-zinc-400">|</span>
                  <a href={data.portfolioUrl} target="_blank" rel="noreferrer">
                    {data.portfolioDisplay}
                  </a>
                </>
              )}
            </>
          )}
        </p>
      </header>

      {/* Summary */}
      <section>
        <h2 className="resume-section-heading">Summary</h2>
        <p className="text-[8.2pt] text-[#1a1a1a] leading-[1.3]">{data.summary}</p>
      </section>

      {/* Technical Skills */}
      <section>
        <h2 className="resume-section-heading">Technical Skills</h2>
        <div className="space-y-[1.5pt] text-[8.05pt] leading-[1.27]">
          {data.skills.map((skill) => (
            <p key={skill.id}>
              <strong className="font-bold text-[#111111]">{skill.label}:</strong>{' '}
              <span className="text-[#1a1a1a]">{skill.items}</span>
            </p>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h2 className="resume-section-heading">Experience</h2>
        <div className="space-y-[4.5pt]">
          {data.experience.map((exp) => (
            <div key={exp.id} className="resume-entry">
              <div className="flex items-baseline justify-between gap-2 text-[8.35pt] leading-tight">
                <div>
                  <strong className="font-bold text-[#111111]">{exp.role}</strong>
                  <span className="mx-1.5 text-zinc-500">|</span>
                  <span className="text-[#1a1a1a]">
                    {exp.company} ({exp.location})
                  </span>
                </div>
                <span className="text-[8pt] text-[#222222] whitespace-nowrap shrink-0 tabular-nums">
                  {exp.dates}
                </span>
              </div>
              <ul className="list-disc pl-[13pt] mt-[1.5pt] space-y-[1.2pt] text-[8pt] leading-[1.26] text-[#1a1a1a]">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <h2 className="resume-section-heading">Projects</h2>
        <div className="space-y-[4.5pt]">
          {data.projects.map((proj) => (
            <div key={proj.id} className="resume-entry">
              <div className="flex items-baseline justify-between gap-2 text-[8.25pt] leading-tight">
                <div className="min-w-0">
                  <strong className="font-bold text-[#111111]">{proj.name}</strong>
                  {proj.linkUrl && proj.linkLabel && (
                    <>
                      <span className="mx-1.5 text-zinc-500">|</span>
                      <a
                        href={proj.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[7.7pt] text-[#252525]"
                      >
                        {proj.linkLabel}
                      </a>
                    </>
                  )}
                </div>
                <span className="text-[7.9pt] text-[#222222] whitespace-nowrap shrink-0 tabular-nums">
                  {proj.date}
                </span>
              </div>
              <p className="text-[7.75pt] italic text-[#333333] mt-[0.8pt] leading-tight">
                {proj.tech}
              </p>
              <ul className="list-disc pl-[13pt] mt-[1.2pt] space-y-[1.2pt] text-[8pt] leading-[1.26] text-[#1a1a1a]">
                {proj.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="resume-section-heading">Education</h2>
        <div className="space-y-[2pt]">
          {data.education.map((ed) => (
            <div key={ed.id} className="resume-entry">
              <div className="flex items-baseline justify-between gap-2 text-[8.2pt] leading-tight">
                <div>
                  <strong className="font-bold text-[#111111]">{ed.degree}</strong>
                  {ed.gpa && <span className="text-[#1a1a1a]"> ({ed.gpa})</span>}
                  <span className="mx-1.5 text-zinc-500">|</span>
                  <span className="text-[#1a1a1a]">{ed.institution}</span>
                </div>
                <span className="text-[7.95pt] text-[#222222] whitespace-nowrap shrink-0 tabular-nums">
                  {ed.dates}
                </span>
              </div>
              {ed.honors && (
                <p className="text-[7.85pt] text-[#262626] mt-[1.2pt] leading-tight">
                  <span className="italic">Honors &amp; Problem Solving:</span> {ed.honors}
                </p>
              )}
              {ed.coursework && (
                <p className="text-[7.85pt] text-[#262626] mt-[1pt] leading-tight">
                  <span className="italic">Relevant Coursework:</span> {ed.coursework}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Achievements */}
      {isOriginal ? (
        <section className="resume-entry">
          <h2 className="resume-section-heading">Achievements &amp; Certifications</h2>
          <ul className="list-disc pl-[13pt] space-y-[1.2pt] text-[7.95pt] leading-[1.25] text-[#1a1a1a]">
            <li>{data.achievements.join(' | ')}</li>
            <li>{data.certifications.map((c) => c.name).join(' | ')}</li>
          </ul>
        </section>
      ) : (
        <>
          <section className="resume-entry">
            <h2 className="resume-section-heading">Certifications</h2>
            <p className="text-[7.95pt] leading-[1.3] text-[#1a1a1a]">
              {data.certifications.map((cert, idx) => (
                <span key={idx}>
                  {idx > 0 && <span className="mx-1.5 text-zinc-400">|</span>}
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-zinc-400 underline-offset-2"
                    >
                      {cert.name}
                    </a>
                  ) : (
                    <span>{cert.name}</span>
                  )}
                </span>
              ))}
            </p>
          </section>
          {data.showStandaloneAchievements && data.achievements.length > 0 && (
            <section className="resume-entry">
              <h2 className="resume-section-heading">Achievements</h2>
              <ul className="list-disc pl-[13pt] space-y-[1.2pt] text-[7.95pt] leading-[1.25] text-[#1a1a1a]">
                {data.achievements.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </article>
  );
}
