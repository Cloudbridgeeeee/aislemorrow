import { useMemo, useRef, useState } from 'react';
import { UploadCloud, FileText, Download, Search, ShieldCheck, Loader2, AlertTriangle, CalendarClock, ListChecks, FolderCheck } from 'lucide-react';
import { scanTender, pdfToPages, KIND_LABEL } from '../lib/scanner.js';
import { sampleTender } from '../data/sample.js';

const KIND_STYLE = {
  passfail: 'bg-stop/10 text-stop border-stop/30',
  required: 'bg-ink/5 text-ink border-line',
  scored: 'bg-go/10 text-go border-go/30',
  optional: 'bg-mark/20 text-ink border-mark/50',
};

function toCsv(result, name) {
  const rows = [['Type', 'Page', 'Requirement', 'Owner', 'Status']];
  result.requirements.forEach((r) => rows.push([KIND_LABEL[r.kind], r.page, r.text, '', 'Open']));
  result.documents.forEach((d) => rows.push(['Document', d.pages.join(' '), d.label, '', 'Open']));
  result.dates.forEach((d) => rows.push(['Date: ' + d.label, d.page, d.date + ' — ' + d.context, '', '']));
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name.replace(/\.pdf$/i, '')}-tenderwise-checklist.csv` });
  a.click(); URL.revokeObjectURL(url);
}

export default function Scanner() {
  const [state, setState] = useState({ status: 'idle' });
  const [tab, setTab] = useState('requirements');
  const [kind, setKind] = useState('all');
  const [q, setQ] = useState('');
  const [drag, setDrag] = useState(false);
  const input = useRef(null);

  async function runFile(file) {
    if (!file) return;
    if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) { setState({ status: 'error', message: 'Please choose a PDF file.' }); return; }
    if (file.size > 60 * 1024 * 1024) { setState({ status: 'error', message: 'That file is over 60 MB. Try splitting it or contact us.' }); return; }
    setState({ status: 'loading', name: file.name, progress: [0, 0] });
    try {
      const t0 = performance.now();
      const pages = await pdfToPages(file, (i, n) => setState((s) => ({ ...s, progress: [i, n] })));
      const text = pages.reduce((n, p) => n + p.text.trim().length, 0);
      if (text < 40) { setState({ status: 'error', message: 'This PDF looks scanned (images, no text layer). The browser scanner reads typed PDFs; scanned tenders are read with Amazon Textract in the Tenderwise workspace.' }); return; }
      const result = scanTender(pages);
      setState({ status: 'done', name: file.name, result, ms: Math.round(performance.now() - t0) });
    } catch (e) {
      setState({ status: 'error', message: 'We couldn’t read that PDF. If it is password protected, remove the password and try again.' });
    }
  }

  function runSample() {
    const t0 = performance.now();
    const result = scanTender(sampleTender.pages);
    setState({ status: 'done', name: 'sample-tender-RGHB-EM-2027-014.pdf', result, ms: Math.max(1, Math.round(performance.now() - t0)), sample: true });
  }

  const r = state.result;
  const reqs = useMemo(() => {
    if (!r) return [];
    return r.requirements.filter((x) => (kind === 'all' || x.kind === kind) && (!q || x.text.toLowerCase().includes(q.toLowerCase())));
  }, [r, kind, q]);

  return (
    <section id="scanner" className="relative bg-night py-24 text-[#ece9e0] md:py-32" aria-labelledby="scanner-h">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="reveal font-mono text-xs text-[#a0a69e]">Live on this page</p>
            <h2 id="scanner-h" className="h-display reveal mt-4 text-4xl md:text-5xl">Find your page 87 in seconds.</h2>
            <p className="reveal mt-6 text-lg leading-relaxed text-[#a0a69e]">Drop a tender, RFP or RFQ. The Tenderwise scanner reads every page and lists each “must”, “shall” and “will be disqualified”, the compliance documents it asks for, and every date, each linked to its page. It runs entirely in your browser, so nothing is uploaded.</p>
            <ul className="reveal mt-8 space-y-3 text-[15px]">
              {[[ShieldCheck, 'Runs on your device. No upload, no account.'], [ListChecks, 'Pass/fail clauses first, in red.'], [Download, 'Download the checklist as a spreadsheet.']].map(([I, t]) => (
                <li key={t} className="flex items-center gap-3"><I size={18} className="text-[#f2cf3c]" /> {t}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#17201c] p-4 sm:p-6">
              {state.status !== 'done' && (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); runFile(e.dataTransfer.files[0]); }}
                  className={`relative grid min-h-[300px] place-items-center overflow-hidden rounded-xl border-2 border-dashed p-8 text-center transition ${drag ? 'border-[#f2cf3c] bg-[#f2cf3c]/5' : 'border-white/15'}`}
                >
                  {state.status === 'loading' ? (
                    <div className="w-full max-w-sm">
                      <div className="relative mx-auto h-36 w-28 overflow-hidden rounded-md bg-[#f4f1ea]">
                        <div className="absolute inset-x-3 top-4 space-y-2" aria-hidden="true">{[...Array(9)].map((_, i) => <div key={i} className="h-1.5 rounded bg-[#d9d2c2]" style={{ width: `${60 + ((i * 37) % 40)}%` }} />)}</div>
                        <div className="absolute inset-x-0 h-8 animate-scan bg-gradient-to-b from-transparent via-[#f2cf3c]/70 to-transparent" />
                      </div>
                      <p className="mt-5 flex items-center justify-center gap-2 text-sm"><Loader2 size={16} className="animate-spin" /> Reading {state.name}</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#f2cf3c] transition-all" style={{ width: state.progress[1] ? `${(state.progress[0] / state.progress[1]) * 100}%` : '8%' }} /></div>
                      <p className="mt-2 font-mono text-xs text-[#a0a69e]">page {state.progress[0]} of {state.progress[1] || '…'}</p>
                    </div>
                  ) : (
                    <div>
                      <UploadCloud size={36} className="mx-auto text-[#f2cf3c] animate-float" />
                      <p className="mt-4 font-display text-2xl">Drop a tender PDF here</p>
                      <p className="mt-2 text-sm text-[#a0a69e]">Typed PDFs up to 60 MB. Read on your device.</p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button onClick={() => input.current?.click()} className="btn bg-[#f2cf3c] text-[#161a17] hover:-translate-y-0.5"><FileText size={17} /> Choose a PDF</button>
                        <button onClick={runSample} className="btn border border-white/20 hover:bg-white/5">Try a sample tender</button>
                      </div>
                      <input ref={input} type="file" accept="application/pdf,.pdf" className="sr-only" aria-label="Choose a tender PDF" onChange={(e) => runFile(e.target.files[0])} />
                      {state.status === 'error' && <p role="alert" className="mx-auto mt-5 flex max-w-md items-start gap-2 rounded-lg bg-[#f06652]/15 p-3 text-left text-sm text-[#ffb4a8]"><AlertTriangle size={16} className="mt-0.5 shrink-0" /> {state.message}</p>}
                    </div>
                  )}
                </div>
              )}

              {state.status === 'done' && r && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs text-[#a0a69e]">{state.name}{state.sample && ' · sample data'}</p>
                      <p className="font-display text-xl">{r.stats.pages} pages read in {state.ms < 1000 ? `${state.ms} ms` : `${(state.ms / 1000).toFixed(1)} s`}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => toCsv(r, state.name)} className="btn !px-4 !py-2 bg-[#f2cf3c] text-sm text-[#161a17]"><Download size={15} /> Checklist .csv</button>
                      <button onClick={() => { setState({ status: 'idle' }); setKind('all'); setQ(''); }} className="btn !px-4 !py-2 border border-white/20 text-sm">New scan</button>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[['Pass/fail', r.stats.passfail, 'text-[#f06652]'], ['Requirements', r.stats.requirements, ''], ['Documents', r.stats.documents, 'text-[#f2cf3c]'], ['Dates', r.stats.dates, 'text-[#58be8c]']].map(([l, v, c]) => (
                      <div key={l} className="rounded-xl bg-white/5 p-3"><p className={`font-display text-3xl ${c}`}>{v}</p><p className="text-xs text-[#a0a69e]">{l}</p></div>
                    ))}
                  </div>

                  <div role="tablist" aria-label="Scan results" className="mt-5 flex gap-1 rounded-full bg-white/5 p-1 text-sm">
                    {[['requirements', 'Requirements', ListChecks], ['documents', 'Documents', FolderCheck], ['dates', 'Dates', CalendarClock]].map(([k, l, I]) => (
                      <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 transition ${tab === k ? 'bg-[#f4f1ea] text-[#161a17]' : 'text-[#a0a69e] hover:text-white'}`}><I size={15} /><span className="hidden sm:inline">{l}</span></button>
                    ))}
                  </div>

                  <div className="mt-4 max-h-[420px] overflow-auto pr-1">
                    {tab === 'requirements' && (
                      <>
                        <div className="sticky top-0 z-10 flex flex-wrap gap-2 bg-[#17201c] pb-3">
                          <label className="relative min-w-[160px] flex-1"><Search size={15} className="absolute left-3 top-2.5 text-[#a0a69e]" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clauses" aria-label="Search clauses" className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#f2cf3c]" /></label>
                          {['all', 'passfail', 'required', 'scored', 'optional'].map((k) => (
                            <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`rounded-full border px-3 py-1.5 text-xs transition ${kind === k ? 'border-[#f2cf3c] bg-[#f2cf3c]/15 text-[#f2cf3c]' : 'border-white/10 text-[#a0a69e]'}`}>{k === 'all' ? 'All' : KIND_LABEL[k]}</button>
                          ))}
                        </div>
                        <ul className="space-y-2">
                          {reqs.map((x) => (
                            <li key={x.id} className="rounded-xl border border-white/10 bg-white/[.03] p-3 text-sm">
                              <div className="flex items-center gap-2"><span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${KIND_STYLE[x.kind].replace('text-ink', 'text-[#ece9e0]').replace('bg-ink/5', 'bg-white/5').replace('border-line', 'border-white/15')}`}>{KIND_LABEL[x.kind]}</span><span className="font-mono text-[11px] text-[#a0a69e]">page {x.page} · “{x.keyword.toLowerCase()}”</span></div>
                              <p className="mt-1.5 leading-relaxed text-[#d8d5cc]">{x.text}</p>
                            </li>
                          ))}
                          {!reqs.length && <li className="p-6 text-center text-sm text-[#a0a69e]">No clauses match this filter.</li>}
                        </ul>
                      </>
                    )}
                    {tab === 'documents' && (
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {r.documents.map((d) => (
                          <li key={d.key} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[.03] p-3 text-sm">
                            <span>{d.label}{d.mandatory && <span className="ml-2 text-[11px] text-[#f06652]">mandatory</span>}</span><span className="font-mono text-[11px] text-[#a0a69e]">p. {d.pages.join(', ')}</span>
                          </li>
                        ))}
                        {!r.documents.length && <li className="p-6 text-sm text-[#a0a69e]">No standard compliance documents mentioned.</li>}
                      </ul>
                    )}
                    {tab === 'dates' && (
                      <ul className="space-y-2">
                        {r.dates.map((d, i) => (
                          <li key={i} className="rounded-xl border border-white/10 bg-white/[.03] p-3 text-sm">
                            <div className="flex flex-wrap items-center gap-2"><span className="font-semibold text-[#58be8c]">{d.date}</span><span className="text-xs text-[#a0a69e]">{d.label} · page {d.page}</span></div>
                            <p className="mt-1 text-[#bdbab1]">{d.context}</p>
                          </li>
                        ))}
                        {!r.dates.length && <li className="p-6 text-sm text-[#a0a69e]">No dates found.</li>}
                      </ul>
                    )}
                  </div>
                  <p className="mt-4 text-xs text-[#a0a69e]">The scanner finds requirement language with rules, not judgement. Always confirm against the clause on the cited page.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
