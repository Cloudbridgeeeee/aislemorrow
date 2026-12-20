import { useState, useRef, useEffect } from 'react';
import { FileSearch, ShieldAlert, CalendarClock, UsersRound, FileOutput, Quote, Upload, ScanText, Brain, ClipboardCheck, Send, HardHat, Zap, Laptop, Truck, Check, Minus, X, ArrowRight, Mail, Plus, Building2 } from 'lucide-react';
import Linkedin from './LinkedinIcon.jsx';
import { Link } from '../lib/router.jsx';
import { founders, company, awsServices } from '../data/company.js';
import { useInView, useCountUp } from '../lib/hooks.js';

/* ---------- Features (bento, varied visuals) ---------- */
export function Features() {
  return (
    <section id="features" className="py-24 md:py-32" aria-labelledby="features-h">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-6"><p className="eyebrow reveal">What Tenderwise does</p><h2 id="features-h" className="h-display reveal mt-4 text-4xl md:text-5xl">From tender PDF to a plan your team can finish.</h2></div>
          <p className="reveal self-end text-lg text-muted md:col-span-5 md:col-start-8">Upload a tender, RFP or request for quotation. Tenderwise turns it into three things: every requirement with its page, every deadline and document with an owner, and a response that answers what was asked.</p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <article className="reveal panel group relative overflow-hidden p-6 md:col-span-4">
            <FileSearch className="text-go" /><h3 className="mt-4 font-display text-2xl">Every requirement, found</h3>
            <p className="mt-2 max-w-md text-muted">Each “must”, “shall” and “will be disqualified” is pulled out, sorted into pass/fail, scored and optional, and linked to the exact page and clause it came from.</p>
            <div className="mt-6 space-y-2 font-mono text-[12px]">
              {[['p.87 §87.1', 'Bids must include a bid security…', 'stop'], ['p.41 §41.2', 'Methodology… carries 25 points', 'go'], ['p.12 §12.3', 'Bidders should attend the site visit', 'mark']].map(([p, t, c], i) => (
                <div key={p} className="flex items-center gap-3 rounded-lg border border-line bg-paper/70 px-3 py-2 transition duration-500 group-hover:translate-x-2" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className={`h-2 w-2 rounded-full ${c === 'stop' ? 'bg-stop' : c === 'go' ? 'bg-go' : 'bg-mark'}`} /><span className="text-muted">{p}</span><span className="truncate">{t}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="reveal panel relative overflow-hidden p-6 md:col-span-2" style={{ '--d': '80ms' }}>
            <ShieldAlert className="text-stop" /><h3 className="mt-4 font-display text-2xl">What disqualifies you, first</h3>
            <p className="mt-2 text-muted">Pass/fail items sit at the top in red, because those are the ones that end a bid.</p>
            <div className="mt-6 rounded-xl bg-stop/10 p-4 text-sm text-stop"><b>3 open</b> · bid can’t be submitted yet</div>
          </article>
          <article className="reveal panel p-6 md:col-span-2" style={{ '--d': '0ms' }}>
            <CalendarClock className="text-[#b88a00] dark:text-mark" /><h3 className="mt-4 font-display text-2xl">Every date, tracked</h3>
            <p className="mt-2 text-muted">Submission, opening, clarification window, site visit and bid validity, with reminders to owners.</p>
            <div className="mt-5 flex gap-1.5" aria-hidden="true">{['22 Dec', '3 Jan', '14 Jan'].map((d, i) => <div key={d} className={`flex-1 rounded-lg p-2 text-center text-[11px] ${i === 2 ? 'bg-ink text-paper' : 'bg-paper'}`}><b className="block font-display text-base">{d.split(' ')[0]}</b>{d.split(' ')[1]}</div>)}</div>
          </article>
          <article className="reveal panel p-6 md:col-span-2" style={{ '--d': '80ms' }}>
            <UsersRound className="text-go" /><h3 className="mt-4 font-display text-2xl">Built for a team of three</h3>
            <p className="mt-2 text-muted">Assign each document and section, see who’s blocking, and know at a glance if the bid is ready.</p>
            <div className="mt-5 flex -space-x-2" aria-hidden="true">{['B', 'T', 'C', 'E'].map((x, i) => <span key={x} className="grid h-9 w-9 place-items-center rounded-full border-2 border-card bg-ink text-xs text-paper" style={{ opacity: 1 - i * 0.15 }}>{x}</span>)}</div>
          </article>
          <article className="reveal panel p-6 md:col-span-2" style={{ '--d': '160ms' }}>
            <FileOutput className="text-ink" /><h3 className="mt-4 font-display text-2xl">Exports that answer the brief</h3>
            <p className="mt-2 text-muted">The checklist, a requirement-by-requirement compliance matrix and a response outline in the evaluation order.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">{['checklist.xlsx', 'matrix.docx', 'outline.docx'].map((f) => <span key={f} className="chip font-mono">{f}</span>)}</div>
          </article>
          <article className="reveal relative overflow-hidden rounded-2xl bg-ink p-6 text-paper md:col-span-6 md:p-10">
            <Quote className="text-mark" size={28} />
            <p className="mt-4 max-w-3xl font-display text-2xl leading-snug md:text-4xl">It stays honest. Tenderwise organises and drafts. It never invents experience, certificates or numbers, and your team approves everything before submission.</p>
            <p className="mt-6 font-mono text-xs text-paper/60">Our product rule, written into the Terms</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
const STEPS = [
  { icon: Upload, title: 'Upload the tender', body: 'The tender PDF, addenda and the BOQ template. Scanned pages are fine.', tag: 'Amazon S3' },
  { icon: ScanText, title: 'Tenderwise reads every page', body: 'Text, tables and forms are read with their page and position, so nothing is lost from a scanned annex.', tag: 'Amazon Textract' },
  { icon: Brain, title: 'Requirements, deadlines and criteria are pulled out', body: 'Each clause is classified as pass/fail, scored or optional, with its page reference. Claude on Amazon Bedrock does the reading; rules double-check the dates and documents.', tag: 'Amazon Bedrock' },
  { icon: ClipboardCheck, title: 'Your team reviews and assigns', body: 'Confirm each item, give it an owner and a date. Nothing is final until a person approves it.', tag: 'Your team' },
  { icon: Send, title: 'Export and submit', body: 'Download the checklist, the compliance matrix and the response outline. Submit knowing page 87 is covered.', tag: 'You' },
];
export function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="how" className="border-y border-line bg-card/50 py-24 md:py-32" aria-labelledby="how-h">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow reveal">How it works</p>
          <h2 id="how-h" className="h-display reveal mt-4 text-4xl md:text-5xl">Five steps between the PDF and a bid you can stand behind.</h2>
          <div className="reveal mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-paper p-6 lg:block">
            {(() => { const S = STEPS[active]; return (
              <div key={active} className="reveal is-in flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><span className="font-mono text-6xl text-line">0{active + 1}</span><span className="chip">{S.tag}</span></div>
                <div><S.icon size={40} className="text-go" /><p className="mt-4 font-display text-3xl">{S.title}</p></div>
                <div className="flex gap-1.5">{STEPS.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-ink' : 'bg-line'}`} />)}</div>
              </div>); })()}
          </div>
        </div>
        <ol className="space-y-4 lg:col-span-6 lg:col-start-7">
          {STEPS.map((s, i) => (
            <li key={s.title} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} tabIndex={0}
              className={`reveal cursor-default rounded-2xl border p-6 transition-all duration-300 ${active === i ? 'border-ink bg-card shadow-page' : 'border-line'}`} style={{ '--d': `${i * 60}ms` }}>
              <div className="flex items-center gap-4"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors ${active === i ? 'bg-ink text-paper' : 'bg-paper'}`}><s.icon size={20} /></span><div><p className="font-mono text-[11px] text-muted">Step {i + 1} · {s.tag}</p><h3 className="font-display text-xl">{s.title}</h3></div></div>
              <p className="mt-3 pl-[60px] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Who it's for ---------- */
const SEGMENTS = [
  { key: 'em', img: '/images/electrician.jpg', alt: 'An electrician in a hard hat testing wiring at a distribution board', icon: Zap, label: 'Electrical & mechanical', who: 'Installation contractors bidding for hospitals, schools, estates and industrial sites.', pain: 'Tenders mix technical specs, COREN and personnel requirements with long compliance lists and BOQ formats.', use: 'Upload the tender and BOQ, assign certificates to the admin lead and the methodology to the engineer, track readiness daily.', win: 'Technical work gets judged on its merit because the pass/fail list is closed early.' },
  { key: 'build', img: '/images/construction.jpg', alt: 'Construction workers in hi-vis vests on a reinforced concrete deck', icon: HardHat, label: 'Construction', who: 'Small and mid-size builders bidding for public works and private developments.', pain: 'Bid securities, site visits, addenda and validity periods are spread across 100+ pages and several documents.', use: 'Every date goes on one timeline with reminders; addenda are compared to the original so changes are flagged.', win: 'No missed site visit or clarification window, no outdated BOQ format.' },
  { key: 'it', img: '/images/drawings.jpg', alt: 'An engineer marking up technical drawings at a desk', icon: Laptop, label: 'IT & consulting', who: 'Firms answering RFPs for systems, advisory and managed services.', pain: 'Scored criteria and weightings decide the win, but the response often follows the firm’s template, not the evaluator’s.', use: 'The response outline follows the evaluation order and weights, with gaps shown before drafting starts.', win: 'A proposal an evaluator can score line by line.' },
  { key: 'supply', img: '/images/signing.jpg', alt: 'A hand signing a bid document', icon: Truck, label: 'Supplies & logistics', who: 'Suppliers responding to RFQs and framework tenders from agencies and corporates.', pain: 'Many short RFQs, each with its own documents, delivery terms and deadlines.', use: 'Scan each RFQ in seconds, reuse your document vault, and see every open deadline across tenders.', win: 'More bids submitted, fewer rejected on paperwork.' },
];
export function WhoFor() {
  const [seg, setSeg] = useState(SEGMENTS[0].key);
  const s = SEGMENTS.find((x) => x.key === seg);
  return (
    <section id="who" className="py-24 md:py-32" aria-labelledby="who-h">
      <div className="wrap">
        <p className="eyebrow reveal">Who it’s for</p>
        <h2 id="who-h" className="h-display reveal mt-4 max-w-3xl text-4xl md:text-5xl">SMEs where one contract changes the year, and there’s no bid team.</h2>
        <div role="tablist" aria-label="Industries" className="reveal mt-10 flex flex-wrap gap-2">
          {SEGMENTS.map((x) => (
            <button key={x.key} role="tab" aria-selected={seg === x.key} onClick={() => setSeg(x.key)} className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${seg === x.key ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'}`}><x.icon size={16} /> {x.label}</button>
          ))}
        </div>
        <div key={seg} className="mt-6 grid gap-4 lg:grid-cols-12">
          <figure className="relative overflow-hidden rounded-2xl lg:col-span-4" style={{ animation: 'fadeUp .6s cubic-bezier(.23,1,.32,1) both' }}>
            <img src={s.img} alt={s.alt} loading="lazy" width="1200" height="800" className="h-64 w-full object-cover transition-transform duration-[1.2s] hover:scale-105 lg:h-full" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">{s.label}</figcaption>
          </figure>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {[['Who they are', s.who], ['The problem', s.pain], ['How they use Tenderwise', s.use], ['What changes', s.win]].map(([h, b], i) => (
            <div key={h} className={`rounded-2xl p-6 ${i === 3 ? 'bg-go text-white' : 'border border-line bg-card'}`} style={{ animation: `fadeUp .6s cubic-bezier(.23,1,.32,1) ${i * 80}ms both` }}>
              <p className={`font-mono text-[11px] ${i === 3 ? 'text-white/70' : 'text-muted'}`}>{h}</p><p className="mt-3 text-[15px] leading-relaxed">{b}</p>
            </div>
          ))}
        </div>
        </div>
        <style>{'@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'}</style>
      </div>
    </section>
  );
}

/* ---------- Compare ---------- */
const ROWS = [
  ['Finds pass/fail clauses and shows them first', 'y', 'm', 'p', 'm'],
  ['Every item linked to its page and clause', 'y', 'n', 'p', 'y'],
  ['Knows Nigerian compliance documents (CAC, TCC, BPP IRR, PenCom, ITF, NSITF)', 'y', 'm', 'n', 'n'],
  ['Reads scanned tenders', 'y', 'y', 'p', 'y'],
  ['Owners, due dates and readiness for a small team', 'y', 'm', 'n', 'y'],
  ['Never invents experience or certificates', 'y', 'y', 'n', 'p'],
  ['Priced and supported for SMEs', 'y', 'y', 'y', 'n'],
];
const COLS = ['Tenderwise', 'Spreadsheet & highlighter', 'Generic AI chat', 'Enterprise RFP suites'];
const Cell = ({ v }) => v === 'y' ? <Check size={18} className="mx-auto text-go" aria-label="Yes" /> : v === 'n' ? <X size={18} className="mx-auto text-stop" aria-label="No" /> : v === 'p' ? <span className="text-xs text-muted">Partly</span> : <span className="text-xs text-muted">Manual</span>;
export function Compare() {
  const [col, setCol] = useState(1);
  return (
    <section id="compare" className="bg-card/50 py-24 md:py-32" aria-labelledby="compare-h">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12"><div className="md:col-span-7"><p className="eyebrow reveal">Why it’s different</p><h2 id="compare-h" className="h-display reveal mt-4 text-4xl md:text-5xl">It points to the source. So your team checks in one click.</h2></div>
          <p className="reveal self-end text-muted md:col-span-4 md:col-start-9">Enterprise RFP tools are built for large sales teams answering security questionnaires. A general AI chat can summarise a tender, but it can’t show you where each answer came from, and it may confidently miss a clause. Tenderwise is built for the pass/fail check a public tender starts with.</p></div>
        <div className="reveal mt-12 overflow-hidden rounded-2xl border border-line bg-card">
          <div className="flex gap-1 border-b border-line p-2 md:hidden" role="tablist" aria-label="Compare with">{COLS.slice(1).map((c, i) => <button key={c} role="tab" aria-selected={col === i + 1} onClick={() => setCol(i + 1)} className={`flex-1 rounded-lg px-2 py-2 text-xs ${col === i + 1 ? 'bg-ink text-paper' : ''}`}>{c}</button>)}</div>
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-line"><th className="p-4 font-normal text-muted">Capability</th>{COLS.map((c, i) => <th key={c} className={`p-4 text-center font-medium ${i === 0 ? 'bg-ink text-paper' : ''} ${i > 0 && i !== col ? 'hidden md:table-cell' : ''}`}>{c}</th>)}</tr></thead>
            <tbody>{ROWS.map(([label, ...vals]) => (<tr key={label} className="border-b border-line/70 last:border-0"><td className="p-4">{label}</td>{vals.map((v, i) => <td key={i} className={`p-4 text-center ${i === 0 ? 'bg-ink/[.04]' : ''} ${i > 0 && i !== col ? 'hidden md:table-cell' : ''}`}><Cell v={v} /></td>)}</tr>))}</tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted">Our assessment of each approach in general, not of any named product. Scanned-tender reading and team features are part of the Tenderwise workspace; the free scanner reads typed PDFs.</p>
      </div>
    </section>
  );
}

/* ---------- AWS summary on the home page ---------- */
export function AwsSummary() {
  const stages = [['Collect', 'Amazon S3'], ['Read', 'Amazon Textract'], ['Orchestrate', 'Step Functions + Lambda'], ['Understand', 'Amazon Bedrock'], ['Work', 'DynamoDB + Cognito']];
  return (
    <section id="aws" className="py-24 md:py-32" aria-labelledby="aws-h">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6"><p className="eyebrow reveal">Technology</p><h2 id="aws-h" className="h-display reveal mt-4 text-4xl md:text-5xl">How We Use Amazon Web Services</h2></div>
          <p className="reveal self-end text-lg text-muted md:col-span-5 md:col-start-8">A tender is a stack of pages with one deadline. Our AWS architecture is designed around that: Amazon Textract reads every page with its position, Claude on Amazon Bedrock classifies each clause and cites its page, and serverless processing on AWS Lambda and Step Functions keeps a 140-page tender moving even the night before it’s due.</p>
        </div>
        <ol className="reveal mt-12 grid gap-3 sm:grid-cols-5">
          {stages.map(([s, svc], i) => (
            <li key={s} className="relative rounded-2xl border border-line bg-card p-5">
              <span className="font-mono text-xs text-muted">0{i + 1}</span><p className="mt-6 font-display text-xl">{s}</p><p className="mt-1 text-sm text-muted">{svc}</p>
              {i < 4 && <ArrowRight size={16} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-paper text-muted sm:block" />}
            </li>
          ))}
        </ol>
        <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink p-6 text-paper">
          <p className="max-w-2xl">Follow one tender clause through all ten services, see the data at every stage, and switch between the processing, security and cost views.</p>
          <Link to="/aws" className="btn bg-mark text-[#161a17]">Explore the architecture <ArrowRight size={16} /></Link>
        </div>
        <ul className="sr-only">{awsServices.map((s) => <li key={s.name}>{s.name}: {s.purpose}</li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Story ---------- */
const CHAPTERS = [
  { k: 'The cousins', t: 'Two cousins, one family table', b: 'Emmanuel and Bidemi grew up as cousins who argued about everything except this: good companies lose contracts for silly reasons. Bidemi knows how contractors in electrical and mechanical installation put tenders together. Emmanuel builds software.' },
  { k: 'The night', t: '11:40 pm, again and again', b: 'The story at the top of this page is a composite of nights they saw: a proposal written, the work priced, three copies printed, and one line on page 87 nobody had time to read.' },
  { k: 'The highlighter', t: 'A highlighter and a spreadsheet', b: 'Before any code, they read tenders the slow way: every must, shall and will-be-disqualified copied into a sheet with its page number. That sheet is still the shape of the Tenderwise checklist.' },
  { k: 'The scanner', t: 'The scanner goes live', b: 'The rules they wrote by hand became the Tenderwise scanner, which runs on this site today. Drop in a tender and it finds the clauses, documents and dates with their pages.' },
  { k: 'The workspace', t: 'Next: the bid workspace on AWS', b: 'Scanned tenders, AI classification with citations, owners and exports for the whole team. The aim is simple: the next bid should be decided on the work, not on page 87.' },
];
export function Story() {
  const [i, setI] = useState(0);
  return (
    <section id="story" className="relative overflow-hidden bg-night py-24 text-[#ece9e0] md:py-32" aria-labelledby="story-h">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="reveal font-mono text-xs text-[#a0a69e]">Our story</p>
          <h2 id="story-h" className="h-display reveal mt-4 text-4xl md:text-6xl">Built by two cousins who were tired of watching good bids lose.</h2>
          <div className="reveal mt-10 flex gap-4">
            {founders.map((f) => <div key={f.name} className="grid h-20 w-20 place-items-center rounded-2xl bg-[#f4f1ea] font-display text-2xl text-[#161a17] animate-float" style={{ animationDelay: f.initials === 'OB' ? '1.2s' : '0s' }}>{f.initials}</div>)}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div role="tablist" aria-label="Story chapters" className="flex gap-1 overflow-x-auto pb-1">
            {CHAPTERS.map((c, n) => <button key={c.k} role="tab" aria-selected={i === n} onClick={() => setI(n)} className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${i === n ? 'bg-[#f2cf3c] text-[#161a17]' : 'text-[#a0a69e] hover:text-white'}`}>{c.k}</button>)}
          </div>
          <article key={i} className="mt-6 rounded-2xl border border-white/10 bg-white/[.03] p-8" style={{ animation: 'fadeUp .6s cubic-bezier(.23,1,.32,1) both' }}>
            <span className="font-mono text-sm text-[#f2cf3c]">Chapter {i + 1} of {CHAPTERS.length}</span>
            <h3 className="mt-3 font-display text-3xl">{CHAPTERS[i].t}</h3>
            <p className="mt-4 text-lg leading-relaxed text-[#bdbab1]">{CHAPTERS[i].b}</p>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-1.5">{CHAPTERS.map((_, n) => <span key={n} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? 'w-8 bg-[#f2cf3c]' : 'w-3 bg-white/20'}`} />)}</div>
              <div className="flex gap-2"><button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-full border border-white/15 px-4 py-2 text-sm disabled:opacity-30">Back</button><button disabled={i === CHAPTERS.length - 1} onClick={() => setI(i + 1)} className="rounded-full bg-[#f4f1ea] px-4 py-2 text-sm text-[#161a17] disabled:opacity-30">Next</button></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- Team ---------- */
export function Team() {
  return (
    <section id="team" className="py-24 md:py-32" aria-labelledby="team-h">
      <div className="wrap">
        <p className="eyebrow reveal">Team</p>
        <h2 id="team-h" className="h-display reveal mt-4 text-4xl md:text-5xl">The Team Behind Tenderwise</h2>
        <p className="reveal mt-4 max-w-2xl text-lg text-muted">Cousins Ojo Emmanuel and Ojo Bidemi founded Tenderwise in {company.founded}.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {founders.map((f, n) => (
            <article key={f.name} className="reveal panel group flex flex-col gap-6 p-7 sm:flex-row" style={{ '--d': `${n * 100}ms` }}>
              <div className="relative grid h-32 w-32 shrink-0 place-items-center overflow-hidden rounded-2xl bg-ink font-display text-4xl text-paper">
                {f.initials}<span className="absolute inset-x-0 bottom-0 h-1/3 translate-y-full bg-mark/80 transition-transform duration-500 group-hover:translate-y-0" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl">{f.name}</h3><p className="text-sm text-muted">{f.role}, Tenderwise</p>
                <p className="mt-3 leading-relaxed">{f.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2"><a href={`mailto:${f.email}`} className="chip hover:border-ink"><Mail size={13} /> {f.email}</a><a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="chip hover:border-ink"><Linkedin size={13} /> Company page</a></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
const TIERS = [
  { name: 'Starter', for: 'For an SME bidding a few times a quarter', items: ['Tender scanner, unlimited', 'Workspace for up to 3 people', 'Checklist and compliance matrix exports', 'Nigerian compliance document library'] },
  { name: 'Growth', for: 'For contractors bidding every month', items: ['Everything in Starter', 'Scanned tenders with Amazon Textract', 'AI classification and response outlines', 'Deadline reminders and readiness tracking', 'Up to 10 people'], featured: true },
  { name: 'Enterprise', for: 'For consultancies and bid teams', items: ['Everything in Growth', 'Unlimited people and workspaces', 'Document vault shared across tenders', 'Onboarding for your team', 'Agreed data retention'] },
];
export function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" className="border-t border-line py-24 md:py-32" aria-labelledby="pricing-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="eyebrow reveal">Pricing</p><h2 id="pricing-h" className="h-display reveal mt-4 text-4xl md:text-5xl">Priced in naira, for the size of your bids.</h2></div>
          <button role="switch" aria-checked={annual} onClick={() => setAnnual(!annual)} className="reveal flex items-center gap-3 rounded-full border border-line bg-card px-4 py-2 text-sm">
            <span className={annual ? 'text-muted' : ''}>Monthly</span><span className={`relative h-5 w-9 rounded-full transition ${annual ? 'bg-go' : 'bg-ink/30'}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${annual ? 'translate-x-4' : 'translate-x-0.5'}`} /></span><span className={annual ? '' : 'text-muted'}>Yearly</span>
          </button>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {TIERS.map((t, n) => (
            <article key={t.name} className={`reveal relative flex flex-col rounded-2xl p-7 transition hover:-translate-y-1 ${t.featured ? 'bg-ink text-paper shadow-page' : 'border border-line bg-card'}`} style={{ '--d': `${n * 80}ms` }}>
              <h3 className="font-display text-2xl">{t.name}</h3><p className={`mt-1 text-sm ${t.featured ? 'text-paper/70' : 'text-muted'}`}>{t.for}</p>
              <p className="mt-6 font-display text-3xl">Request pricing</p><p className={`text-xs ${t.featured ? 'text-paper/60' : 'text-muted'}`}>{annual ? 'Yearly plan, billed in naira' : 'Monthly plan, billed in naira'}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">{t.items.map((x) => <li key={x} className="flex gap-2"><Check size={17} className={`mt-0.5 shrink-0 ${t.featured ? 'text-mark' : 'text-go'}`} />{x}</li>)}</ul>
              <Link to={`/#contact`} onClick={() => { try { sessionStorage.setItem('tw-plan', t.name); } catch {} }} className={`btn mt-8 ${t.featured ? 'bg-mark text-[#161a17]' : 'border border-line hover:border-ink'}`}>Ask about {t.name}</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">The tender scanner on this page is free to use.</p>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  ['Is my tender uploaded when I use the scanner?', 'No. The scanner on this site reads the PDF in your browser and nothing is sent to us. In the workspace, tenders are stored encrypted in your company’s own space on AWS.'],
  ['Can Tenderwise miss a requirement?', 'Any reader can, which is why every item links to its page and clause and a person approves the checklist. The scanner looks for requirement language with rules; the workspace adds AI reading with Claude on Amazon Bedrock, and both point to the source so your team can check.'],
  ['Does it write the proposal for us?', 'It drafts structure: an outline in the evaluator’s order and what each section must answer. It never invents experience, certificates or figures. Those come from your team.'],
  ['Which documents does it recognise?', 'Common Nigerian public-tender documents: CAC registration, tax clearance, BPP IRR, PenCom, ITF and NSITF compliance, bid security, audited accounts, sworn affidavits, bank references, professional registration such as COREN, and signed bid forms. Requirements vary by tender, so always check the tender itself.'],
  ['Does it work for private-sector RFPs and RFQs?', 'Yes. Any tender, RFP or RFQ in PDF works. Corporate tenders use different documents, and the requirement and deadline extraction works the same way.'],
];
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-card/50 py-24 md:py-32" aria-labelledby="faq-h">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><p className="eyebrow reveal">Questions</p><h2 id="faq-h" className="h-display reveal mt-4 text-4xl md:text-5xl">What bid teams ask us.</h2></div>
        <div className="lg:col-span-8">
          {FAQS.map(([q, a], n) => (
            <div key={q} className="reveal border-b border-line" style={{ '--d': `${n * 50}ms` }}>
              <h3><button aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl">{q}<Plus size={20} className={`shrink-0 transition-transform duration-300 ${open === n ? 'rotate-45' : ''}`} /></button></h3>
              <div className={`grid transition-[grid-template-rows] duration-500 ${open === n ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="min-h-0 overflow-hidden"><p className="pb-6 text-muted">{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact / lead form ---------- */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
export function Contact() {
  const [status, setStatus] = useState({ kind: 'idle' });
  const [errors, setErrors] = useState({});
  const form = useRef(null);
  const [plan, setPlan] = useState('');
  useEffect(() => {
    const read = () => { try { const p = sessionStorage.getItem('tw-plan'); if (p) { setPlan(`Pricing: ${p}`); sessionStorage.removeItem('tw-plan'); } } catch {} };
    read(); window.addEventListener('hashchange', read); window.addEventListener('popstate', read);
    const id = setInterval(read, 800); return () => { clearInterval(id); window.removeEventListener('hashchange', read); window.removeEventListener('popstate', read); };
  }, []);

  function validate(d) {
    const e = {};
    if (!d.name?.trim()) e.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || '')) e.email = 'Enter a valid business email.';
    if (!d.company?.trim()) e.company = 'Enter your company name.';
    if (!d.size) e.size = 'Choose a company size.';
    if (!d.useCase) e.useCase = 'Choose what you need help with.';
    return e;
  }

  async function submit(ev) {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(form.current));
    if (d.website) return; // honeypot
    const e = validate(d); setErrors(e);
    if (Object.keys(e).length) { form.current.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus(); return; }
    const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company}\nCompany size: ${d.size}\nPrimary use case: ${d.useCase}\n\n${d.message || ''}`;
    if (!ENDPOINT) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Tenderwise: ${d.useCase} — ${d.company}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: 'mail', text: `Your email app should now open with this message addressed to ${company.email}. Press send there to reach us. If nothing opened, email us directly.` });
      return;
    }
    setStatus({ kind: 'loading' });
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...d, _subject: `Tenderwise: ${d.useCase} — ${d.company}` }) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: 'ok', text: 'Thanks. Your message reached us and a founder will reply by email.' });
      form.current.reset(); setPlan('');
    } catch {
      setStatus({ kind: 'error', text: `We couldn’t send that just now. Please email ${company.email} directly.` });
    }
  }

  const field = 'mt-1.5 w-full rounded-xl border bg-paper px-4 py-3 text-[15px] outline-none transition focus:border-ink';
  const err = (k) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-stop">{errors[k]}</p>;
  return (
    <section id="contact" className="py-24 md:py-32" aria-labelledby="contact-h">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow reveal">Contact</p>
          <h2 id="contact-h" className="h-display reveal mt-4 text-4xl md:text-5xl">Bring us your next tender.</h2>
          <p className="reveal mt-6 text-lg text-muted">Book a walkthrough with the founders. Send the tender you’re working on and we’ll go through the checklist with you.</p>
          <div className="reveal mt-8 space-y-3">
            <a href={`mailto:${company.email}`} className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4 transition hover:border-ink"><Mail size={18} /> {company.email}</a>
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4 transition hover:border-ink"><Linkedin size={18} /> Tenderwise on LinkedIn</a>
            <p className="flex items-center gap-3 p-4 text-muted"><Building2 size={18} /> Built for bid teams in {company.country}</p>
          </div>
        </div>
        <form ref={form} onSubmit={submit} noValidate className="reveal panel grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-7" aria-describedby="form-note">
          <label className="text-sm font-medium">Full name<input name="name" autoComplete="name" className={`${field} ${errors.name ? 'border-stop' : 'border-line'}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />{err('name')}</label>
          <label className="text-sm font-medium">Business email<input name="email" type="email" autoComplete="email" className={`${field} ${errors.email ? 'border-stop' : 'border-line'}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />{err('email')}</label>
          <label className="text-sm font-medium">Company<input name="company" autoComplete="organization" className={`${field} ${errors.company ? 'border-stop' : 'border-line'}`} aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-err' : undefined} />{err('company')}</label>
          <label className="text-sm font-medium">Company size<select name="size" defaultValue="" className={`${field} ${errors.size ? 'border-stop' : 'border-line'}`} aria-invalid={!!errors.size}><option value="" disabled>Choose…</option><option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option></select>{err('size')}</label>
          <label className="text-sm font-medium sm:col-span-2">Primary use case<select name="useCase" value={plan} onChange={(e) => setPlan(e.target.value)} className={`${field} ${errors.useCase ? 'border-stop' : 'border-line'}`} aria-invalid={!!errors.useCase}><option value="" disabled>Choose…</option><option>Government tenders</option><option>Corporate RFPs and RFQs</option><option>Walkthrough of a live tender</option><option>Pricing: Starter</option><option>Pricing: Growth</option><option>Pricing: Enterprise</option><option>Partnership</option><option>Other</option></select>{err('useCase')}</label>
          <label className="text-sm font-medium sm:col-span-2">Message<textarea name="message" rows={4} className={`${field} border-line`} placeholder="Which tender are you working on, and when is it due?" /></label>
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={status.kind === 'loading'} className="btn-primary disabled:opacity-60">{status.kind === 'loading' ? 'Sending…' : 'Send message'} <ArrowRight size={16} /></button>
            <p id="form-note" className="text-xs text-muted">We use your details only to reply. See our <Link to="/privacy" className="underline">privacy policy</Link>.</p>
          </div>
          {status.text && <p role="status" className={`rounded-xl p-3 text-sm sm:col-span-2 ${status.kind === 'error' ? 'bg-stop/10 text-stop' : status.kind === 'ok' ? 'bg-go/10 text-go' : 'bg-mark/20'}`}>{status.text}</p>}
        </form>
      </div>
    </section>
  );
}

/* ---------- Highlights strip ---------- */
export function Highlights() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const a = useCountUp(14, inView); const b = useCountUp(4, inView); const c = useCountUp(5, inView);
  return (
    <section ref={ref} aria-label="Product highlights" className="wrap"><div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {[[a, 'compliance document types recognised'], [b, 'requirement types: pass/fail, required, scored, optional'], [c, 'kinds of date tracked, from site visit to bid validity'], ['0', 'pages uploaded when you use the scanner']].map(([v, l], n) => (
        <div key={n} className="bg-card p-6"><p className="font-display text-5xl">{v}</p><p className="mt-2 text-sm text-muted">{l}</p></div>
      ))}
    </div></section>
  );
}
