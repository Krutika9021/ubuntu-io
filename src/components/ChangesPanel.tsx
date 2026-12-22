import { Check, Minus } from 'lucide-react';
import { AUTO_APPLIED_CHANGES } from '../data/resumeData';
import { AtsReport } from '../utils/atsChecker';

interface ChangesPanelProps {
  originalReport: AtsReport;
  currentReport: AtsReport;
}

export function ChangesPanel({ originalReport, currentReport }: ChangesPanelProps) {
  const delta = currentReport.score - originalReport.score;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Live Check Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-zinc-200 rounded-lg p-5">
          <p className="text-xs font-medium text-zinc-500">Live ATS Check</p>
          <div className="flex items-baseline gap-2.5 mt-1">
            <span className="text-3xl font-semibold tracking-tight text-zinc-900 font-mono tabular-nums">
              {currentReport.score}
            </span>
            <span className="text-sm text-zinc-500 font-mono tabular-nums">/ 100</span>
            <span className="text-xs font-medium text-blue-700 font-mono tabular-nums ml-auto">
              {delta >= 0 ? `+${delta}` : delta} vs original
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1.5 font-mono tabular-nums">
            Original: {originalReport.score} / 100
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg p-5">
          <p className="text-xs font-medium text-zinc-500">SWE Keywords Matched</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-semibold tracking-tight text-zinc-900 font-mono tabular-nums">
              {currentReport.matchedKeywords}
            </span>
            <span className="text-sm text-zinc-500 font-mono tabular-nums">
              / {currentReport.totalKeywords}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1.5 font-mono tabular-nums">
            Original: {originalReport.matchedKeywords} / {originalReport.totalKeywords}
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg p-5">
          <p className="text-xs font-medium text-zinc-500">Parseability Checks</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-semibold tracking-tight text-zinc-900 font-mono tabular-nums">
              {currentReport.parseabilityPassed}
            </span>
            <span className="text-sm text-zinc-500 font-mono tabular-nums">
              / {currentReport.parseabilityTotal}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1.5 font-mono tabular-nums">
            Original: {originalReport.parseabilityPassed} / {originalReport.parseabilityTotal}
          </p>
        </div>
      </section>

      {/* Auto-Applied Edits Diff */}
      <section className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100">
          <h2 className="text-base font-semibold text-zinc-900">Edits Applied Automatically</h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Every change below uses only facts already present in your original PDF. No metrics or unverified skills were invented.
          </p>
        </div>
        <div className="divide-y divide-zinc-100">
          {AUTO_APPLIED_CHANGES.map((change) => (
            <div key={change.id} className="px-6 py-4">
              <div className="flex flex-wrap items-baseline gap-2 mb-2">
                <h3 className="text-sm font-semibold text-zinc-900">{change.title}</h3>
                <span className="text-xs text-zinc-400">·</span>
                <span className="text-xs text-zinc-500">{change.section}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="rounded-md bg-zinc-50 border border-zinc-200/80 px-3 py-2 text-zinc-600">
                  <span className="block font-medium text-zinc-500 mb-0.5">Before</span>
                  {change.before}
                </div>
                <div className="rounded-md bg-blue-50/50 border border-blue-200/70 px-3 py-2 text-zinc-800">
                  <span className="block font-medium text-blue-700 mb-0.5">After</span>
                  {change.after}
                </div>
              </div>
              <p className="text-xs text-zinc-500 mt-2">{change.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Keyword Coverage Breakdown */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">Keyword Checklist by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentReport.buckets.map((bucket) => (
            <div key={bucket.name}>
              <div className="flex items-baseline justify-between border-b border-zinc-100 pb-2 mb-2.5">
                <h3 className="text-sm font-semibold text-zinc-900">{bucket.name}</h3>
                <span className="text-xs font-mono tabular-nums text-zinc-500">
                  {bucket.matched}/{bucket.total}
                </span>
              </div>
              <ul className="space-y-1.5">
                {bucket.items.map((item) => (
                  <li
                    key={item.keyword}
                    className="flex items-center justify-between text-xs py-0.5"
                  >
                    <span className={item.found ? 'text-zinc-800' : 'text-zinc-500'}>
                      {item.keyword}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                        item.found ? 'text-blue-700' : 'text-zinc-400'
                      }`}
                    >
                      {item.found ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Present
                        </>
                      ) : (
                        <>
                          <Minus className="w-3.5 h-3.5" />
                          Missing
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Parseability Checks */}
      <section className="bg-white border border-zinc-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">ATS Parseability Checks</h2>
        <ul className="divide-y divide-zinc-100">
          {currentReport.parseability.map((check) => (
            <li key={check.label} className="flex items-start justify-between gap-4 py-2.5 text-sm">
              <div>
                <p className="font-medium text-zinc-800 text-xs">{check.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{check.note}</p>
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                  check.passed ? 'text-blue-700' : 'text-zinc-500'
                }`}
              >
                {check.passed ? 'Pass' : 'Needs fix'}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
