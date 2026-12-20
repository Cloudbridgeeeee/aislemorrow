import { useMemo, useState, useEffect } from 'react';
import { LayoutDashboard, ListChecks, FileStack, TableProperties, Search, X, Sparkles, CircleAlert, CircleCheck, CircleDashed, ChevronRight, BookOpenText } from 'lucide-react';
import { workspace, sampleTender } from '../data/sample.js';
import { KIND_LABEL } from '../lib/scanner.js';

const STATUS = {
  done: { label: 'Done', icon: CircleCheck, cls: 'text-go' },
  progress: { label: 'In progress', icon: CircleDashed, cls: 'text-[#b88a00] dark:text-mark' },
  missing: { label: 'Missing', icon: CircleAlert, cls: 'text-stop' },
};
const NEXT = { missing: 'progress', progress: 'done', done: 'missing' };
const KIND_CLS = { passfail: 'bg-stop/10 text-stop', required: 'bg-ink/5', scored: 'bg-go/10 text-go', optional: 'bg-mark/25' };
const OWNERS = ['Bidemi', 'Tolu', 'Chidi', 'Emeka'];

function Ring({ value }) {
  const c = 2 * Math.PI * 42;
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90" aria-label={`${value}% ready`} role="img">
      <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className="stroke-line" />
      <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-go transition-[stroke-dashoffset] duration-700" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
    </svg>
  );
}

