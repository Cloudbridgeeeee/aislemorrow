import { useEffect, useState } from 'react';
import { ArrowRight, ScanSearch, Clock } from 'lucide-react';
import { Link } from '../lib/router.jsx';

// Story-led hero: the clock runs from 11:40 pm, the team "finishes" the bid,
// then the page-87 clause gets highlighted. The switch shows the same night with Tenderwise.
const STEPS = [
  { t: '11:40 pm', line: 'Technical proposal written.', ok: true },
  { t: '11:52 pm', line: 'Work priced. Three copies printed.', ok: true },
  { t: '12:07 am', line: 'Envelope sealed. Everyone goes home.', ok: true },
  { t: '12:00 pm', line: 'Page 87 was never read.', ok: false },
];

export default function Hero() {
  const [step, setStep] = useState(0);
  const [withTw, setWithTw] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(STEPS.length); return; }
    const id = setInterval(() => setStep((s) => (s >= STEPS.length + 3 ? 0 : s + 1)), 1300);
    return () => clearInterval(id);
  }, []);
  const shown = Math.min(step, STEPS.length);

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-h">
      <div className="paper-grain absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-12 pb-20 pt-10 md:pt-16 lg:grid-cols-12 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="eyebrow reveal flex items-center gap-2"><Clock size={14} /> 11:40 pm. The bid is due at noon tomorrow.</p>
          <h1 id="hero-h" className="h-display reveal mt-5 text-[44px] sm:text-[60px] xl:text-[72px]" style={{ '--d': '80ms' }}>
            Never lose a bid to <span className="hl is-in whitespace-nowrap">page 87</span> again.
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ '--d': '160ms' }}>
            Most bids aren’t lost on price or quality. They’re lost because one line on page 87 asked for a bid security and an updated tax clearance certificate, and nobody saw it. Tenderwise reads every page of the tender and gives your team a checklist where each item links to its page and clause.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-3" style={{ '--d': '240ms' }}>
            <Link to="/#scanner" className="btn-primary"><ScanSearch size={18} /> Scan a tender now</Link>
            <Link to="/#product" className="btn-ghost">See the bid workspace <ArrowRight size={16} /></Link>
          </div>
          <p className="reveal mt-5 text-sm text-muted" style={{ '--d': '320ms' }}>The scanner runs in your browser. Your PDF never leaves your device.</p>
        </div>

        <div className="lg:col-span-6">
          <div className="reveal-scale relative mx-auto max-w-[540px]">
            <div className="mb-4 flex items-center justify-between">
              <span className="eyebrow">{withTw ? 'The same night, with Tenderwise' : 'A night we’ve seen too often'}</span>
              <button role="switch" aria-checked={withTw} onClick={() => setWithTw(!withTw)} className="flex items-center gap-2 text-sm font-medium">
                <span className={withTw ? 'text-muted' : ''}>Without</span>
                <span className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${withTw ? 'bg-go' : 'bg-stop'}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${withTw ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                </span>
                <span className={withTw ? '' : 'text-muted'}>With Tenderwise</span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute -right-3 -top-3 h-full w-full rotate-[3deg] rounded-2xl border border-line bg-card" aria-hidden="true" />
              <div className="absolute -right-1.5 -top-1.5 h-full w-full rotate-[1.5deg] rounded-2xl border border-line bg-card" aria-hidden="true" />
              <div className="panel relative overflow-hidden p-6 sm:p-7">
                {!withTw ? (
                  <div key="without">
                    <ol className="space-y-3">
                      {STEPS.map((s, i) => (
                        <li key={s.t} className={`flex items-start gap-3 transition-all duration-500 ${i < shown ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
                          <span className={`mt-0.5 w-[68px] shrink-0 font-mono text-[13px] ${s.ok ? 'text-muted' : 'text-stop'}`}>{s.t}</span>
                          <span className={`text-[15px] ${s.ok ? '' : 'font-semibold text-stop'}`}>{s.line}</span>
                        </li>
                      ))}
                    </ol>
                    <div className={`mt-6 rounded-xl border border-dashed border-line p-4 transition-all duration-700 ${shown >= 4 ? 'opacity-100' : 'opacity-30'}`}>
                      <div className="flex items-center justify-between font-mono text-[11px] text-muted"><span>Tender document</span><span>p. 87 / 140</span></div>
                      <div className="mt-3 space-y-2" aria-hidden="true">
                        <div className="h-2 w-11/12 rounded bg-line" /><div className="h-2 w-4/5 rounded bg-line" />
                      </div>
                      <p className={`mt-3 text-[14px] leading-relaxed ${shown >= 4 ? 'is-in' : ''}`}>
                        <span className="hl">“Bids must include a bid security from an approved bank and an updated tax clearance certificate. Incomplete submissions will not be considered.”</span>
                      </p>
                    </div>
                    <p className={`mt-5 font-display text-2xl transition-opacity duration-700 ${shown >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                      Two weeks of work, <span className="strike-in is-in">disqualified</span> before anyone reads it.
                    </p>
                  </div>
                ) : (
                  <div key="with">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[12px] text-muted">Read 140 pages · 9 seconds</p>
                      <span className="chip !border-stop/30 !bg-stop/10 text-stop">7 pass/fail items</span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {[
                        ['Bid security, approved bank', 87, 'Bidemi', true],
                        ['Tax clearance, last 3 years', 87, 'Tolu', false],
                        ['Signed bid submission form', 87, 'Emeka', false],
                        ['PenCom, ITF, NSITF certificates', 87, 'Chidi', true],
                        ['Priced BOQ in given format', 102, 'Emeka', true],
                      ].map(([t, p, o, done], i) => (
                        <li key={t} className="flex items-center gap-3 rounded-xl border border-line bg-paper/60 px-3 py-2.5 text-[14px] reveal is-in" style={{ '--d': `${i * 90}ms` }}>
                          <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${done ? 'bg-go text-white' : 'border-2 border-stop'}`}>{done && '✓'}</span>
                          <span className="flex-1">{t}</span>
                          <span className="font-mono text-[11px] text-muted">p.{p}</span>
                          <span className="hidden rounded-full bg-ink/5 px-2 py-0.5 text-[11px] sm:inline">{o}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 font-display text-2xl">Caught two weeks early, <span className="hl is-in">with an owner each</span>.</p>
                    <p className="mt-2 text-xs text-muted">Sample data</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-line bg-card/60 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-[13px] text-muted">
          {[...Array(2)].flatMap((_, k) =>
            ['“shall be rejected”', 'Bid security 2%', 'Tax clearance, last 3 years', 'CAC Form CO7', 'BPP IRR', 'PenCom compliance', 'ITF certificate', 'NSITF certificate', '“will not be considered”', 'Sworn affidavit', 'Bid validity 90 days', 'Audited accounts', '“non-responsive”', 'Addendum 2'].map((t) => <span key={t + k}>{t} <span className="text-mark">●</span></span>),
          )}
        </div>
      </div>
    </section>
  );
}
