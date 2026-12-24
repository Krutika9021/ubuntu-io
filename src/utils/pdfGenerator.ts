import { jsPDF } from 'jspdf';
import { ResumeData } from '../data/resumeData';

interface LinkPart {
  text: string;
  url?: string;
}

// Sanitize text for PDF standard Times WinAnsi encoding so zero garbled glyphs appear
function pdfSafe(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/\u00B2/g, '2')
    .replace(/\u2192/g, '->');
}

function layoutResume(doc: jsPDF, data: ResumeData, scale: number, draw: boolean): number {
  const pageW = 612;
  const marginX = 33;
  const contentW = pageW - marginX * 2;
  let y = 26 * Math.max(0.86, scale);

  const fs = (pt: number) => pt * scale;
  const lh = (pt: number) => pt * 1.2 * scale;

  const setFont = (style: 'normal' | 'bold' | 'italic', pt: number) => {
    doc.setFont('times', style);
    doc.setFontSize(fs(pt));
  };

  const drawText = (text: string, x: number, baselineY: number, opts?: { align?: 'center' | 'right' | 'left' }) => {
    if (!draw) return;
    doc.text(pdfSafe(text), x, baselineY, opts);
  };

  const addLink = (x: number, baselineY: number, w: number, fontSizePt: number, url: string) => {
    if (!draw) return;
    doc.link(x, baselineY - fontSizePt * 0.85, w, fontSizePt * 1.15, { url });
  };

  const drawInlineCentered = (parts: LinkPart[], fontSizePt: number) => {
    setFont('normal', fontSizePt);
    const widths = parts.map((p) => doc.getTextWidth(pdfSafe(p.text)));
    const totalW = widths.reduce((a, b) => a + b, 0);
    let x = (pageW - totalW) / 2;
    parts.forEach((p, idx) => {
      const w = widths[idx];
      drawText(p.text, x, y);
      if (p.url) {
        addLink(x, y, w, fs(fontSizePt), p.url);
      }
      x += w;
    });
    y += lh(fontSizePt);
  };

  const drawSectionHeading = (title: string) => {
    y += 5.2 * scale;
    setFont('bold', 9.2);
    if (draw) {
      doc.setTextColor(17, 17, 17);
    }
    drawText(title, marginX, y);
    const ruleY = y + 2.2 * scale;
    if (draw) {
      doc.setDrawColor(34, 34, 34);
      doc.setLineWidth(0.75);
      doc.line(marginX, ruleY, marginX + contentW, ruleY);
    }
    y = ruleY + 8.6 * scale;
  };

  const drawWrappedLine = (
    text: string,
    x: number,
    maxW: number,
    fontSizePt: number,
    style: 'normal' | 'italic' | 'bold' = 'normal'
  ) => {
    setFont(style, fontSizePt);
    const lines = doc.splitTextToSize(pdfSafe(text), maxW) as string[];
    lines.forEach((line) => {
      drawText(line, x, y);
      y += lh(fontSizePt);
    });
  };

  const drawLabeledParagraph = (
    label: string,
    body: string,
    fontSizePt: number,
    labelStyle: 'bold' | 'italic' = 'bold'
  ) => {
    const safeLabel = pdfSafe(label) + ' ';
    const safeBody = pdfSafe(body);
    setFont(labelStyle, fontSizePt);
    const labelW = doc.getTextWidth(safeLabel);

    setFont('normal', fontSizePt);
    const words = safeBody.split(/\s+/).filter(Boolean);
    const firstLineMax = contentW - labelW;
    let firstLine = '';
    let wordIdx = 0;

    while (wordIdx < words.length) {
      const candidate = firstLine ? `${firstLine} ${words[wordIdx]}` : words[wordIdx];
      if (doc.getTextWidth(candidate) <= firstLineMax) {
        firstLine = candidate;
        wordIdx++;
      } else {
        break;
      }
    }

    setFont(labelStyle, fontSizePt);
    drawText(safeLabel, marginX, y);
    setFont('normal', fontSizePt);
    if (firstLine) {
      drawText(firstLine, marginX + labelW, y);
    }
    y += lh(fontSizePt);

    if (wordIdx < words.length) {
      const remaining = words.slice(wordIdx).join(' ');
      const restLines = doc.splitTextToSize(remaining, contentW) as string[];
      restLines.forEach((line) => {
        drawText(line, marginX, y);
        y += lh(fontSizePt);
      });
    }
  };

  const drawBullet = (text: string, fontSizePt: number) => {
    const indentX = marginX + 10.5;
    const bulletMaxW = contentW - 10.5;
    setFont('normal', fontSizePt);
    const lines = doc.splitTextToSize(pdfSafe(text), bulletMaxW) as string[];
    lines.forEach((line, idx) => {
      if (idx === 0) {
        drawText('-', marginX + 3.5, y);
      }
      drawText(line, indentX, y);
      y += lh(fontSizePt);
    });
    y += 0.8 * scale;
  };

  // ---------- HEADER ----------
  if (draw) doc.setTextColor(17, 17, 17);
  setFont('bold', 16.5);
  drawText(data.name, pageW / 2, y, { align: 'center' });
  y += 12.2 * scale;

  drawInlineCentered(
    [
      { text: data.phone },
      { text: '  |  ' },
      { text: data.email, url: `mailto:${data.email}` },
      { text: '  |  ' },
      { text: data.location },
    ],
    8.15
  );

  const linkParts: LinkPart[] = [
    { text: data.githubDisplay, url: data.githubUrl },
    { text: '  |  ' },
    { text: data.linkedinDisplay, url: data.linkedinUrl },
  ];
  if (data.portfolioUrl && data.portfolioDisplay) {
    linkParts.push({ text: '  |  ' });
    linkParts.push({ text: data.portfolioDisplay, url: data.portfolioUrl });
  }
  drawInlineCentered(linkParts, 8.15);

  // ---------- SUMMARY ----------
  drawSectionHeading('Summary');
  drawWrappedLine(data.summary, marginX, contentW, 8.0, 'normal');

  // ---------- TECHNICAL SKILLS ----------
  drawSectionHeading('Technical Skills');
  data.skills.forEach((skill) => {
    drawLabeledParagraph(`${skill.label}:`, skill.items, 7.9, 'bold');
    y += 0.7 * scale;
  });

  // ---------- EXPERIENCE ----------
  drawSectionHeading('Experience');
  data.experience.forEach((exp, expIdx) => {
    if (expIdx > 0) y += 3.2 * scale;
    const headerY = y;
    const roleText = `${pdfSafe(exp.role)}`;
    const sepText = ' | ';
    const companyText = `${pdfSafe(exp.company)} (${pdfSafe(exp.location)})`;

    setFont('bold', 8.2);
    const roleW = doc.getTextWidth(roleText);
    drawText(roleText, marginX, headerY);

    setFont('normal', 8.0);
    const sepW = doc.getTextWidth(sepText);
    drawText(sepText, marginX + roleW, headerY);
    drawText(companyText, marginX + roleW + sepW, headerY);

    drawText(exp.dates, marginX + contentW, headerY, { align: 'right' });
    y += lh(8.15);

    exp.bullets.forEach((bullet) => drawBullet(bullet, 7.85));
  });

  // ---------- PROJECTS ----------
  drawSectionHeading('Projects');
  data.projects.forEach((proj, projIdx) => {
    if (projIdx > 0) y += 3.2 * scale;
    const headerY = y;
    const nameText = pdfSafe(proj.name);

    setFont('bold', 8.15);
    const nameW = doc.getTextWidth(nameText);
    drawText(nameText, marginX, headerY);

    if (proj.linkUrl && proj.linkLabel) {
      setFont('normal', 7.5);
      const sep = ' | ';
      const sepW = doc.getTextWidth(sep);
      const label = pdfSafe(proj.linkLabel);
      const labelW = doc.getTextWidth(label);
      drawText(sep, marginX + nameW, headerY);
      if (draw) doc.setTextColor(37, 37, 37);
      drawText(label, marginX + nameW + sepW, headerY);
      addLink(marginX + nameW + sepW, headerY, labelW, fs(7.5), proj.linkUrl);
      if (draw) doc.setTextColor(17, 17, 17);
    }

    setFont('normal', 7.8);
    drawText(proj.date, marginX + contentW, headerY, { align: 'right' });
    y += lh(7.8);

    drawWrappedLine(proj.tech, marginX, contentW, 7.5, 'italic');
    y += 0.6 * scale;
    proj.bullets.forEach((bullet) => drawBullet(bullet, 7.85));
  });

  // ---------- EDUCATION ----------
  drawSectionHeading('Education');
  data.education.forEach((ed, edIdx) => {
    if (edIdx > 0) y += 2.2 * scale;
    const headerY = y;
    const degreeText = pdfSafe(ed.degree);
    setFont('bold', 8.05);
    const degreeW = doc.getTextWidth(degreeText);
    drawText(degreeText, marginX, headerY);

    setFont('normal', 7.95);
    const extra = `${ed.gpa ? ` (${pdfSafe(ed.gpa)})` : ''} | ${pdfSafe(ed.institution)}`;
    drawText(extra, marginX + degreeW, headerY);
    drawText(ed.dates, marginX + contentW, headerY, { align: 'right' });
    y += lh(8.0);

    if (ed.honors) {
      drawLabeledParagraph('Honors & Problem Solving:', ed.honors, 7.65, 'italic');
    }
    if (ed.coursework) {
      drawLabeledParagraph('Relevant Coursework:', ed.coursework, 7.65, 'italic');
    }
  });

  // ---------- CERTIFICATIONS ----------
  drawSectionHeading('Certifications');
  const certFontSize = 7.75;
  setFont('normal', certFontSize);
  let cx = marginX;
  const maxX = marginX + contentW;

  data.certifications.forEach((cert, idx) => {
    const sep = idx > 0 ? '  |  ' : '';
    const sepW = sep ? doc.getTextWidth(sep) : 0;
    const fullText = pdfSafe(cert.name);
    const fullW = doc.getTextWidth(fullText);

    if (cx + sepW + fullW > maxX && cx > marginX) {
      y += lh(certFontSize);
      cx = marginX;
    } else if (sep) {
      drawText(sep, cx, y);
      cx += sepW;
    }

    drawText(fullText, cx, y);
    if (cert.url) {
      addLink(cx, y, fullW, fs(certFontSize), cert.url);
    }
    cx += fullW;
  });
  y += lh(certFontSize);

  return y;
}

export function downloadResumePdf(data: ResumeData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
    compress: true,
  });

  doc.setProperties({
    title: `${data.name} - Resume`,
    author: data.name,
    subject: 'Software Engineer Resume',
  });

  // Auto-fit strictly onto 1 single US Letter page (max height 766pt with 26pt bottom margin)
  const maxBottomY = 766;
  let scale = 1.0;
  while (scale > 0.78) {
    const measuredY = layoutResume(doc, data, scale, false);
    if (measuredY <= maxBottomY) {
      break;
    }
    scale = Number((scale - 0.02).toFixed(2));
  }

  layoutResume(doc, data, scale, true);
  doc.save('Krutika_Salve_Resume.pdf');
}