export default function Workspace() {
  const [view, setView] = useState('overview');
  const [items, setItems] = useState(workspace.requirements);
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [passFirst, setPassFirst] = useState(true);
  const [open, setOpen] = useState(null);
  const [tender, setTender] = useState(workspace.tenders[0].id);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ready = Math.round((items.filter((i) => i.status === 'done').length / items.length) * 100);
  const pfMissing = items.filter((i) => i.kind === 'passfail' && i.status !== 'done');
  const rows = useMemo(() => {
    const order = { passfail: 0, required: 1, scored: 2, optional: 3 };
    let r = items.filter((i) => (filter === 'all' || i.kind === filter || i.status === filter) && (!q || (i.text + i.owner + i.clause).toLowerCase().includes(q.toLowerCase())));
    if (passFirst) r = [...r].sort((a, b) => order[a.kind] - order[b.kind]);
    return r;
  }, [items, filter, q, passFirst]);

  const cycle = (id) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, status: NEXT[x.status] } : x)));
  const setOwner = (id, owner) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, owner } : x)));
  const current = workspace.tenders.find((t) => t.id === tender);
  const openItem = items.find((i) => i.id === open);
  const sourcePage = openItem && sampleTender.pages.find((p) => p.page === openItem.page);

  const NAVS = [['overview', 'Overview', LayoutDashboard], ['requirements', 'Requirements', ListChecks], ['matrix', 'Compliance matrix', TableProperties], ['outline', 'Response outline', FileStack]];

  return (
    <section id="product" className="py-24 md:py-32" aria-labelledby="product-h">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow reveal">The bid workspace</p>
          <h2 id="product-h" className="h-display reveal mt-4 text-4xl md:text-6xl">One checklist. Every owner. Ready to submit.</h2>
          <p className="reveal mt-6 text-lg text-muted">Click around. Change a status, reassign an owner, open a clause to see the page it came from. This is the workspace your team uses from the day a tender is bought to the day it’s submitted.</p>
        </div>

        <div className="reveal-scale mt-14 overflow-hidden rounded-[22px] border border-line bg-card shadow-page">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-stop/70" /><span className="h-3 w-3 rounded-full bg-mark" /><span className="h-3 w-3 rounded-full bg-go/70" />
            <span className="ml-3 truncate font-mono text-xs text-muted">app.tenderwise.site / {workspace.company}</span>
            <span className="ml-auto rounded-full bg-mark/30 px-2 py-0.5 text-[11px] font-medium">Sample data</span>
          </div>
          <div className="grid lg:grid-cols-[250px_1fr]">
            <aside className="border-b border-line p-3 lg:border-b-0 lg:border-r">
              <nav aria-label="Workspace" className="flex gap-1 overflow-x-auto lg:flex-col">
                {NAVS.map(([k, l, I]) => (
                  <button key={k} onClick={() => setView(k)} aria-current={view === k ? 'page' : undefined} className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition ${view === k ? 'bg-ink text-paper' : 'text-muted hover:bg-paper hover:text-ink'}`}><I size={16} /> {l}</button>
                ))}
              </nav>
              <p className="mt-6 hidden px-3 font-mono text-[11px] text-muted lg:block">Open tenders</p>
              <ul className="mt-2 hidden space-y-1 lg:block">
                {workspace.tenders.map((t) => (
                  <li key={t.id}><button onClick={() => setTender(t.id)} className={`w-full rounded-xl px-3 py-2.5 text-left text-[13px] transition ${tender === t.id ? 'bg-paper ring-1 ring-line' : 'hover:bg-paper'}`}>
                    <span className="block truncate font-medium">{t.title}</span>
                    <span className="mt-1 flex items-center gap-2"><span className="h-1 flex-1 overflow-hidden rounded bg-line"><span className="block h-full bg-go" style={{ width: `${t.id === 'T-014' ? ready : t.ready}%` }} /></span><span className="font-mono text-[10px] text-muted">{t.due.slice(5)}</span></span>
                  </button></li>
                ))}
              </ul>
            </aside>

            <div className="min-h-[560px] p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div><p className="font-mono text-[11px] text-muted">{current.id} · {current.buyer}</p><h3 className="font-display text-2xl">{current.title}</h3></div>
                <div className="flex gap-2 text-xs"><span className="chip">Due {new Date(current.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span className="chip">{current.pages} pages</span><span className="chip">{current.value}</span></div>
              </div>

              {tender !== 'T-014' ? (
                <div className="grid min-h-[380px] place-items-center rounded-2xl border border-dashed border-line text-center text-sm text-muted">
                  <div><p className="font-display text-xl text-ink">{current.stage}: {current.ready}% ready</p><p className="mt-2">The sample includes the full checklist for the outpatient-block tender only.</p><button className="btn-ghost mt-4 !py-2 text-sm" onClick={() => setTender('T-014')}>Open the outpatient-block tender</button></div>
                </div>
              ) : view === 'overview' ? (
                <div className="grid gap-4 xl:grid-cols-3">
                  <div className="rounded-2xl border border-line bg-paper/50 p-5">
                    <p className="text-sm text-muted">Bid readiness</p>
                    <div className="relative mt-2 grid place-items-center"><Ring value={ready} /><span className="absolute font-display text-3xl">{ready}%</span></div>
                    <p className={`mt-3 text-center text-sm ${pfMissing.length ? 'text-stop' : 'text-go'}`}>{pfMissing.length ? `${pfMissing.length} pass/fail items open` : 'All pass/fail items complete'}</p>
                  </div>
                  <div className="space-y-3 xl:col-span-2">
                    {workspace.insights.map((ins) => (
                      <div key={ins.title} className="flex gap-3 rounded-2xl border border-line p-4">
                        <Sparkles size={18} className={`mt-0.5 shrink-0 ${ins.tone === 'stop' ? 'text-stop' : ins.tone === 'go' ? 'text-go' : 'text-[#b88a00] dark:text-mark'}`} />
                        <div><p className="font-medium">{ins.title}</p><p className="mt-1 text-sm text-muted">{ins.body}</p></div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-line p-4 xl:col-span-2">
                    <p className="text-sm font-medium">By type</p>
                    <div className="mt-4 space-y-3">
                      {['passfail', 'required', 'scored', 'optional'].map((k) => {
                        const all = items.filter((i) => i.kind === k); const done = all.filter((i) => i.status === 'done').length;
                        return (
                          <button key={k} className="group flex w-full items-center gap-3 text-left text-sm" onClick={() => { setFilter(k); setView('requirements'); }}>
                            <span className="w-24 text-muted group-hover:text-ink">{KIND_LABEL[k]}</span>
                            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-line"><span className={`block h-full rounded-full transition-all duration-700 ${k === 'passfail' ? 'bg-stop' : k === 'scored' ? 'bg-go' : k === 'optional' ? 'bg-mark' : 'bg-ink'}`} style={{ width: `${(done / all.length) * 100}%` }} /></span>
                            <span className="w-10 text-right font-mono text-xs">{done}/{all.length}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-line p-4">
                    <p className="text-sm font-medium">Activity</p>
                    <ul className="mt-3 space-y-3 text-[13px]">
                      {workspace.activity.map((a, i) => (<li key={i} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" /><span><b className="font-medium">{a.who}</b> {a.what} <span className="text-muted">· {a.when}</span></span></li>))}
                    </ul>
                  </div>
                </div>
              ) : view === 'requirements' ? (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="relative min-w-[180px] flex-1"><Search size={15} className="absolute left-3 top-2.5 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search requirement, owner or clause" aria-label="Search requirements" className="w-full rounded-full border border-line bg-paper py-2 pl-9 pr-3 text-sm outline-none focus:border-ink" /></label>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter" className="rounded-full border border-line bg-paper px-3 py-2 text-sm">
                      <option value="all">All types</option>{Object.entries(KIND_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                      <option value="missing">Status: missing</option><option value="progress">Status: in progress</option><option value="done">Status: done</option>
                    </select>
                    <button role="switch" aria-checked={passFirst} onClick={() => setPassFirst(!passFirst)} className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-sm">
                      <span className={`relative h-4 w-7 rounded-full transition ${passFirst ? 'bg-stop' : 'bg-line'}`}><span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-transform ${passFirst ? 'translate-x-3.5' : 'translate-x-0.5'}`} /></span>Pass/fail first
                    </button>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead className="font-mono text-[11px] text-muted"><tr className="border-b border-line"><th className="py-2 font-normal">Requirement</th><th className="font-normal">Type</th><th className="font-normal">Source</th><th className="font-normal">Owner</th><th className="font-normal">Status</th><th /></tr></thead>
                      <tbody>
                        {rows.map((r) => { const S = STATUS[r.status]; return (
                          <tr key={r.id} className="border-b border-line/70 transition hover:bg-paper/70">
                            <td className="py-3 pr-3">{r.text}</td>
                            <td><span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${KIND_CLS[r.kind]}`}>{KIND_LABEL[r.kind]}</span></td>
                            <td className="font-mono text-xs">p.{r.page} §{r.clause}</td>
                            <td><select value={r.owner} onChange={(e) => setOwner(r.id, e.target.value)} aria-label={`Owner for ${r.text}`} className="rounded-lg border border-transparent bg-transparent py-1 text-sm hover:border-line">{OWNERS.map((o) => <option key={o}>{o}</option>)}</select></td>
                            <td><button onClick={() => cycle(r.id)} title="Click to change status" className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium transition hover:bg-paper active:scale-95 ${S.cls}`}><S.icon size={15} /> {S.label}</button></td>
                            <td><button onClick={() => setOpen(r.id)} aria-label={`Open source for ${r.text}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-paper"><BookOpenText size={16} /></button></td>
                          </tr>); })}
                      </tbody>
                    </table>
                    {!rows.length && <p className="p-8 text-center text-sm text-muted">Nothing matches. Clear the search or filter.</p>}
                  </div>
                </div>
              ) : view === 'matrix' ? (
                <div className="overflow-x-auto">
                  <p className="mb-4 text-sm text-muted">Where your proposal meets each requirement, and where it doesn’t yet.</p>
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="font-mono text-[11px] text-muted"><tr className="border-b border-line"><th className="py-2 font-normal">Clause</th><th className="font-normal">Requirement</th><th className="font-normal">Our response</th><th className="font-normal">Compliance</th></tr></thead>
                    <tbody>
                      {items.map((r) => (
                        <tr key={r.id} className="border-b border-line/70">
                          <td className="py-3 font-mono text-xs">§{r.clause}</td><td className="pr-3">{r.text}</td>
                          <td className="pr-3 text-muted">{r.status === 'done' ? (r.doc ? `Attached: ${r.doc.toUpperCase()} file, vol. 1` : 'Section drafted') : r.status === 'progress' ? 'Being prepared' : '—'}</td>
                          <td><span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${r.status === 'done' ? 'bg-go/10 text-go' : r.status === 'progress' ? 'bg-mark/25' : 'bg-stop/10 text-stop'}`}>{r.status === 'done' ? 'Complies' : r.status === 'progress' ? 'Partial' : 'Gap'}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid gap-4 lg:grid-cols-2">
                  <ol className="space-y-2">
                    {[['1', 'Cover letter and bid submission form', 'p.87 §87.4', 'Pass/fail'], ['2', 'Mandatory documents volume', 'p.87 §87.1–87.2', 'Pass/fail'], ['3', 'Methodology and work programme', 'p.41 §41.2 · 25 pts', 'Scored'], ['4', 'Similar jobs, last five years', 'p.41 §41.3 · 20 pts', 'Scored'], ['5', 'Key personnel and COREN registration', 'p.41 §41.4 · 15 pts', 'Scored'], ['6', 'Equipment schedule', 'p.41 §41.5 · 10 pts', 'Scored'], ['7', 'Financial bid: priced BOQ', 'p.102 §102.3', 'Pass/fail']].map(([n, t, s, k]) => (
                      <li key={n} className="flex items-center gap-3 rounded-xl border border-line p-3 text-sm transition hover:translate-x-1"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs text-paper">{n}</span><span className="flex-1"><span className="block font-medium">{t}</span><span className="font-mono text-[11px] text-muted">{s}</span></span><span className={`text-[11px] ${k === 'Scored' ? 'text-go' : 'text-stop'}`}>{k}</span><ChevronRight size={15} className="text-muted" /></li>
                    ))}
                  </ol>
                  <div className="ruled rounded-2xl border border-line bg-paper/60 p-5 text-sm leading-7">
                    <p className="font-mono text-[11px] text-muted">Draft · Section 3 · follows evaluation order on p.41</p>
                    <p className="mt-2 font-display text-lg">3. Methodology and work programme</p>
                    <p>3.1 Mobilisation and site setup within the outpatient block programme <span className="rounded bg-mark/40 px-1 font-mono text-[11px]">your input: start date</span></p>
                    <p>3.2 Electrical first fix, containment and cabling to NIS standards (p.63)</p>
                    <p>3.3 Mechanical: ventilation, plumbing interfaces, testing and commissioning</p>
                    <p>3.4 Defects liability: 12 months (p.63)</p>
                    <p className="mt-3 flex items-start gap-2 rounded-lg bg-card p-2 text-xs text-muted"><Sparkles size={14} className="mt-0.5 shrink-0" /> Tenderwise drafts structure only. It never invents experience, certificates or figures: those come from your team.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {openItem && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="src-h" onClick={() => setOpen(null)}>
          <div className="panel w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3"><div><p className="font-mono text-xs text-muted">Source · page {openItem.page} · clause {openItem.clause}</p><h3 id="src-h" className="mt-1 font-display text-xl">{openItem.text}</h3></div><button onClick={() => setOpen(null)} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-paper"><X size={18} /></button></div>
            <div className="mt-5 rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed">
              <p className="font-mono text-[11px] text-muted">{sampleTender.ref} · p.{openItem.page}</p>
              <p className="mt-2 is-in">{sourcePage ? sourcePage.text.split(/(?<=\.)\s/).map((s, i) => { const hit = openItem.text.split(' ').slice(0, 2).every((w) => s.toLowerCase().includes(w.toLowerCase().replace(/[^a-z]/g, ''))); return <span key={i} className={hit ? 'hl is-in' : ''}>{s} </span>; }) : 'Page text not in sample.'}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><button className="btn-primary !py-2 text-sm" onClick={() => { cycle(openItem.id); }}>Mark as {STATUS[NEXT[openItem.status]].label.toLowerCase()}</button><button className="btn-ghost !py-2 text-sm" onClick={() => setOpen(null)}>Close</button></div>
          </div>
        </div>
      )}
    </section>
  );
}
