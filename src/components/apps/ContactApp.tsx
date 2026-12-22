import { useState } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { ATS_EDITED_RESUME } from '../../data/resumeData';

export function ContactApp() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentNote, setSentNote] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const handleSend = () => {
    if (!name.trim() || !message.trim()) {
      setError('Please enter both your name and a message before sending.');
      return;
    }
    setError('');
    const mailSubject = encodeURIComponent(
      subject.trim() || `Hello Krutika — from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Krutika,\n\n${message.trim()}\n\nBest,\n${name.trim()}`
    );
    const link = document.createElement('a');
    link.href = `mailto:${ATS_EDITED_RESUME.email}?subject=${mailSubject}&body=${mailBody}`;
    link.click();
    setSentNote(true);
    window.setTimeout(() => setSentNote(false), 3500);
  };

  const lineCount = Math.max(8, message.split('\n').length + 2);

  return (
    <div className="h-full flex flex-col bg-[#242426] text-zinc-100">
      {/* Gedit Toolbar */}
      <div className="px-4 py-2 bg-[#2d2b30] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <span className="text-xs font-mono text-zinc-300">
          draft-message-to-krutika.txt
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSend}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#E95420] hover:bg-[#ff6630] text-white text-xs font-semibold transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Open in Email App
          </button>
        </div>
      </div>

      {/* Quick Contact Bar */}
      <div className="px-4 py-2.5 bg-[#1e1d20] border-b border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px]">
        <button
          type="button"
          onClick={() => handleCopy('email', ATS_EDITED_RESUME.email)}
          className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
        >
          {copiedKey === 'email' ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-zinc-400" />
          )}
          <span className="font-mono">{ATS_EDITED_RESUME.email}</span>
        </button>

        <a
          href={ATS_EDITED_RESUME.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
        >
          {ATS_EDITED_RESUME.githubDisplay}
          <ExternalLink className="w-3 h-3" />
        </a>

        <a
          href={ATS_EDITED_RESUME.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
        >
          {ATS_EDITED_RESUME.linkedinDisplay}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Line-numbered Composer */}
      <div className="flex-1 min-h-0 flex overflow-y-auto bg-[#1b1b1d] font-mono text-xs os-scroll">
        <div
          aria-hidden="true"
          className="w-10 shrink-0 py-3 pr-2 text-right text-zinc-600 select-none border-r border-white/5 leading-7"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        <div className="flex-1 flex flex-col p-3 gap-2 min-w-0">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            aria-label="Your Name"
            className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 border-b border-white/10 pb-1.5 focus:outline-none focus:border-[#E95420]"
          />
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g., Software Engineer opportunity)"
            aria-label="Subject"
            className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 border-b border-white/10 pb-1.5 focus:outline-none focus:border-[#E95420]"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            aria-label="Message"
            className="flex-1 min-h-[160px] w-full resize-none bg-transparent text-zinc-100 placeholder:text-zinc-500 leading-7 focus:outline-none"
          />

          {error && <p className="text-[11.5px] text-[#ff8f8f] font-sans">{error}</p>}
          {sentNote && (
            <p className="text-[11.5px] text-emerald-400 font-sans">
              Launched your default mail client addressed to {ATS_EDITED_RESUME.email}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
