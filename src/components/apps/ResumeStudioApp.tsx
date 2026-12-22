import { useMemo, useState } from 'react';
import { Check, Copy, Download, Printer } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';
import { generateLatex } from '../../utils/latexGenerator';
import { ResumeSheet } from '../ResumeSheet';

interface ResumeStudioAppProps {
  effectiveResume: ResumeData;
  onPrintPdf: () => void;
}

export function ResumeStudioApp({
  effectiveResume,
  onPrintPdf,
}: ResumeStudioAppProps) {
  const [copiedTex, setCopiedTex] = useState(false);

  const latexSource = useMemo(
    () => generateLatex(effectiveResume),
    [effectiveResume]
  );

  const handleDownloadLatex = () => {
    const blob = new Blob([latexSource], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Krutika_Salve_Resume.tex';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(latexSource);
      setCopiedTex(true);
      window.setTimeout(() => setCopiedTex(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#2b2a2d] text-zinc-100">
      {/* Clean Document Viewer Toolbar */}
      <div className="px-4 h-11 bg-[#232225] border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
        <span className="text-xs font-medium text-zinc-200 truncate">
          Krutika_Salve_Resume.pdf
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleCopyLatex()}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
          >
            {copiedTex ? (
              <Check className="w-3 h-3 text-emerald-400" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            {copiedTex ? 'Copied .tex' : 'Copy LaTeX'}
          </button>

          <button
            type="button"
            onClick={handleDownloadLatex}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap"
          >
            <Download className="w-3 h-3" />
            .tex
          </button>

          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-white bg-[#E95420] hover:bg-[#ff6630] rounded-md transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Save PDF
          </button>
        </div>
      </div>

      {/* Centered Clean 1-Page Resume Preview */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-7 os-scroll">
        <div className="max-w-[8.5in] mx-auto">
          <ResumeSheet data={effectiveResume} />
        </div>
      </div>
    </div>
  );
}
