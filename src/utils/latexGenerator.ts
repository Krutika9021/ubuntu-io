import { ResumeData } from '../data/resumeData';

function esc(str: string): string {
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

export function generateLatex(data: ResumeData): string {
  const skillsLines = data.skills
    .map((s) => `  \\textbf{${esc(s.label)}:} ${esc(s.items)} \\\\`)
    .join('\n');

  const experienceBlocks = data.experience
    .map((exp) => {
      const bullets = exp.bullets.map((b) => `    \\item ${esc(b)}`).join('\n');
      return `\\noindent\\textbf{${esc(exp.role)}} $|$ ${esc(exp.company)} (${esc(exp.location)}) \\hfill ${esc(exp.dates)}
\\begin{itemize}[leftmargin=0.18in, itemsep=1.5pt, topsep=1.5pt]
${bullets}
\\end{itemize}
\\vspace{3pt}`;
    })
    .join('\n\n');

  const projectBlocks = data.projects
    .map((proj) => {
      const linkPart =
        proj.linkUrl && proj.linkLabel
          ? ` $|$ \\href{${proj.linkUrl}}{${esc(proj.linkLabel)}}`
          : '';
      const bullets = proj.bullets.map((b) => `    \\item ${esc(b)}`).join('\n');
      return `\\noindent\\textbf{${esc(proj.name)}}${linkPart} \\hfill ${esc(proj.date)}\\\\
\\textit{${esc(proj.tech)}}
\\begin{itemize}[leftmargin=0.18in, itemsep=1.5pt, topsep=1.5pt]
${bullets}
\\end{itemize}
\\vspace{3pt}`;
    })
    .join('\n\n');

  const educationBlocks = data.education
    .map((ed) => {
      const honors = ed.honors
        ? `\n\\\\\\textit{Honors:} ${esc(ed.honors)}`
        : '';
      const coursework = ed.coursework
        ? `\n\\\\\\textit{Relevant Coursework:} ${esc(ed.coursework)}`
        : '';
      const gpaPart = ed.gpa ? ` (${esc(ed.gpa)})` : '';
      return `\\noindent\\textbf{${esc(ed.degree)}}${gpaPart} $|$ ${esc(ed.institution)} \\hfill ${esc(ed.dates)}${honors}${coursework}`;
    })
    .join('\n\n');

  const portfolioPart =
    data.portfolioUrl && data.portfolioDisplay
      ? ` $|$\n  \\href{${data.portfolioUrl}}{${esc(data.portfolioDisplay)}}`
      : '';

  const certLine = data.certifications
    .map((c) => (c.url ? `\\href{${c.url}}{${esc(c.name)}}` : esc(c.name)))
    .join('  $|$  ');

  const achievementsSection =
    data.showStandaloneAchievements && data.achievements.length > 0
      ? `\n% ---------- ACHIEVEMENTS ----------
\\section{Achievements}
\\small
\\begin{itemize}[leftmargin=0.18in, itemsep=1.5pt, topsep=1pt]
${data.achievements.map((a) => `  \\item ${esc(a)}`).join('\n')}
\\end{itemize}\n`
      : '';

  return `% ATS-Optimized Software Engineer Resume — Ready for Overleaf (pdfLaTeX)
\\documentclass[letterpaper,9.5pt]{article}

\\usepackage[top=0.38in, bottom=0.36in, left=0.46in, right=0.46in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage[T1]{fontenc}
\\usepackage[utf8]{inputenc}
\\input{glyphtounicode}
\\pdfgentounicode=1

\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\urlstyle{same}

\\titleformat{\\section}{
  \\vspace{-6pt}\\bfseries\\normalsize
}{}{0em}{}[\\vspace{-2pt}\\titlerule\\vspace{-4pt}]

\\begin{document}

% ---------- HEADER ----------
\\begin{center}
  {\\Large \\textbf{${esc(data.name)}}} \\\\[3pt]
  \\small
  ${esc(data.phone)} $|$
  \\href{mailto:${data.email}}{${esc(data.email)}} $|$
  ${esc(data.location)} \\\\[1.5pt]
  \\href{${data.githubUrl}}{${esc(data.githubDisplay)}} $|$
  \\href{${data.linkedinUrl}}{${esc(data.linkedinDisplay)}}${portfolioPart}
\\end{center}
\\vspace{-6pt}

% ---------- SUMMARY ----------
\\section{Summary}
\\small ${esc(data.summary)}

% ---------- TECHNICAL SKILLS ----------
\\section{Technical Skills}
\\small
${skillsLines}

% ---------- EXPERIENCE ----------
\\section{Experience}
\\small
${experienceBlocks}

% ---------- PROJECTS ----------
\\section{Projects}
\\small
${projectBlocks}

% ---------- EDUCATION ----------
\\section{Education}
\\small
${educationBlocks}

% ---------- CERTIFICATIONS ----------
\\section{Certifications}
\\small ${certLine}
${achievementsSection}
\\end{document}
`;
}
