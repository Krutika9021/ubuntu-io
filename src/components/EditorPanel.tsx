import { ResumeData } from '../data/resumeData';
import { Plus, Trash2 } from 'lucide-react';

interface EditorPanelProps {
  data: ResumeData;
  onChange: (next: ResumeData) => void;
}

const inputClass =
  'w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors';
const labelClass = 'block text-xs font-medium text-zinc-600 mb-1';

export function EditorPanel({ data, onChange }: EditorPanelProps) {
  const updateField = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateSkill = (idx: number, items: string) => {
    const next = [...data.skills];
    next[idx] = { ...next[idx], items };
    updateField('skills', next);
  };

  const updateExperience = (idx: number, patch: Partial<ResumeData['experience'][number]>) => {
    const next = [...data.experience];
    next[idx] = { ...next[idx], ...patch };
    updateField('experience', next);
  };

  const updateExpBullet = (expIdx: number, bIdx: number, value: string) => {
    const next = [...data.experience];
    const bullets = [...next[expIdx].bullets];
    bullets[bIdx] = value;
    next[expIdx] = { ...next[expIdx], bullets };
    updateField('experience', next);
  };

  const addExpBullet = (expIdx: number) => {
    const next = [...data.experience];
    next[expIdx] = { ...next[expIdx], bullets: [...next[expIdx].bullets, ''] };
    updateField('experience', next);
  };

  const removeExpBullet = (expIdx: number, bIdx: number) => {
    const next = [...data.experience];
    next[expIdx] = {
      ...next[expIdx],
      bullets: next[expIdx].bullets.filter((_, i) => i !== bIdx),
    };
    updateField('experience', next);
  };

  const updateProject = (idx: number, patch: Partial<ResumeData['projects'][number]>) => {
    const next = [...data.projects];
    next[idx] = { ...next[idx], ...patch };
    updateField('projects', next);
  };

  const updateProjBullet = (pIdx: number, bIdx: number, value: string) => {
    const next = [...data.projects];
    const bullets = [...next[pIdx].bullets];
    bullets[bIdx] = value;
    next[pIdx] = { ...next[pIdx], bullets };
    updateField('projects', next);
  };

  const updateEducation = (idx: number, patch: Partial<ResumeData['education'][number]>) => {
    const next = [...data.education];
    next[idx] = { ...next[idx], ...patch };
    updateField('education', next);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Header & Contact */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">Header &amp; Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full name</label>
            <input
              className={inputClass}
              value={data.name}
              onChange={(e) => updateField('name', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input
              className={inputClass}
              value={data.location}
              onChange={(e) => updateField('location', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              className={inputClass}
              value={data.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              className={inputClass}
              value={data.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>GitHub visible text</label>
            <input
              className={inputClass}
              value={data.githubDisplay}
              onChange={(e) => updateField('githubDisplay', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>GitHub URL</label>
            <input
              className={inputClass}
              value={data.githubUrl}
              onChange={(e) => updateField('githubUrl', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>LinkedIn visible text (edit slug here)</label>
            <input
              className={inputClass}
              value={data.linkedinDisplay}
              onChange={(e) => updateField('linkedinDisplay', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input
              className={inputClass}
              value={data.linkedinUrl}
              onChange={(e) => updateField('linkedinUrl', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Portfolio visible text (optional)</label>
            <input
              className={inputClass}
              placeholder="e.g., krutikasalve.dev"
              value={data.portfolioDisplay || ''}
              onChange={(e) => updateField('portfolioDisplay', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Portfolio URL (optional)</label>
            <input
              className={inputClass}
              placeholder="https://..."
              value={data.portfolioUrl || ''}
              onChange={(e) => updateField('portfolioUrl', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-3">Summary</h2>
        <textarea
          className={`${inputClass} min-h-[96px] leading-relaxed`}
          value={data.summary}
          onChange={(e) => updateField('summary', e.target.value)}
        />
      </section>

      {/* Technical Skills */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">Technical Skills</h2>
        <div className="space-y-4">
          {data.skills.map((skill, idx) => (
            <div key={skill.id}>
              <label className={labelClass}>{skill.label}</label>
              <input
                className={inputClass}
                value={skill.items}
                onChange={(e) => updateSkill(idx, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">Experience</h2>
        <div className="divide-y divide-zinc-100 space-y-6">
          {data.experience.map((exp, idx) => (
            <div key={exp.id} className={idx > 0 ? 'pt-6' : ''}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className={labelClass}>Role</label>
                  <input
                    className={inputClass}
                    value={exp.role}
                    onChange={(e) => updateExperience(idx, { role: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company</label>
                  <input
                    className={inputClass}
                    value={exp.company}
                    onChange={(e) => updateExperience(idx, { company: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location / Mode</label>
                  <input
                    className={inputClass}
                    value={exp.location}
                    onChange={(e) => updateExperience(idx, { location: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Dates</label>
                  <input
                    className={inputClass}
                    value={exp.dates}
                    onChange={(e) => updateExperience(idx, { dates: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Impact bullets</label>
                {exp.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2">
                    <textarea
                      className={`${inputClass} min-h-[60px] text-xs leading-relaxed`}
                      value={b}
                      onChange={(e) => updateExpBullet(idx, bIdx, e.target.value)}
                    />
                    {exp.bullets.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeExpBullet(idx, bIdx)}
                        aria-label="Remove bullet"
                        className="p-2 text-zinc-400 hover:text-zinc-700 rounded-md hover:bg-zinc-100 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addExpBullet(idx)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 pt-1 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add bullet
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">Projects</h2>
        <div className="divide-y divide-zinc-100 space-y-6">
          {data.projects.map((proj, idx) => (
            <div key={proj.id} className={idx > 0 ? 'pt-6' : ''}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className={labelClass}>Project name</label>
                  <input
                    className={inputClass}
                    value={proj.name}
                    onChange={(e) => updateProject(idx, { name: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Date</label>
                  <input
                    className={inputClass}
                    value={proj.date}
                    onChange={(e) => updateProject(idx, { date: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Visible link text</label>
                  <input
                    className={inputClass}
                    placeholder="github.com/..."
                    value={proj.linkLabel || ''}
                    onChange={(e) => updateProject(idx, { linkLabel: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass}>Repository URL</label>
                  <input
                    className={inputClass}
                    placeholder="https://github.com/..."
                    value={proj.linkUrl || ''}
                    onChange={(e) => updateProject(idx, { linkUrl: e.target.value })}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className={labelClass}>Technologies</label>
                <input
                  className={inputClass}
                  value={proj.tech}
                  onChange={(e) => updateProject(idx, { tech: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Project bullets</label>
                {proj.bullets.map((b, bIdx) => (
                  <textarea
                    key={bIdx}
                    className={`${inputClass} min-h-[60px] text-xs leading-relaxed`}
                    value={b}
                    onChange={(e) => updateProjBullet(idx, bIdx, e.target.value)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, Certifications & Achievements */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6 space-y-5">
        <h2 className="text-base font-semibold text-zinc-900">Education, Certifications &amp; Achievements</h2>
        {data.education.map((ed, idx) => (
          <div key={ed.id} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Degree</label>
              <input
                className={inputClass}
                value={ed.degree}
                onChange={(e) => updateEducation(idx, { degree: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>GPA</label>
              <input
                className={inputClass}
                value={ed.gpa}
                onChange={(e) => updateEducation(idx, { gpa: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Institution</label>
              <input
                className={inputClass}
                value={ed.institution}
                onChange={(e) => updateEducation(idx, { institution: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Dates</label>
              <input
                className={inputClass}
                value={ed.dates}
                onChange={(e) => updateEducation(idx, { dates: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Honors &amp; problem solving (replaces standalone Achievements)</label>
              <input
                className={inputClass}
                placeholder="e.g., Solved 500+ DSA problems (LeetCode, GfG) · Top 20 finalist, Hackquinox"
                value={ed.honors || ''}
                onChange={(e) => updateEducation(idx, { honors: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Relevant coursework (optional)</label>
              <input
                className={inputClass}
                placeholder="e.g., Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks"
                value={ed.coursework || ''}
                onChange={(e) => updateEducation(idx, { coursework: e.target.value })}
              />
            </div>
          </div>
        ))}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-zinc-600">
              Certifications &amp; optional verification links
            </label>
            <button
              type="button"
              onClick={() =>
                updateField('certifications', [...data.certifications, { name: '', url: '' }])
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add certification
            </button>
          </div>
          {data.certifications.map((cert, cIdx) => (
            <div key={cIdx} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-2 items-center">
              <input
                className={`${inputClass} text-xs`}
                placeholder="Certification name (year)"
                value={cert.name}
                onChange={(e) => {
                  const next = [...data.certifications];
                  next[cIdx] = { ...next[cIdx], name: e.target.value };
                  updateField('certifications', next);
                }}
              />
              <input
                className={`${inputClass} text-xs`}
                placeholder="Credential URL (optional https://...)"
                value={cert.url || ''}
                onChange={(e) => {
                  const next = [...data.certifications];
                  next[cIdx] = { ...next[cIdx], url: e.target.value };
                  updateField('certifications', next);
                }}
              />
              <button
                type="button"
                aria-label="Remove certification"
                onClick={() =>
                  updateField(
                    'certifications',
                    data.certifications.filter((_, i) => i !== cIdx)
                  )
                }
                className="p-2 text-zinc-400 hover:text-zinc-700 rounded-md hover:bg-zinc-100 transition-colors shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <div>
          <label className={labelClass}>Standalone Achievements (shown only when toggle is enabled)</label>
          <textarea
            className={`${inputClass} min-h-[68px] text-xs leading-relaxed`}
            value={data.achievements.join('\n')}
            onChange={(e) =>
              updateField(
                'achievements',
                e.target.value.split('\n').filter((line) => line.trim().length > 0)
              )
            }
          />
        </div>
      </section>
    </div>
  );
}
